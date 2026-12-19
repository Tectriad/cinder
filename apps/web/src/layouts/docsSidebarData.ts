import { ICONFORGE_ICON_COUNT, ICONFORGE_STYLE_COUNT } from "@tec-triad/iconforge-core";

export interface ComponentNavItem {
  readonly name: string;
  readonly subtitle: string;
  readonly path: string;
  readonly badge?: string;
}

export interface ComponentCategory {
  readonly title: string;
  readonly items: readonly ComponentNavItem[];
}

export const COMPONENT_CATEGORIES: readonly ComponentCategory[] = [
  {
    title: "Start",
    items: [
      { name: "Getting Started", subtitle: "Install & Setup", path: "/components/getting-started", badge: "Start" },
      { name: "Component Overview", subtitle: "Catalog & Matrix", path: "/components/overview" },
      { name: "Release Notes", subtitle: "Changelog & versions", path: "/release-notes", badge: "v1.0.0" },
      { name: "Design Tokens", subtitle: "Cinder Slate Tokens", path: "/tokens" },
    ],
  },
  {
    title: "General",
    items: [
      { name: "CDButton", subtitle: "Action trigger", path: "/components/button" },
      { name: "CDFloatButton", subtitle: "Floating actions", path: "/components/float-button" },
      { name: "CDIcon", subtitle: "Vector iconography", path: "/components/icon" },
      { name: "CDIconForge", subtitle: `${ICONFORGE_ICON_COUNT} Icons in ${ICONFORGE_STYLE_COUNT} Styles`, path: "/icons", badge: "Studio" },
      { name: "CDIconButton", subtitle: "Icon trigger", path: "/components/icon-button" },
      { name: "CDTypography", subtitle: "Text & headings", path: "/components/typography" },
    ],
  },
  {
    title: "Layout",
    items: [
      { name: "CDBox", subtitle: "Polymorphic wrapper", path: "/components/box" },
      { name: "CDContainer", subtitle: "Centered max-width", path: "/components/container" },
      { name: "CDGrid", subtitle: "2D CSS grid", path: "/components/grid" },
      { name: "CDStack", subtitle: "Flexbox stack", path: "/components/stack" },
      { name: "CDDivider", subtitle: "Line separator", path: "/components/divider" },
      { name: "CDSpacer", subtitle: "Spatial distribution", path: "/components/spacer" },
    ],
  },
  {
    title: "Navigation",
    items: [
      { name: "CDNavbar", subtitle: "Header bar", path: "/components/navbar" },
      { name: "CDSidebar", subtitle: "Side navigation", path: "/components/sidebar" },
      { name: "CDTabs", subtitle: "Tabbed switching", path: "/components/tabs" },
      { name: "CDBreadcrumb", subtitle: "Path hierarchy", path: "/components/breadcrumb" },
      { name: "CDPagination", subtitle: "Page switcher", path: "/components/pagination" },
      { name: "CDStepper", subtitle: "Step wizard", path: "/components/stepper" },
      { name: "CDLink", subtitle: "Hyperlink", path: "/components/link" },
      { name: "CDDropdown", subtitle: "Action menu", path: "/components/dropdown" },
      { name: "CDButtonDropdown", subtitle: "Split button", path: "/components/button-dropdown" },
    ],
  },
  {
    title: "Data Entry",
    items: [
      { name: "CDEditor", subtitle: "Rich text & mentions", path: "/components/editor", badge: "New" },
      { name: "CDJSONEditor", subtitle: "JSON tree & code", path: "/components/json-editor", badge: "Pro" },
      { name: "CDCodeEditor", subtitle: "Syntax highlighting", path: "/components/code-editor", badge: "Pro" },
      { name: "CDColorPickerPro", subtitle: "Gradients & palettes", path: "/components/color-picker-pro", badge: "Pro" },
      { name: "CDTimeRangePicker", subtitle: "Multi-interval shifts", path: "/components/time-range-picker", badge: "Pro" },
      { name: "CDPhoneInput", subtitle: "Country code & masks", path: "/components/phone-input", badge: "Pro" },
      { name: "CDAddressAutocomplete", subtitle: "Location search", path: "/components/address-autocomplete", badge: "Pro" },
      { name: "CDMultiSelectPro", subtitle: "Search & async groups", path: "/components/multi-select-pro", badge: "Pro" },
      { name: "CDOTPInput", subtitle: "Verification code", path: "/components/otp-input", badge: "Pro" },
      { name: "CDFormBuilder", subtitle: "Dynamic schema form", path: "/components/form-builder" },
      { name: "CDInput", subtitle: "Form control", path: "/components/input" },
      { name: "CDSelect", subtitle: "Options select", path: "/components/select" },
      { name: "CDRadio", subtitle: "Single option selector", path: "/components/radio" },
      { name: "CDCheckbox", subtitle: "Multi-choice selector", path: "/components/checkbox" },
      { name: "CDSwitch", subtitle: "Binary toggle", path: "/components/switch" },
      { name: "CDSlider", subtitle: "Value & range slider", path: "/components/slider" },
      { name: "CDTextArea", subtitle: "Multi-line editor", path: "/components/textarea" },
      { name: "CDPromptInput", subtitle: "AI chat prompt & MCP", path: "/components/prompt-input", badge: "New" },
      { name: "CDDatePicker", subtitle: "Date & range selector", path: "/components/date-picker" },
      { name: "CDTimePicker", subtitle: "Time selector", path: "/components/time-picker" },
      { name: "CDFilePicker", subtitle: "File upload & preview", path: "/components/file-picker" },
    ],
  },
  {
    title: "Data Display",
    items: [
      { name: "CDCharts", subtitle: "Chart.js visualizations", path: "/components/chart", badge: "New" },
      { name: "CDTable", subtitle: "Data grid table", path: "/components/table" },
      { name: "CDCalendar", subtitle: "Event calendar", path: "/components/calendar" },
      { name: "CDOutlookCalendar", subtitle: "Outlook scheduler", path: "/components/outlook-calendar" },
      { name: "CDCard", subtitle: "Content container", path: "/components/card" },
      { name: "CDList", subtitle: "Item sequence", path: "/components/list" },
      { name: "CDTimeline", subtitle: "Chronological events", path: "/components/timeline", badge: "New" },
      { name: "CDAccordion", subtitle: "Collapsible panels", path: "/components/accordion" },
      { name: "CDAvatar", subtitle: "User identity", path: "/components/avatar" },
      { name: "CDTag", subtitle: "Filter chip", path: "/components/tag" },
      { name: "CDBadge", subtitle: "Status pill", path: "/components/badge" },
      { name: "CDGlassPanel", subtitle: "Frosted container", path: "/components/glass-panel" },
    ],
  },
  {
    title: "Feedback",
    items: [
      { name: "CDFeedback", subtitle: "Complete feedback form", path: "/components/feedback", badge: "New" },
      { name: "CDRating", subtitle: "Star & NPS ratings", path: "/components/rating", badge: "New" },
      { name: "CDFeedbackReaction", subtitle: "Sentiment & thumbs", path: "/components/sentiment", badge: "New" },
      { name: "CDAlert", subtitle: "Notice banner", path: "/components/alert" },
      { name: "CDToast", subtitle: "Floating snackbar", path: "/components/toast" },
      { name: "CDProgressBar", subtitle: "Progress tracker", path: "/components/progress" },
      { name: "CDSpinner", subtitle: "Loading indicator", path: "/components/spinner" },
      { name: "CDSkeleton", subtitle: "Content placeholder", path: "/components/skeleton" },
    ],
  },
  {
    title: "Overlay",
    items: [
      { name: "CDModal", subtitle: "Dialog overlay", path: "/components/modal" },
      { name: "CDDrawer", subtitle: "Sliding sheet", path: "/components/drawer" },
      { name: "CDTooltip", subtitle: "Contextual balloon", path: "/components/tooltip" },
      { name: "CDPopover", subtitle: "Floating card", path: "/components/popover" },
      { name: "CDDropdownMenu", subtitle: "Portal menu", path: "/components/dropdown-menu" },
    ],
  },
  {
    title: "Utility",
    items: [
      { name: "CDCopyButton", subtitle: "Clipboard copy", path: "/components/copy-button" },
      { name: "CDSnippet", subtitle: "Code block", path: "/components/snippet" },
    ],
  },
];
