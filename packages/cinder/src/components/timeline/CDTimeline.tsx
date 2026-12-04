import {
  Children,
  isValidElement,
  useMemo,
  type CSSProperties,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../../utils/cn";
import { TimelineSpinnerIcon } from "./TimelineIcons";
import type {
  CDTimelineColor,
  CDTimelineItem,
  CDTimelineItemProps,
  CDTimelineLineStyle,
  CDTimelineProps,
} from "./types";

const SEMANTIC_COLORS: ReadonlySet<string> = new Set<string>([
  "primary",
  "success",
  "warning",
  "danger",
  "muted",
  "accent",
]);

function extractItemsFromChildren(children: ReactNode): CDTimelineItem[] {
  const collected: CDTimelineItem[] = [];
  Children.forEach(children, (child: ReactNode): void => {
    if (!isValidElement<CDTimelineItemProps>(child)) {
      return;
    }
    const { children: body, description, ...rest } = child.props;
    collected.push({
      ...rest,
      description: description ?? body,
    });
  });
  return collected;
}

function getMarkerStyle(color: CDTimelineColor | undefined): {
  semanticClass: string;
  inlineStyle?: CSSProperties;
} {
  const resolved: string = color ?? "primary";
  if (SEMANTIC_COLORS.has(resolved)) {
    return { semanticClass: `is-color-${resolved}` };
  }
  return {
    semanticClass: "is-color-custom",
    inlineStyle: { "--cd-tl-custom-color": resolved } as CSSProperties,
  };
}

/**
 * Declarative child item component for `<CDTimeline.Item>`.
 */
export function CDTimelineItemComponent(_props: CDTimelineItemProps): ReactElement | null {
  return null;
}

CDTimelineItemComponent.displayName = "CDTimelineItem";

/**
 * CDTimeline
 *
 * Chronological event, activity log, audit trail, and milestone timeline
 * supporting vertical (`left`, `alternate`, `right`) and `horizontal` layouts,
 * custom icon/loading nodes, semantic colors, and responsive mobile collapse.
 */
export function CDTimelineBase({
  items,
  children,
  mode = "left",
  orientation = "vertical",
  size = "md",
  cardVariant = "plain",
  lineStyle = "solid",
  reverse = false,
  pending = false,
  pendingIcon,
  className,
  style,
  ariaLabel = "Timeline",
}: CDTimelineProps): ReactElement {
  const resolvedItems: readonly CDTimelineItem[] = useMemo((): readonly CDTimelineItem[] => {
    const base: CDTimelineItem[] = items
      ? [...items]
      : extractItemsFromChildren(children);

    const ordered: CDTimelineItem[] = reverse ? [...base].reverse() : base;

    if (!pending) {
      return ordered;
    }

    const pendingEntry: CDTimelineItem = {
      id: "__cd-timeline-pending__",
      title: typeof pending === "boolean" ? "In progress..." : pending,
      color: "primary",
      variant: "outline",
      loading: true,
      icon: pendingIcon,
      lineStyle: "dashed",
    };

    return reverse ? [pendingEntry, ...ordered] : [...ordered, pendingEntry];
  }, [children, items, pending, pendingIcon, reverse]);

  const isHorizontal: boolean = orientation === "horizontal";

  return (
    <ol
      aria-label={ariaLabel}
      style={style}
      className={cn(
        "cinder-timeline-root",
        `is-${orientation}`,
        !isHorizontal && `is-mode-${mode}`,
        `is-size-${size}`,
        `is-card-${cardVariant}`,
        className,
      )}
    >
      {resolvedItems.map((item: CDTimelineItem, index: number): ReactElement => {
        const isLast: boolean = index === resolvedItems.length - 1;
        const hasIcon: boolean = Boolean(item.icon || item.loading);
        const markerVariant: string = item.variant ?? (hasIcon ? "soft" : "solid");
        const resolvedLineStyle: CDTimelineLineStyle = item.lineStyle ?? lineStyle;
        const { semanticClass, inlineStyle } = getMarkerStyle(item.color);

        const isAlternateLeft: boolean =
          !isHorizontal && mode === "alternate" && index % 2 === 1;
        const isRightMode: boolean = !isHorizontal && mode === "right";
        const isClickable: boolean = typeof item.onClick === "function";

        const markerNode: ReactElement = (
          <div className="cinder-timeline-track" aria-hidden="true">
            <span
              style={inlineStyle}
              className={cn(
                "cinder-timeline-marker",
                hasIcon ? "is-icon" : "is-dot",
                `is-variant-${markerVariant}`,
                semanticClass,
                item.loading && "is-loading",
              )}
            >
              {item.loading ? (
                item.icon ?? <TimelineSpinnerIcon size={size === "sm" ? 11 : 13} className="cinder-timeline-spin" />
              ) : (
                item.icon
              )}
            </span>
            {!isLast && (
              <span
                className={cn("cinder-timeline-tail", `is-line-${resolvedLineStyle}`)}
              />
            )}
          </div>
        );

        const handleCardKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
          if (!item.onClick) {
            return;
          }
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            item.onClick();
          }
        };

        const contentNode: ReactElement = (
          <div
            role={isClickable ? "button" : undefined}
            tabIndex={isClickable ? 0 : undefined}
            onClick={item.onClick}
            onKeyDown={isClickable ? handleCardKeyDown : undefined}
            className={cn(
              "cinder-timeline-content",
              isClickable && "is-clickable",
              isAlternateLeft && "is-align-right",
              isRightMode && "is-align-right",
            )}
          >
            {(item.title || item.badge) && (
              <div className="cinder-timeline-row1">
                {item.title && <div className="cinder-timeline-title">{item.title}</div>}
                {item.badge && <div className="cinder-timeline-badge">{item.badge}</div>}
              </div>
            )}

            {(item.timestamp || (mode !== "alternate" && item.label)) && (
              <div className="cinder-timeline-meta">
                {mode !== "alternate" && item.label && (
                  <span className="cinder-timeline-label-inline">{item.label}</span>
                )}
                {item.timestamp && (
                  <span className="cinder-timeline-timestamp">{item.timestamp}</span>
                )}
              </div>
            )}

            {item.description && (
              <div className="cinder-timeline-desc">{item.description}</div>
            )}

            {item.extra && <div className="cinder-timeline-extra">{item.extra}</div>}
          </div>
        );

        const oppositeLabelNode: ReactElement | null =
          !isHorizontal && mode === "alternate" ? (
            <div
              className={cn(
                "cinder-timeline-opposite",
                isAlternateLeft ? "is-side-right" : "is-side-left",
              )}
            >
              {(item.label || item.timestamp) && (
                <span className="cinder-timeline-opposite-text">
                  {item.label ?? item.timestamp}
                </span>
              )}
            </div>
          ) : null;

        return (
          <li
            key={item.id ?? `tl-item-${index}`}
            className={cn(
              "cinder-timeline-item",
              isLast && "is-last",
              isAlternateLeft && "is-alt-left",
              item.className,
            )}
          >
            {!isHorizontal && mode === "alternate" && (
              <>
                {isAlternateLeft ? contentNode : oppositeLabelNode}
                {markerNode}
                {isAlternateLeft ? oppositeLabelNode : contentNode}
              </>
            )}

            {!isHorizontal && mode === "right" && (
              <>
                {contentNode}
                {markerNode}
              </>
            )}

            {(isHorizontal || mode === "left") && (
              <>
                {markerNode}
                {contentNode}
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
}

CDTimelineBase.displayName = "CDTimeline";

export const CDTimeline = Object.assign(CDTimelineBase, {
  Item: CDTimelineItemComponent,
});

export const Timeline = CDTimeline;
export const TimelineItem = CDTimelineItemComponent;
