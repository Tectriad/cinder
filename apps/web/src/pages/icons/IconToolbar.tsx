import type { ChangeEvent, ReactElement } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ALL_ICONS } from "@tec-triad/iconforge-core";

interface IconToolbarProps {
  readonly searchTerm: string;
  readonly totalMatches: number;
  readonly activeFilterLabel: string;
  readonly activeFilterCount: number;
  readonly onOpenFilters: () => void;
  readonly onResetFilters: () => void;
  readonly onSearchChange: (val: string) => void;
}

export function IconToolbar({
  searchTerm,
  totalMatches,
  activeFilterLabel,
  activeFilterCount,
  onOpenFilters,
  onResetFilters,
  onSearchChange,
}: IconToolbarProps): ReactElement {
  const hasFilters: boolean = activeFilterCount > 0;

  return (
    <div className="icon-toolbar-root icon-toolbar-compact">
      <div className="icon-toolbar-search-row">
        <div className="icon-search-input-wrapper">
          <svg
            className="icon-search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="icon-search-input"
            placeholder={`Search ${ALL_ICONS.length} icons by name, keyword, synonym, or category...`}
            value={searchTerm}
            onChange={(e: ChangeEvent<HTMLInputElement>): void => onSearchChange(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="icon-search-clear-btn"
              onClick={(): void => onSearchChange("")}
              aria-label="Clear search"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        <div className="icon-filter-trigger-wrap">
          <button
            type="button"
            className={`icon-filter-trigger-btn ${hasFilters ? "active" : ""}`}
            onClick={onOpenFilters}
            aria-label="Open filters and appearance drawer"
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            <span>{activeFilterLabel}</span>
            {hasFilters && (
              <span className="icon-filter-count-badge">{activeFilterCount}</span>
            )}
          </button>
          {hasFilters && (
            <button
              type="button"
              className="icon-filter-trigger-clear"
              onClick={onResetFilters}
              title="Reset filters and appearance"
              aria-label="Reset filters and appearance"
            >
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="icon-results-count-pill">
          <span>{totalMatches} icons</span>
        </div>
      </div>
    </div>
  );
}
