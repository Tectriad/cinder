import {
  useState,
  forwardRef,
  type ChangeEvent,
  type FormEvent,
  type ReactElement,
} from "react";
import { cn } from "../../utils/cn";
import { CDBadge } from "../badge";
import {
  CDCard,
  CDCardContent,
  CDCardDescription,
  CDCardHeader,
  CDCardTitle,
} from "../card";
import { CDDrawer } from "../drawer";
import type { CDFileItem } from "../file-picker/types";
import { CDModal } from "../modal";
import { CDPopover } from "../popover";
import { CDButton } from "../button";
import {
  CDFeedbackFormBody,
  type CDFeedbackValidationErrors,
} from "./CDFeedbackFormBody";
import type {
  CDFeedbackCategoryOption,
  CDFeedbackPayload,
  CDFeedbackProps,
} from "./types";

const DEFAULT_CATEGORIES: CDFeedbackCategoryOption[] = [
  { value: "ui-ux", label: "UI / UX" },
  { value: "performance", label: "Performance" },
  { value: "feature-request", label: "Feature Request" },
  { value: "bug-report", label: "Bug Report" },
  { value: "documentation", label: "Documentation" },
];

const DEFAULT_RATING_LABELS: string[] = [
  "Poor",
  "Fair",
  "Good",
  "Great",
  "Excellent",
];

function createInitialState(
  defaults?: Partial<Omit<CDFeedbackPayload, "submittedAt">>,
): Omit<CDFeedbackPayload, "submittedAt"> {
  return {
    rating: defaults?.rating ?? 0,
    reaction: defaults?.reaction ?? null,
    categories: defaults?.categories ?? [],
    comment: defaults?.comment ?? "",
    email: defaults?.email ?? "",
    allowFollowUp: defaults?.allowFollowUp ?? false,
    includeDiagnostics: defaults?.includeDiagnostics ?? true,
    attachments: defaults?.attachments ?? [],
  };
}

export const CDFeedback = forwardRef<HTMLDivElement, CDFeedbackProps>(
  (
    {
      layoutMode = "card",
      cardVariant = "surface",
      trigger,
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      title = "Share Your Feedback",
      description = "Help us improve Cinder UI with your rating and insights.",
      badge,
      reactionMode = "sentiment",
      reactionLabel = "How was your experience?",
      reactionVariant = "pill",
      showReactionLabels = true,
      reactionOptions,
      ratingVariant = "star",
      ratingLabel = "Overall Rating",
      ratingCount = 5,
      ratingMinNumber = 1,
      allowHalfRating = false,
      ratingLabels = DEFAULT_RATING_LABELS,
      categorySelector = "tags",
      categoryLabel = "Topic / Category",
      categories = DEFAULT_CATEGORIES,
      multiSelectCategories = true,
      showComment = true,
      commentLabel = "Tell us more",
      commentPlaceholder = "What worked well, and what could be improved?",
      commentMaxLength = 500,
      showEmail = false,
      emailLabel = "Contact Email",
      emailPlaceholder = "you@company.com",
      showAttachment = false,
      maxAttachments = 3,
      showFollowUpToggle = false,
      followUpLabel = "Allow team follow-up on this feedback",
      showDiagnosticsToggle = false,
      diagnosticsLabel = "Include browser & theme diagnostics",
      requireReaction = false,
      requireRating = false,
      requireCategory = false,
      requireComment = false,
      requireEmail = false,
      defaultValues,
      submitText = "Submit Feedback",
      cancelText = "Reset",
      showCancel = false,
      submitting: externalSubmitting,
      disabled = false,
      onSubmit,
      onCancel,
      onChange,
      successTitle = "Thank you for your feedback",
      successDescription = "Your response has been recorded and will help shape future updates.",
      allowResubmit = true,
      className,
      style,
    }: CDFeedbackProps,
    ref,
  ): ReactElement => {
    const isControlledOpen: boolean = controlledOpen !== undefined;
    const [internalOpen, setInternalOpen] = useState<boolean>(defaultOpen);
    const isOpen: boolean = isControlledOpen ? Boolean(controlledOpen) : internalOpen;

    const [formState, setFormState] = useState<Omit<CDFeedbackPayload, "submittedAt">>(
      (): Omit<CDFeedbackPayload, "submittedAt"> => createInitialState(defaultValues),
    );
    const [errors, setErrors] = useState<CDFeedbackValidationErrors>({});
    const [internalSubmitting, setInternalSubmitting] = useState<boolean>(false);
    const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

    const isSubmitting: boolean =
      externalSubmitting !== undefined ? externalSubmitting : internalSubmitting;

    const normalizedCategories: CDFeedbackCategoryOption[] = categories.map(
      (cat: string | CDFeedbackCategoryOption): CDFeedbackCategoryOption =>
        typeof cat === "string" ? { value: cat, label: cat } : cat,
    );

    const setOpenState = (nextOpen: boolean): void => {
      if (!isControlledOpen) {
        setInternalOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    };

    const updateFormState = (
      updater: (
        prev: Omit<CDFeedbackPayload, "submittedAt">,
      ) => Omit<CDFeedbackPayload, "submittedAt">,
    ): void => {
      setFormState((prev: Omit<CDFeedbackPayload, "submittedAt">) => {
        const next: Omit<CDFeedbackPayload, "submittedAt"> = updater(prev);
        onChange?.(next);
        return next;
      });
    };

    const handleResetForm = (): void => {
      const fresh: Omit<CDFeedbackPayload, "submittedAt"> =
        createInitialState(defaultValues);
      setFormState(fresh);
      setErrors({});
      setIsSubmitted(false);
      onChange?.(fresh);
    };

    const handleCancelForm = (): void => {
      handleResetForm();
      onCancel?.();
      if (layoutMode === "modal" || layoutMode === "drawer" || layoutMode === "popover") {
        setOpenState(false);
      }
    };

    const validate = (): boolean => {
      const nextErrors: CDFeedbackValidationErrors = {};
      if (requireReaction && reactionMode !== "none" && !formState.reaction) {
        nextErrors.reaction = "Please select an expression.";
      }
      if (
        requireRating &&
        ratingVariant !== "none" &&
        (ratingVariant === "numeric"
          ? formState.rating < ratingMinNumber
          : formState.rating <= 0)
      ) {
        nextErrors.rating = "Please provide a rating.";
      }
      if (
        requireCategory &&
        categorySelector !== "none" &&
        formState.categories.length === 0
      ) {
        nextErrors.category = "Please choose at least one topic.";
      }
      if (requireComment && showComment && !formState.comment.trim()) {
        nextErrors.comment = "Please enter your feedback comments.";
      }
      if (showEmail) {
        const trimmedEmail: string = formState.email.trim();
        if (requireEmail && !trimmedEmail) {
          nextErrors.email = "Email address is required.";
        } else if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
          nextErrors.email = "Please enter a valid email address.";
        }
      }
      setErrors(nextErrors);
      return Object.keys(nextErrors).length === 0;
    };

    const handleSubmitForm = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      if (disabled || isSubmitting) return;
      if (!validate()) return;

      const payload: CDFeedbackPayload = {
        ...formState,
        submittedAt: new Date().toISOString(),
      };

      setInternalSubmitting(true);
      setErrors({});
      try {
        const result: void | boolean = await onSubmit?.(payload);
        if (result === false) {
          setErrors({ submit: "Unable to submit feedback. Please try again." });
          return;
        }
        setIsSubmitted(true);
      } catch (err: unknown) {
        const message: string =
          err instanceof Error ? err.message : "An unexpected error occurred.";
        setErrors({ submit: message });
      } finally {
        setInternalSubmitting(false);
      }
    };

    const formBody: ReactElement = (
      <CDFeedbackFormBody
        reactionMode={reactionMode}
        reactionLabel={reactionLabel}
        reactionVariant={reactionVariant}
        showReactionLabels={showReactionLabels}
        reactionOptions={reactionOptions}
        ratingVariant={ratingVariant}
        ratingLabel={ratingLabel}
        ratingCount={ratingCount}
        ratingMinNumber={ratingMinNumber}
        allowHalfRating={allowHalfRating}
        ratingLabels={ratingLabels}
        categorySelector={categorySelector}
        categoryLabel={categoryLabel}
        normalizedCategories={normalizedCategories}
        multiSelectCategories={multiSelectCategories}
        showComment={showComment}
        commentLabel={commentLabel}
        commentPlaceholder={commentPlaceholder}
        commentMaxLength={commentMaxLength}
        showEmail={showEmail}
        emailLabel={emailLabel}
        emailPlaceholder={emailPlaceholder}
        showAttachment={showAttachment}
        maxAttachments={maxAttachments}
        showFollowUpToggle={showFollowUpToggle}
        followUpLabel={followUpLabel}
        showDiagnosticsToggle={showDiagnosticsToggle}
        diagnosticsLabel={diagnosticsLabel}
        requireReaction={requireReaction}
        requireRating={requireRating}
        requireCategory={requireCategory}
        requireComment={requireComment}
        requireEmail={requireEmail}
        formState={formState}
        errors={errors}
        isSubmitting={isSubmitting}
        isSubmitted={isSubmitted}
        disabled={disabled}
        submitText={submitText}
        cancelText={cancelText}
        showCancel={showCancel}
        successTitle={successTitle}
        successDescription={successDescription}
        allowResubmit={allowResubmit}
        onReactionChange={(val: string): void => {
          setErrors((prev: CDFeedbackValidationErrors) => ({ ...prev, reaction: undefined }));
          updateFormState((prev) => ({ ...prev, reaction: val }));
        }}
        onRatingChange={(val: number): void => {
          setErrors((prev: CDFeedbackValidationErrors) => ({ ...prev, rating: undefined }));
          updateFormState((prev) => ({ ...prev, rating: val }));
        }}
        onToggleCategoryTag={(val: string): void => {
          setErrors((prev: CDFeedbackValidationErrors) => ({ ...prev, category: undefined }));
          updateFormState((prev) => {
            const exists: boolean = prev.categories.includes(val);
            if (multiSelectCategories) {
              return {
                ...prev,
                categories: exists
                  ? prev.categories.filter((item: string): boolean => item !== val)
                  : [...prev.categories, val],
              };
            }
            return { ...prev, categories: exists ? [] : [val] };
          });
        }}
        onSelectCategories={(val: string | string[]): void => {
          setErrors((prev: CDFeedbackValidationErrors) => ({ ...prev, category: undefined }));
          updateFormState((prev) => ({
            ...prev,
            categories: Array.isArray(val) ? val : val ? [val] : [],
          }));
        }}
        onCommentChange={(e: ChangeEvent<HTMLTextAreaElement>): void => {
          const val: string = e.target.value;
          setErrors((prev: CDFeedbackValidationErrors) => ({ ...prev, comment: undefined }));
          updateFormState((prev) => ({ ...prev, comment: val }));
        }}
        onEmailChange={(e: ChangeEvent<HTMLInputElement>): void => {
          const val: string = e.target.value;
          setErrors((prev: CDFeedbackValidationErrors) => ({ ...prev, email: undefined }));
          updateFormState((prev) => ({ ...prev, email: val }));
        }}
        onAttachmentsChange={(files: CDFileItem[]): void => {
          updateFormState((prev) => ({ ...prev, attachments: files }));
        }}
        onFollowUpChange={(checked: boolean): void => {
          updateFormState((prev) => ({ ...prev, allowFollowUp: checked }));
        }}
        onDiagnosticsChange={(checked: boolean): void => {
          updateFormState((prev) => ({ ...prev, includeDiagnostics: checked }));
        }}
        onSubmitForm={(e: FormEvent<HTMLFormElement>): void => {
          void handleSubmitForm(e);
        }}
        onCancelForm={handleCancelForm}
        onResetForm={handleResetForm}
      />
    );

    const headerMeta: ReactElement | null =
      title || description || badge ? (
        <div className="cinder-feedback-header-block">
          <div className="cinder-feedback-header-top">
            {title && <h3 className="cinder-feedback-title">{title}</h3>}
            {badge && <CDBadge variant="primary" size="sm">{badge}</CDBadge>}
          </div>
          {description && <p className="cinder-feedback-desc">{description}</p>}
        </div>
      ) : null;

    if (layoutMode === "inline") {
      return (
        <div
          ref={ref}
          className={cn("cinder-feedback-inline", className)}
          style={style}
        >
          {headerMeta}
          {formBody}
        </div>
      );
    }

    if (layoutMode === "modal") {
      const modalTrigger: ReactElement = trigger ?? (
        <CDButton variant="primary" onClick={(): void => setOpenState(true)}>
          Send Feedback
        </CDButton>
      );

      return (
        <div ref={ref} className={cn("cinder-feedback-trigger-wrap", className)} style={style}>
          <span onClick={(): void => setOpenState(true)}>{modalTrigger}</span>
          <CDModal
            open={isOpen}
            onClose={(): void => setOpenState(false)}
            title={title}
            description={description}
            footer={false}
            width={520}
          >
            {formBody}
          </CDModal>
        </div>
      );
    }

    if (layoutMode === "drawer") {
      const drawerTrigger: ReactElement = trigger ?? (
        <CDButton variant="primary" onClick={(): void => setOpenState(true)}>
          Send Feedback
        </CDButton>
      );

      return (
        <div ref={ref} className={cn("cinder-feedback-trigger-wrap", className)} style={style}>
          <span onClick={(): void => setOpenState(true)}>{drawerTrigger}</span>
          <CDDrawer
            open={isOpen}
            onClose={(): void => setOpenState(false)}
            title={title}
            description={description}
            width={440}
          >
            {formBody}
          </CDDrawer>
        </div>
      );
    }

    if (layoutMode === "popover") {
      const popoverTrigger: ReactElement = trigger ?? (
        <CDButton variant="secondary" size="sm">
          Give Feedback
        </CDButton>
      );

      return (
        <div ref={ref} className={cn("cinder-feedback-trigger-wrap", className)} style={style}>
          <CDPopover
            open={isOpen}
            onOpenChange={setOpenState}
            placement="bottom"
            trigger="click"
            title={
              <div className="cinder-feedback-popover-header">
                <span>{title}</span>
                {badge && <CDBadge variant="primary" size="sm">{badge}</CDBadge>}
              </div>
            }
            content={
              <div className="cinder-feedback-popover-body">
                {description && (
                  <p className="cinder-feedback-popover-desc">{description}</p>
                )}
                {formBody}
              </div>
            }
          >
            {popoverTrigger}
          </CDPopover>
        </div>
      );
    }

    return (
      <CDCard
        ref={ref}
        variant={cardVariant}
        size="md"
        className={cn("cinder-feedback-card", className)}
        style={style}
      >
        {(title || description || badge) && (
          <CDCardHeader>
            <div className="cinder-feedback-header-top">
              {title && <CDCardTitle>{title}</CDCardTitle>}
              {badge && <CDBadge variant="primary" size="sm">{badge}</CDBadge>}
            </div>
            {description && <CDCardDescription>{description}</CDCardDescription>}
          </CDCardHeader>
        )}
        <CDCardContent>{formBody}</CDCardContent>
      </CDCard>
    );
  },
);

CDFeedback.displayName = "CDFeedback";

export const Feedback = CDFeedback;

