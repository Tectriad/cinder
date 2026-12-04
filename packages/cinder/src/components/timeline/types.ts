import type { CSSProperties, ReactNode } from "react";

export type CDTimelineMode = "left" | "alternate" | "right";
export type CDTimelineOrientation = "vertical" | "horizontal";
export type CDTimelineSize = "sm" | "md" | "lg";
export type CDTimelineColor =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "muted"
  | "accent"
  | (string & {});
export type CDTimelineMarkerVariant = "solid" | "outline" | "soft";
export type CDTimelineLineStyle = "solid" | "dashed" | "dotted";
export type CDTimelineCardVariant = "plain" | "surface";

/**
 * Single chronological event entry in `CDTimeline`.
 */
export interface CDTimelineItem {
  readonly id?: string;
  readonly title?: ReactNode;
  readonly description?: ReactNode;
  readonly timestamp?: ReactNode;
  readonly label?: ReactNode;
  readonly badge?: ReactNode;
  readonly color?: CDTimelineColor;
  readonly variant?: CDTimelineMarkerVariant;
  readonly icon?: ReactNode;
  readonly loading?: boolean;
  readonly lineStyle?: CDTimelineLineStyle;
  readonly extra?: ReactNode;
  readonly onClick?: () => void;
  readonly className?: string;
}

/**
 * Declarative `<CDTimeline.Item>` child component props.
 */
export interface CDTimelineItemProps extends CDTimelineItem {
  readonly children?: ReactNode;
}

/**
 * Props for `CDTimeline` (aliased as `Timeline`).
 */
export interface CDTimelineProps {
  readonly items?: readonly CDTimelineItem[];
  readonly children?: ReactNode;
  readonly mode?: CDTimelineMode;
  readonly orientation?: CDTimelineOrientation;
  readonly size?: CDTimelineSize;
  readonly cardVariant?: CDTimelineCardVariant;
  readonly lineStyle?: CDTimelineLineStyle;
  readonly reverse?: boolean;
  readonly pending?: ReactNode | boolean;
  readonly pendingIcon?: ReactNode;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly ariaLabel?: string;
}

export type TimelineMode = CDTimelineMode;
export type TimelineOrientation = CDTimelineOrientation;
export type TimelineSize = CDTimelineSize;
export type TimelineColor = CDTimelineColor;
export type TimelineItemData = CDTimelineItem;
export type TimelineItemProps = CDTimelineItemProps;
export type TimelineProps = CDTimelineProps;
