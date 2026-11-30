import type { CSSProperties, ReactElement, ReactNode } from "react";
import type { CDFileItem } from "../file-picker/types";

export type CDRatingSize = "sm" | "md" | "lg";
export type RatingSize = CDRatingSize;

export type CDRatingVariant = "star" | "heart" | "flame" | "bolt" | "numeric";
export type RatingVariant = CDRatingVariant;

export interface CDRatingProps {
  /** Controlled rating value (0 to count) */
  value?: number;
  /** Default rating value for uncontrolled mode */
  defaultValue?: number;
  /** Total number of rating items (e.g. 5 for stars, 10 for NPS) */
  count?: number;
  /** Allow half-step ratings (0.5 increments) for icon variants */
  allowHalf?: boolean;
  /** Clicking the currently active value clears the rating back to 0 */
  allowClear?: boolean;
  /** Visual icon or numeric scale style */
  variant?: CDRatingVariant;
  /** Control size */
  size?: CDRatingSize;
  /** Optional labels displayed on hover/selection (e.g. ["Poor", "Fair", "Good", "Great", "Excellent"]) */
  labels?: string[];
  /** Show numeric score badge next to rating (e.g. "4 / 5") */
  showValue?: boolean;
  /** Optional custom icon renderer for each item */
  character?: ReactNode | ((index: number, filled: boolean) => ReactNode);
  /** Starting number for numeric variant (e.g. 0 for NPS 0-10, 1 for 1-5) */
  minNumber?: number;
  /** Optional field label above rating */
  label?: ReactNode;
  /** Helper or error text below rating */
  helperText?: ReactNode;
  /** Error state */
  error?: boolean;
  /** Read-only display mode */
  readOnly?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Callback fired when rating changes */
  onChange?: (value: number) => void;
  /** Callback fired when hovered rating changes */
  onHoverChange?: (value: number | null) => void;
  /** Accessible label for the radiogroup */
  "aria-label"?: string;
  /** Custom CSS class */
  className?: string;
  /** Inline styles */
  style?: CSSProperties;
}

export type RatingProps = CDRatingProps;

export type CDFeedbackSentiment =
  | "very-dissatisfied"
  | "dissatisfied"
  | "neutral"
  | "satisfied"
  | "very-satisfied"
  | "helpful"
  | "not-helpful";

export type FeedbackSentiment = CDFeedbackSentiment;

export type CDFeedbackReactionMode = "sentiment" | "binary" | "custom";
export type FeedbackReactionMode = CDFeedbackReactionMode;

export type CDFeedbackReactionVariant = "pill" | "card" | "minimal";
export type FeedbackReactionVariant = CDFeedbackReactionVariant;

export interface CDFeedbackReactionOption {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  tone?: "danger" | "warning" | "neutral" | "primary" | "success";
}

export type FeedbackReactionOption = CDFeedbackReactionOption;

export interface CDFeedbackReactionProps {
  /** Controlled selected reaction value */
  value?: string | null;
  /** Initial reaction value for uncontrolled usage */
  defaultValue?: string | null;
  /** Preset expression mode: 5-level sentiment faces, binary thumbs, or custom options */
  mode?: CDFeedbackReactionMode;
  /** Custom options list (used when mode="custom" or to override defaults) */
  options?: CDFeedbackReactionOption[];
  /** Visual button presentation */
  variant?: CDFeedbackReactionVariant;
  /** Control size */
  size?: CDRatingSize;
  /** Show text labels beneath or beside reaction icons */
  showLabels?: boolean;
  /** Optional field label */
  label?: ReactNode;
  /** Helper or error message */
  helperText?: ReactNode;
  /** Error state */
  error?: boolean;
  /** Read-only mode */
  readOnly?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Callback fired when selected reaction changes */
  onChange?: (value: string, option: CDFeedbackReactionOption) => void;
  /** Accessible radiogroup label */
  "aria-label"?: string;
  /** Custom CSS class */
  className?: string;
  /** Inline styles */
  style?: CSSProperties;
}

export type FeedbackReactionProps = CDFeedbackReactionProps;
export type CDSentimentPickerProps = CDFeedbackReactionProps;
export type SentimentPickerProps = CDFeedbackReactionProps;

export interface CDFeedbackCategoryOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export type FeedbackCategoryOption = CDFeedbackCategoryOption;

export type CDFeedbackLayoutMode = "card" | "inline" | "modal" | "drawer" | "popover";
export type FeedbackLayoutMode = CDFeedbackLayoutMode;

export type CDFeedbackCategorySelector = "tags" | "select" | "none";
export type FeedbackCategorySelector = CDFeedbackCategorySelector;

export interface CDFeedbackPayload {
  rating: number;
  reaction: string | null;
  categories: string[];
  comment: string;
  email: string;
  allowFollowUp: boolean;
  includeDiagnostics: boolean;
  attachments: CDFileItem[];
  submittedAt: string;
}

export type FeedbackPayload = CDFeedbackPayload;

export interface CDFeedbackProps {
  /** Presentation container mode */
  layoutMode?: CDFeedbackLayoutMode;
  /** Card visual style when layoutMode="card" */
  cardVariant?: "surface" | "glass" | "outline";
  /** Trigger element for modal, drawer, or popover layoutModes */
  trigger?: ReactElement;
  /** Controlled open state for modal, drawer, or popover modes */
  open?: boolean;
  /** Default open state for uncontrolled modal, drawer, or popover modes */
  defaultOpen?: boolean;
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Header title */
  title?: ReactNode;
  /** Header subtitle / description */
  description?: ReactNode;
  /** Optional header badge text */
  badge?: ReactNode;

  /** Sentiment expression mode ("sentiment" | "binary" | "none") */
  reactionMode?: "sentiment" | "binary" | "none";
  /** Label for reaction section */
  reactionLabel?: ReactNode;
  /** Visual variant for reaction buttons */
  reactionVariant?: CDFeedbackReactionVariant;
  /** Show text labels on reaction options */
  showReactionLabels?: boolean;
  /** Custom reaction options */
  reactionOptions?: CDFeedbackReactionOption[];

  /** Rating control variant ("star" | "heart" | "flame" | "bolt" | "numeric" | "none") */
  ratingVariant?: CDRatingVariant | "none";
  /** Label for rating section */
  ratingLabel?: ReactNode;
  /** Number of rating items (e.g. 5 for stars, 11 for 0-10 NPS with minNumber=0) */
  ratingCount?: number;
  /** Minimum number for numeric scale */
  ratingMinNumber?: number;
  /** Allow 0.5 increments in icon ratings */
  allowHalfRating?: boolean;
  /** Descriptive labels for each rating step */
  ratingLabels?: string[];

  /** Category selection presentation ("tags" | "select" | "none") */
  categorySelector?: CDFeedbackCategorySelector;
  /** Label for categories section */
  categoryLabel?: ReactNode;
  /** Available feedback categories */
  categories?: (string | CDFeedbackCategoryOption)[];
  /** Allow choosing multiple categories */
  multiSelectCategories?: boolean;

  /** Show comment textarea */
  showComment?: boolean;
  /** Label for comment field */
  commentLabel?: ReactNode;
  /** Placeholder text for comment field */
  commentPlaceholder?: string;
  /** Maximum comment character length */
  commentMaxLength?: number;

  /** Show optional contact email input */
  showEmail?: boolean;
  /** Label for email input */
  emailLabel?: ReactNode;
  /** Placeholder for email input */
  emailPlaceholder?: string;

  /** Show screenshot / file attachment uploader */
  showAttachment?: boolean;
  /** Maximum attachment count */
  maxAttachments?: number;

  /** Show follow-up permission switch */
  showFollowUpToggle?: boolean;
  /** Label for follow-up switch */
  followUpLabel?: ReactNode;

  /** Show diagnostic metadata checkbox */
  showDiagnosticsToggle?: boolean;
  /** Label for diagnostic checkbox */
  diagnosticsLabel?: ReactNode;

  /** Validation requirements */
  requireReaction?: boolean;
  requireRating?: boolean;
  requireCategory?: boolean;
  requireComment?: boolean;
  requireEmail?: boolean;

  /** Controlled or initial values */
  defaultValues?: Partial<Omit<CDFeedbackPayload, "submittedAt">>;
  /** Submit button label */
  submitText?: ReactNode;
  /** Cancel / reset button label */
  cancelText?: ReactNode;
  /** Show cancel / reset button */
  showCancel?: boolean;
  /** External submitting state */
  submitting?: boolean;
  /** Disabled state */
  disabled?: boolean;

  /** Async or sync submission handler; throwing or returning false shows error alert */
  onSubmit?: (payload: CDFeedbackPayload) => void | boolean | Promise<void | boolean>;
  /** Cancel button handler */
  onCancel?: () => void;
  /** Change listener for live form state */
  onChange?: (payload: Omit<CDFeedbackPayload, "submittedAt">) => void;

  /** Title shown in post-submission confirmation state */
  successTitle?: ReactNode;
  /** Description shown in post-submission confirmation state */
  successDescription?: ReactNode;
  /** Allow resetting from confirmation state to submit another response */
  allowResubmit?: boolean;

  /** Custom CSS class */
  className?: string;
  /** Inline styles */
  style?: CSSProperties;
}

export type FeedbackProps = CDFeedbackProps;

