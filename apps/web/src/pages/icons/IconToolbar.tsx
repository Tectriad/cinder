import type { ChangeEvent, ReactElement } from "react";
import { Search, SlidersHorizontal, XClose } from "@tec-triad/iconforge-react";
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
          <Search className="icon-search-icon" size={18} aria-hidden="true" />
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
              <XClose size={14} aria-hidden="true" />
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
              <XClose size={13} aria-hidden="true" />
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
