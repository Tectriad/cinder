import { useState, type ChangeEvent, type ReactElement } from "react";
import { Check, Search, XClose } from "@tec-triad/iconforge-react";
import {
  CDButton,
  CDDrawer,
  CDLayersIcon,
  CDRefreshIcon,
  CDStarIcon,
} from "@cinder-ui/core";
import {
  ALL_ICONS,
  type IconCategory,
  type IconCategorySlug,
  type IconVariant,
} from "@tec-triad/iconforge-core";
import {
  ACTIVE_CATEGORIES,
  CATEGORY_COUNTS,
  ICON_COLLECTIONS,
  getCategoriesForCollection,
  getCollectionIconCount,
  type IconCollectionMeta,
} from "./collections";
import { IconAppearanceControls } from "./IconAppearanceControls";
import type { IconCollectionId, IconExplorerState } from "./types";

interface IconFilterDrawerProps {
  readonly open: boolean;
  readonly state: IconExplorerState;
  readonly totalMatches: number;
  readonly hasAnyActiveCustomization: boolean;
  readonly onSelectCollection: (collection: IconCollectionId) => void;
  readonly onSelectCategory: (category: IconCategorySlug | "all") => void;
  readonly onVariantChange: (variant: IconVariant) => void;
  readonly onSizeChange: (size: number) => void;
  readonly onStrokeWidthChange: (width: number) => void;
  readonly onPrimaryColorChange: (color: string) => void;
  readonly onSecondaryColorChange: (color: string) => void;
  readonly onResetAll: () => void;
  readonly onClose: () => void;
}

export function IconFilterDrawer({
  open,
  state,
  totalMatches,
  hasAnyActiveCustomization,
  onSelectCollection,
  onSelectCategory,
  onVariantChange,
  onSizeChange,
  onStrokeWidthChange,
  onPrimaryColorChange,
  onSecondaryColorChange,
  onResetAll,
  onClose,
}: IconFilterDrawerProps): ReactElement {
  const [categoryQuery, setCategoryQuery] = useState<string>("");

  const activeCollectionMeta: IconCollectionMeta =
    ICON_COLLECTIONS.find(
      (item: IconCollectionMeta): boolean => item.id === state.selectedCollection,
    ) || ICON_COLLECTIONS[0];

  const normalizedQuery: string = categoryQuery.trim().toLowerCase();
  const baseCategories: readonly IconCategory[] = normalizedQuery
    ? ACTIVE_CATEGORIES
    : getCategoriesForCollection(state.selectedCollection);

  const visibleCategories: readonly IconCategory[] = baseCategories.filter(
    (cat: IconCategory): boolean => {
      if (!normalizedQuery) {
        return true;
      }
      return (
        cat.name.toLowerCase().includes(normalizedQuery) ||
        cat.description.toLowerCase().includes(normalizedQuery) ||
        cat.id.toLowerCase().includes(normalizedQuery)
      );
    },
  );

  const drawerFooter: ReactElement = (
    <div className="icon-drawer-footer-bar">
      <div className="icon-drawer-footer-meta">
        <span className="icon-drawer-footer-count">{totalMatches} matching icons</span>
      </div>
      <div className="icon-drawer-footer-actions">
        {hasAnyActiveCustomization && (
          <CDButton
            variant="ghost"
            size="sm"
            onClick={(): void => {
              setCategoryQuery("");
              onResetAll();
            }}
          >
            <CDRefreshIcon size={13} aria-hidden="true" />
            <span>Reset All</span>
          </CDButton>
        )}
        <CDButton variant="primary" size="sm" onClick={onClose}>
          View Icons
        </CDButton>
      </div>
    </div>
  );

  return (
    <CDDrawer
      open={open}
      onClose={onClose}
      placement="right"
      width={440}
      title="Filters & Appearance"
      description={`${ALL_ICONS.length} icons across ${ACTIVE_CATEGORIES.length} categories`}
      footer={drawerFooter}
      className="icon-filter-drawer-panel"
    >
      <div className="icon-drawer-content">
        {/* Section 1: Style, Size, Stroke & Color */}
        <IconAppearanceControls
          state={state}
          onVariantChange={onVariantChange}
          onSizeChange={onSizeChange}
          onStrokeWidthChange={onStrokeWidthChange}
          onPrimaryColorChange={onPrimaryColorChange}
          onSecondaryColorChange={onSecondaryColorChange}
        />

        {/* Section 2: Domain Collection Tabs */}
        <div className="icon-drawer-section">
          <div className="icon-drawer-section-header">
            <span className="icon-drawer-section-title">Collections</span>
            <span className="icon-drawer-section-meta">{ICON_COLLECTIONS.length} tabs</span>
          </div>

          <div className="icon-drawer-collections-grid" role="tablist" aria-label="Icon collections">
            {ICON_COLLECTIONS.map((col: IconCollectionMeta) => {
              const isActive: boolean = state.selectedCollection === col.id;
              const count: number = getCollectionIconCount(col.id, state.favorites.length);
              const isFav: boolean = col.id === "favorites";

              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`icon-drawer-collection-btn ${isActive ? "active" : ""}`}
                  onClick={(): void => {
                    setCategoryQuery("");
                    onSelectCollection(col.id);
                  }}
                >
                  <span className="icon-drawer-collection-left">
                    {isFav ? (
                      <CDStarIcon size={13} className="icon-drawer-star-icon" aria-hidden="true" />
                    ) : (
                      <CDLayersIcon size={13} className="icon-drawer-layer-icon" aria-hidden="true" />
                    )}
                    <span className="icon-drawer-collection-name">{col.shortLabel}</span>
                  </span>
                  <span className="icon-drawer-collection-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 3: Categories */}
        {state.selectedCollection !== "favorites" || normalizedQuery ? (
          <div className="icon-drawer-section">
            <div className="icon-drawer-section-header">
              <span className="icon-drawer-section-title">
                {normalizedQuery
                  ? "Matching Categories"
                  : state.selectedCollection === "all"
                    ? "All Categories"
                    : `${activeCollectionMeta.shortLabel} Categories`}
              </span>
              <span className="icon-drawer-section-meta">{visibleCategories.length}</span>
            </div>

            <div className="icon-drawer-search-box">
              <Search size={14} className="icon-drawer-search-icon" aria-hidden="true" />
              <input
                type="text"
                className="icon-drawer-search-input"
                placeholder={`Filter ${ACTIVE_CATEGORIES.length} categories...`}
                value={categoryQuery}
                onChange={(event: ChangeEvent<HTMLInputElement>): void =>
                  setCategoryQuery(event.target.value)
                }
              />
              {categoryQuery && (
                <button
                  type="button"
                  className="icon-drawer-search-clear"
                  onClick={(): void => setCategoryQuery("")}
                  aria-label="Clear category search"
                >
                  <XClose size={13} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="icon-drawer-categories-list" role="listbox" aria-label="Icon categories">
              {!normalizedQuery && state.selectedCollection !== "all" && (
                <button
                  type="button"
                  role="option"
                  aria-selected={state.selectedCategory === "all"}
                  className={`icon-drawer-category-item ${state.selectedCategory === "all" ? "active" : ""}`}
                  onClick={(): void => {
                    onSelectCategory("all");
                    onClose();
                  }}
                >
                  <div className="icon-drawer-cat-row1">
                    <span className="icon-drawer-cat-name">All {activeCollectionMeta.shortLabel}</span>
                    <span className="icon-drawer-cat-count">
                      {getCollectionIconCount(state.selectedCollection, state.favorites.length)}
                    </span>
                  </div>
                  <div className="icon-drawer-cat-row2">
                    <span className="icon-drawer-cat-desc">{activeCollectionMeta.description}</span>
                    {state.selectedCategory === "all" && (
                      <Check size={14} className="icon-drawer-cat-check" aria-hidden="true" />
                    )}
                  </div>
                </button>
              )}

              {visibleCategories.length === 0 ? (
                <div className="icon-drawer-empty">No categories match "{categoryQuery}".</div>
              ) : (
                visibleCategories.map((cat: IconCategory) => {
                  const isSelected: boolean = state.selectedCategory === cat.id;
                  const count: number = CATEGORY_COUNTS[cat.id] || 0;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`icon-drawer-category-item ${isSelected ? "active" : ""}`}
                      onClick={(): void => {
                        onSelectCategory(cat.id);
                        onClose();
                      }}
                    >
                      <div className="icon-drawer-cat-row1">
                        <span className="icon-drawer-cat-name">{cat.name}</span>
                        <span className="icon-drawer-cat-count">{count}</span>
                      </div>
                      <div className="icon-drawer-cat-row2">
                        <span className="icon-drawer-cat-desc">{cat.description}</span>
                        {isSelected && (
                          <Check size={14} className="icon-drawer-cat-check" aria-hidden="true" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        ) : (
          <div className="icon-drawer-starred-note">
            <p className="icon-drawer-starred-title">Starred Icons Filter Active</p>
            <p className="icon-drawer-starred-desc">
              Showing {state.favorites.length} bookmarked{" "}
              {state.favorites.length === 1 ? "icon" : "icons"} from your session. Select another
              collection above to browse all icons.
            </p>
          </div>
        )}
      </div>
    </CDDrawer>
  );
}
