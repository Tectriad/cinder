import type { ApiPropItem } from "../../components/ApiTable";

export const FEEDBACK_API_PROPS: ApiPropItem[] = [
  {
    property: "layoutMode",
    description: "Presentation container: 'card', 'inline', 'modal', 'drawer', or 'popover'",
    type: "'card' | 'inline' | 'modal' | 'drawer' | 'popover'",
    default: "'card'",
  },
  {
    property: "cardVariant",
    description: "Card visual style when layoutMode is 'card'",
    type: "'surface' | 'glass' | 'outline'",
    default: "'surface'",
  },
  {
    property: "reactionMode",
    description: "Expressive vector sentiment control: 5-level faces, binary thumbs, or hidden",
    type: "'sentiment' | 'binary' | 'none'",
    default: "'sentiment'",
  },
  {
    property: "ratingVariant",
    description: "Rating scale style: star, heart, flame, bolt, numeric (e.g. NPS), or hidden",
    type: "'star' | 'heart' | 'flame' | 'bolt' | 'numeric' | 'none'",
    default: "'star'",
  },
  {
    property: "ratingCount",
    description: "Number of rating steps (e.g. 5 for stars, 11 with ratingMinNumber=0 for 0-10 NPS)",
    type: "number",
    default: "5",
  },
  {
    property: "allowHalfRating",
    description: "Allow 0.5-increment half-step selection on icon ratings",
    type: "boolean",
    default: "false",
  },
  {
    property: "categorySelector",
    description: "Topic picker presentation using Cinder CDTag chips, CDSelect, or hidden",
    type: "'tags' | 'select' | 'none'",
    default: "'tags'",
  },
  {
    property: "categories",
    description: "List of feedback topics / categories",
    type: "(string | CDFeedbackCategoryOption)[]",
    default: "5 defaults",
  },
  {
    property: "showComment",
    description: "Display multi-line CDTextArea comment box with character counter",
    type: "boolean",
    default: "true",
  },
  {
    property: "showEmail",
    description: "Display optional contact email CDInput with format validation",
    type: "boolean",
    default: "false",
  },
  {
    property: "showAttachment",
    description: "Display CDFilePicker for attaching screenshots or diagnostic logs",
    type: "boolean",
    default: "false",
  },
  {
    property: "showFollowUpToggle",
    description: "Display CDSwitch permission toggle for team follow-up",
    type: "boolean",
    default: "false",
  },
  {
    property: "showDiagnosticsToggle",
    description: "Display CDCheckbox opt-in to include browser & theme diagnostics",
    type: "boolean",
    default: "false",
  },
  {
    property: "requireReaction / requireRating / requireComment / requireEmail",
    description: "Field validation requirements enforced before submission",
    type: "boolean",
    default: "false",
  },
  {
    property: "onSubmit",
    description: "Sync or async callback receiving full CDFeedbackPayload; returning false displays error alert",
    type: "(payload: CDFeedbackPayload) => void | boolean | Promise<void | boolean>",
    default: "-",
  },
];

export const RATING_API_PROPS: ApiPropItem[] = [
  { property: "value / defaultValue", description: "Controlled or initial rating score", type: "number", default: "0" },
  { property: "count", description: "Total number of rating items", type: "number", default: "5" },
  { property: "variant", description: "Visual rating style", type: "'star' | 'heart' | 'flame' | 'bolt' | 'numeric'", default: "'star'" },
  { property: "allowHalf", description: "Enable 0.5 step precision for icon ratings", type: "boolean", default: "false" },
  { property: "allowClear", description: "Clicking the current score resets value to 0", type: "boolean", default: "true" },
  { property: "size", description: "Control size", type: "'sm' | 'md' | 'lg'", default: "'md'" },
  { property: "labels", description: "Descriptive labels rendered alongside rating on hover or selection", type: "string[]", default: "-" },
  { property: "showValue", description: "Display numeric score fraction (e.g. 4.5 / 5)", type: "boolean", default: "false" },
  { property: "minNumber", description: "Starting integer when variant='numeric' (use 0 for 0-10 NPS)", type: "number", default: "1" },
  { property: "onChange", description: "Callback fired when rating changes", type: "(value: number) => void", default: "-" },
];

export const REACTION_API_PROPS: ApiPropItem[] = [
  { property: "value / defaultValue", description: "Controlled or initial selected reaction key", type: "string | null", default: "null" },
  { property: "mode", description: "Preset expression icons: 5-level sentiment faces, binary thumbs, or custom", type: "'sentiment' | 'binary' | 'custom'", default: "'sentiment'" },
  { property: "variant", description: "Button surface treatment", type: "'pill' | 'card' | 'minimal'", default: "'pill'" },
  { property: "size", description: "Control size", type: "'sm' | 'md' | 'lg'", default: "'md'" },
  { property: "showLabels", description: "Render text labels alongside SVG expression icons", type: "boolean", default: "true" },
  { property: "options", description: "Custom reaction option descriptors with icons and semantic tones", type: "CDFeedbackReactionOption[]", default: "-" },
  { property: "onChange", description: "Callback fired when selected expression changes", type: "(value: string, option: CDFeedbackReactionOption) => void", default: "-" },
];

export const FULL_FEEDBACK_CODE: string = `import { CDFeedback, type CDFeedbackPayload } from '@cinder-ui/core';

export default () => {
  const handleSubmit = async (payload: CDFeedbackPayload): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    console.log('Submitted feedback:', payload);
  };

  return (
    <CDFeedback
      title="Share Your Experience"
      description="Rate your workflow and help us prioritize improvements."
      badge="Beta"
      reactionMode="sentiment"
      ratingVariant="star"
      allowHalfRating
      categorySelector="tags"
      showEmail
      showAttachment
      showFollowUpToggle
      showDiagnosticsToggle
      requireRating
      onSubmit={handleSubmit}
    />
  );
};`;

export const RATING_PRIMITIVE_CODE: string = `import { CDRating } from '@cinder-ui/core';

export default () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
    <CDRating
      label="Half-Star Product Rating"
      defaultValue={4.5}
      allowHalf
      showValue
      labels={['Poor', 'Fair', 'Good', 'Great', 'Excellent']}
    />
    <CDRating
      label="Heart Appreciation"
      variant="heart"
      defaultValue={4}
      showValue
    />
    <CDRating
      label="Net Promoter Score (0-10)"
      variant="numeric"
      count={11}
      minNumber={0}
      defaultValue={9}
      showValue
    />
  </div>
);`;

export const REACTION_PRIMITIVE_CODE: string = `import { CDFeedbackReaction } from '@cinder-ui/core';

export default () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
    <CDFeedbackReaction
      label="5-Level Sentiment Picker"
      mode="sentiment"
      variant="card"
      defaultValue="satisfied"
    />
    <CDFeedbackReaction
      label="Was this documentation helpful?"
      mode="binary"
      variant="pill"
      defaultValue="helpful"
    />
  </div>
);`;

export const LAYOUT_MODES_CODE: string = `import { CDFeedback, Button } from '@cinder-ui/core';

export default () => (
  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
    <CDFeedback
      layoutMode="modal"
      trigger={<Button variant="primary">Open Feedback Modal</Button>}
      showEmail
      showFollowUpToggle
    />
    <CDFeedback
      layoutMode="drawer"
      trigger={<Button variant="secondary">Open Feedback Drawer</Button>}
      categorySelector="select"
      showAttachment
    />
    <CDFeedback
      layoutMode="popover"
      trigger={<Button variant="outline">Quick Popover</Button>}
      reactionMode="binary"
      ratingVariant="none"
      categorySelector="none"
    />
  </div>
);`;

