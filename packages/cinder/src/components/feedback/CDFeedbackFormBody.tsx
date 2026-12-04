import { type ChangeEvent, type FormEvent, type ReactElement, type ReactNode } from "react";
import { CDAlert } from "../alert";
import { CDBadge } from "../badge";
import { CDButton } from "../button";
import { CDCheckbox } from "../checkbox";
import { CDFilePicker } from "../file-picker";
import type { CDFileItem } from "../file-picker/types";
import { CDIcons } from "../icon";
import { CDInput } from "../input";
import { CDDivider } from "../layout";
import { CDSelect } from "../select";
import type { CDSelectOption } from "../select/types";
import { CDSwitch } from "../switch";
import { CDTag } from "../tag";
import { CDTextArea } from "../textarea";
import { CDFeedbackReaction } from "./CDFeedbackReaction";
import { CDRating } from "./CDRating";
import { CDFeedbackSuccessIcon } from "./FeedbackIcons";
import type {
  CDFeedbackCategoryOption,
  CDFeedbackCategorySelector,
  CDFeedbackPayload,
  CDFeedbackReactionOption,
  CDFeedbackReactionVariant,
  CDRatingVariant,
} from "./types";

export interface CDFeedbackValidationErrors {
  reaction?: string;
  rating?: string;
  category?: string;
  comment?: string;
  email?: string;
  submit?: string;
}

export interface CDFeedbackFormBodyProps {
  reactionMode: "sentiment" | "binary" | "none";
  reactionLabel: ReactNode;
  reactionVariant: CDFeedbackReactionVariant;
  showReactionLabels: boolean;
  reactionOptions?: CDFeedbackReactionOption[];
  ratingVariant: CDRatingVariant | "none";
  ratingLabel: ReactNode;
  ratingCount: number;
  ratingMinNumber: number;
  allowHalfRating: boolean;
  ratingLabels: string[];
  categorySelector: CDFeedbackCategorySelector;
  categoryLabel: ReactNode;
  normalizedCategories: CDFeedbackCategoryOption[];
  multiSelectCategories: boolean;
  showComment: boolean;
  commentLabel: ReactNode;
  commentPlaceholder: string;
  commentMaxLength: number;
  showEmail: boolean;
  emailLabel: ReactNode;
  emailPlaceholder: string;
  showAttachment: boolean;
  maxAttachments: number;
  showFollowUpToggle: boolean;
  followUpLabel: ReactNode;
  showDiagnosticsToggle: boolean;
  diagnosticsLabel: ReactNode;
  requireReaction: boolean;
  requireRating: boolean;
  requireCategory: boolean;
  requireComment: boolean;
  requireEmail: boolean;
  formState: Omit<CDFeedbackPayload, "submittedAt">;
  errors: CDFeedbackValidationErrors;
  isSubmitting: boolean;
  isSubmitted: boolean;
  disabled: boolean;
  submitText: ReactNode;
  cancelText: ReactNode;
  showCancel: boolean;
  successTitle: ReactNode;
  successDescription: ReactNode;
  allowResubmit: boolean;
  onReactionChange: (val: string) => void;
  onRatingChange: (val: number) => void;
  onToggleCategoryTag: (val: string) => void;
  onSelectCategories: (val: string | string[]) => void;
  onCommentChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  onEmailChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onAttachmentsChange: (files: CDFileItem[]) => void;
  onFollowUpChange: (checked: boolean) => void;
  onDiagnosticsChange: (checked: boolean) => void;
  onSubmitForm: (e: FormEvent<HTMLFormElement>) => void;
  onCancelForm: () => void;
  onResetForm: () => void;
}

export function CDFeedbackFormBody({
  reactionMode,
  reactionLabel,
  reactionVariant,
  showReactionLabels,
  reactionOptions,
  ratingVariant,
  ratingLabel,
  ratingCount,
  ratingMinNumber,
  allowHalfRating,
  ratingLabels,
  categorySelector,
  categoryLabel,
  normalizedCategories,
  multiSelectCategories,
  showComment,
  commentLabel,
  commentPlaceholder,
  commentMaxLength,
  showEmail,
  emailLabel,
  emailPlaceholder,
  showAttachment,
  maxAttachments,
  showFollowUpToggle,
  followUpLabel,
  showDiagnosticsToggle,
  diagnosticsLabel,
  requireReaction,
  requireRating,
  requireCategory,
  requireComment,
  requireEmail,
  formState,
  errors,
  isSubmitting,
  isSubmitted,
  disabled,
  submitText,
  cancelText,
  showCancel,
  successTitle,
  successDescription,
  allowResubmit,
  onReactionChange,
  onRatingChange,
  onToggleCategoryTag,
  onSelectCategories,
  onCommentChange,
  onEmailChange,
  onAttachmentsChange,
  onFollowUpChange,
  onDiagnosticsChange,
  onSubmitForm,
  onCancelForm,
  onResetForm,
}: CDFeedbackFormBodyProps): ReactElement {
  if (isSubmitted) {
    return (
      <div className="cinder-feedback-success" role="status" aria-live="polite">
        <div className="cinder-feedback-success-icon">
          <CDFeedbackSuccessIcon size={36} />
        </div>
        <h4 className="cinder-feedback-success-title">{successTitle}</h4>
        <p className="cinder-feedback-success-desc">{successDescription}</p>

        <div className="cinder-feedback-success-summary">
          {formState.reaction && (
            <CDBadge variant="primary" size="sm">
              Reaction: {formState.reaction}
            </CDBadge>
          )}
          {ratingVariant !== "none" && formState.rating > 0 && (
            <CDBadge variant="accent" size="sm">
              Score: {formState.rating} / {ratingVariant === "numeric" ? ratingMinNumber + ratingCount - 1 : ratingCount}
            </CDBadge>
          )}
          {formState.categories.map((cat: string): ReactElement => (
            <CDBadge key={cat} variant="default" size="sm">
              {cat}
            </CDBadge>
          ))}
        </div>

        {allowResubmit && (
          <div className="cinder-feedback-success-actions">
            <CDButton
              variant="secondary"
              size="sm"
              onClick={onResetForm}
              prefixIcon={<CDIcons.Refresh size={14} />}
            >
              Submit Another Response
            </CDButton>
          </div>
        )}
      </div>
    );
  }

  const selectOptions: CDSelectOption[] = normalizedCategories.map(
    (cat: CDFeedbackCategoryOption): CDSelectOption => ({
      value: cat.value,
      label: cat.label,
      disabled: cat.disabled,
    }),
  );

  return (
    <form className="cinder-feedback-form" onSubmit={onSubmitForm} noValidate>
      {errors.submit && (
        <CDAlert type="danger" variant="subtle" title="Submission Failed" description={errors.submit} />
      )}

      {reactionMode !== "none" && (
        <div className="cinder-feedback-section">
          <CDFeedbackReaction
            mode={reactionMode}
            options={reactionOptions}
            variant={reactionVariant}
            showLabels={showReactionLabels}
            value={formState.reaction}
            onChange={(val: string): void => onReactionChange(val)}
            disabled={disabled || isSubmitting}
            error={Boolean(errors.reaction)}
            helperText={errors.reaction}
            label={
              <span className="cinder-feedback-label-row">
                <span>{reactionLabel}</span>
                {requireReaction && <span className="cinder-feedback-required">*</span>}
              </span>
            }
          />
        </div>
      )}

      {ratingVariant !== "none" && (
        <div className="cinder-feedback-section">
          <CDRating
            variant={ratingVariant}
            count={ratingCount}
            minNumber={ratingMinNumber}
            allowHalf={allowHalfRating}
            labels={ratingLabels}
            showValue
            value={formState.rating}
            onChange={onRatingChange}
            disabled={disabled || isSubmitting}
            error={Boolean(errors.rating)}
            helperText={errors.rating}
            label={
              <span className="cinder-feedback-label-row">
                <span>{ratingLabel}</span>
                {requireRating && <span className="cinder-feedback-required">*</span>}
              </span>
            }
          />
        </div>
      )}

      {categorySelector !== "none" && normalizedCategories.length > 0 && (
        <div className="cinder-feedback-section">
          <div className="cinder-feedback-field-label">
            <span className="cinder-feedback-label-row">
              <span>{categoryLabel}</span>
              {requireCategory && <span className="cinder-feedback-required">*</span>}
            </span>
          </div>

          {categorySelector === "tags" ? (
            <div className="cinder-feedback-tags" role="group" aria-label="Feedback topics">
              {normalizedCategories.map((cat: CDFeedbackCategoryOption): ReactElement => {
                const isSelected: boolean = formState.categories.includes(cat.value);
                return (
                  <CDTag
                    key={cat.value}
                    checkable
                    checked={isSelected}
                    disabled={disabled || isSubmitting || cat.disabled}
                    size="md"
                    round
                    onChange={(): void => onToggleCategoryTag(cat.value)}
                  >
                    {cat.label}
                  </CDTag>
                );
              })}
            </div>
          ) : (
            <CDSelect
              options={selectOptions}
              multiple={multiSelectCategories}
              value={multiSelectCategories ? formState.categories : formState.categories[0]}
              onChange={(val: unknown): void => {
                if (Array.isArray(val)) {
                  onSelectCategories(val.map((item: unknown): string => String(item)));
                } else if (val !== undefined && val !== null) {
                  onSelectCategories(String(val));
                } else {
                  onSelectCategories([]);
                }
              }}
              placeholder="Select a feedback topic..."
              allowClear
              disabled={disabled || isSubmitting}
              error={Boolean(errors.category)}
            />
          )}

          {errors.category && (
            <p className="cinder-feedback-helper is-error">{errors.category}</p>
          )}
        </div>
      )}

      {showComment && (
        <div className="cinder-feedback-section">
          <div className="cinder-feedback-field-label">
            <span className="cinder-feedback-label-row">
              <span>{commentLabel}</span>
              {requireComment && <span className="cinder-feedback-required">*</span>}
            </span>
          </div>
          <CDTextArea
            value={formState.comment}
            onChange={onCommentChange}
            placeholder={commentPlaceholder}
            rows={3}
            autoSize={{ minRows: 3, maxRows: 7 }}
            maxLength={commentMaxLength}
            showCount
            allowClear
            status={errors.comment ? "error" : undefined}
            disabled={disabled || isSubmitting}
          />
          {errors.comment && (
            <p className="cinder-feedback-helper is-error">{errors.comment}</p>
          )}
        </div>
      )}

      {showEmail && (
        <div className="cinder-feedback-section">
          <CDInput
            type="email"
            label={requireEmail ? `${String(emailLabel)} *` : String(emailLabel)}
            placeholder={emailPlaceholder}
            value={formState.email}
            onChange={onEmailChange}
            prefixIcon={<CDIcons.Mail size={15} />}
            error={Boolean(errors.email)}
            helperText={errors.email}
            disabled={disabled || isSubmitting}
          />
        </div>
      )}

      {showAttachment && (
        <div className="cinder-feedback-section">
          <div className="cinder-feedback-field-label">Attachments (Optional)</div>
          <CDFilePicker
            value={formState.attachments}
            onChange={onAttachmentsChange}
            maxCount={maxAttachments}
            multiple={maxAttachments > 1}
            accept="image/*,.pdf,.txt,.log"
            listType="list"
            disabled={disabled || isSubmitting}
          >
            <CDButton
              type="button"
              variant="outline"
              size="sm"
              prefixIcon={<CDIcons.Upload size={14} />}
              disabled={disabled || isSubmitting}
            >
              Attach Screenshot or Log
            </CDButton>
          </CDFilePicker>
        </div>
      )}

      {(showFollowUpToggle || showDiagnosticsToggle) && (
        <div className="cinder-feedback-options">
          {showFollowUpToggle && (
            <div className="cinder-feedback-option-row">
              <span className="cinder-feedback-option-text">{followUpLabel}</span>
              <CDSwitch
                size="sm"
                checked={formState.allowFollowUp}
                onChange={(checked: boolean): void => onFollowUpChange(checked)}
                disabled={disabled || isSubmitting}
              />
            </div>
          )}
          {showDiagnosticsToggle && (
            <CDCheckbox
              size="sm"
              checked={formState.includeDiagnostics}
              onChange={(checked: boolean): void => onDiagnosticsChange(checked)}
              disabled={disabled || isSubmitting}
              label={diagnosticsLabel}
            />
          )}
        </div>
      )}

      <CDDivider style={{ margin: "2px 0" }} />

      <div className="cinder-feedback-footer-actions">
        {showCancel && (
          <CDButton
            type="button"
            variant="ghost"
            size="md"
            onClick={onCancelForm}
            disabled={disabled || isSubmitting}
          >
            {cancelText}
          </CDButton>
        )}
        <CDButton
          type="submit"
          variant="primary"
          size="md"
          isLoading={isSubmitting}
          disabled={disabled}
          prefixIcon={!isSubmitting ? <CDIcons.CheckCircle size={15} /> : undefined}
        >
          {submitText}
        </CDButton>
      </div>
    </form>
  );
}
