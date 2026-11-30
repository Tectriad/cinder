import type { ReactElement } from "react";
import type { CDFeedbackSentiment } from "./types";

interface IconSvgProps {
  size?: number;
  filled?: boolean;
  className?: string;
}

export function CDStarRatingIcon({
  size = 22,
  filled = false,
  className,
}: IconSvgProps): ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function CDHeartRatingIcon({
  size = 22,
  filled = false,
  className,
}: IconSvgProps): ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

export function CDFlameRatingIcon({
  size = 22,
  filled = false,
  className,
}: IconSvgProps): ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

export function CDBoltRatingIcon({
  size = 22,
  filled = false,
  className,
}: IconSvgProps): ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

interface SentimentIconProps {
  sentiment: CDFeedbackSentiment;
  size?: number;
  active?: boolean;
  className?: string;
}

export function CDSentimentIcon({
  sentiment,
  size = 24,
  active = false,
  className,
}: SentimentIconProps): ReactElement {
  const strokeWidth: number = active ? 2 : 1.75;

  if (sentiment === "helpful") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        fillOpacity={active ? 0.16 : 0}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M7 10v12" />
        <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
      </svg>
    );
  }

  if (sentiment === "not-helpful") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        fillOpacity={active ? 0.16 : 0}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M17 14V2" />
        <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={active ? "currentColor" : "none"}
      fillOpacity={active ? 0.14 : 0}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      {sentiment === "very-dissatisfied" && (
        <>
          <path d="M16 17s-1.5-2.5-4-2.5-4 2.5-4 2.5" />
          <path d="m8 9 2 1.5L8 12" />
          <path d="m16 9-2 1.5L16 12" />
        </>
      )}
      {sentiment === "dissatisfied" && (
        <>
          <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
          <line x1="9" y1="9.5" x2="9.01" y2="9.5" strokeWidth={2.4} />
          <line x1="15" y1="9.5" x2="15.01" y2="9.5" strokeWidth={2.4} />
        </>
      )}
      {sentiment === "neutral" && (
        <>
          <line x1="8.5" y1="15" x2="15.5" y2="15" />
          <line x1="9" y1="9.5" x2="9.01" y2="9.5" strokeWidth={2.4} />
          <line x1="15" y1="9.5" x2="15.01" y2="9.5" strokeWidth={2.4} />
        </>
      )}
      {sentiment === "satisfied" && (
        <>
          <path d="M8 14.5s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9.5" x2="9.01" y2="9.5" strokeWidth={2.4} />
          <line x1="15" y1="9.5" x2="15.01" y2="9.5" strokeWidth={2.4} />
        </>
      )}
      {sentiment === "very-satisfied" && (
        <>
          <path d="M8 14c.8 2 2.3 3 4 3s3.2-1 4-3H8Z" fill="currentColor" fillOpacity={0.25} />
          <path d="M8 10c.5-.8 1.5-.8 2 0" />
          <path d="M14 10c.5-.8 1.5-.8 2 0" />
        </>
      )}
    </svg>
  );
}

export function CDFeedbackSuccessIcon({ size = 36 }: { size?: number }): ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

