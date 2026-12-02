import { useState, useMemo, type ReactElement } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import { IconButton, useCinderTheme } from "@cinder-ui/core";
import {
  ALL_ICONS,
  getCategoryById,
  searchIcons,
  type IconDefinition,
  type IconVariant,
  type IconCategorySlug,
} from "@tec-triad/iconforge-core";
import { IconToolbar } from "./IconToolbar";
import { IconFilterDrawer } from "./IconFilterDrawer";
import { IconCard } from "./IconCard";
import { IconDetailModal } from "./IconDetailModal";
import { IconBatchTray } from "./IconBatchTray";
import {
  ICON_COLLECTIONS,
  getCollectionForCategory,
  type IconCollectionMeta,
} from "./collections";
import type {
  IconExplorerState,
  IconCollectionId,
} from "./types";

export function IconExplorerPage(): ReactElement {
  const { resolvedMode, setMode } = useCinderTheme();
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);

  const [state, setState] = useState<IconExplorerState>({
    searchTerm: "",
    selectedCollection: "all",
    selectedCategory: "all",
    selectedVariant: "outline",
    iconSize: 24,
    strokeWidth: 2,
    primaryColor: "currentColor",
    secondaryColor: "#3b82f6",
    selectedIcon: null,
    selectedIconsBatch: [],
    favorites: [],
  });

  // Filtered icons across search, collection, category, and favorites
  const filteredIcons = useMemo<IconDefinition[]>(() => {
    const baseResults: IconDefinition[] = searchIcons({
      query: state.searchTerm,
      category: state.selectedCategory,
    });

    if (state.selectedCollection === "favorites") {
      return baseResults.filter((icon: IconDefinition): boolean =>
        state.favorites.includes(icon.name),
      );
    }

    if (state.selectedCollection !== "all" && state.selectedCategory === "all") {
      const collectionMeta: IconCollectionMeta | undefined = ICON_COLLECTIONS.find(
        (col: IconCollectionMeta): boolean => col.id === state.selectedCollection,
      );
      if (collectionMeta && collectionMeta.categories.length > 0) {
        return baseResults.filter((icon: IconDefinition): boolean =>
          collectionMeta.categories.includes(icon.category),
        );
      }
    }

    return baseResults;
  }, [state.searchTerm, state.selectedCollection, state.selectedCategory, state.favorites]);

  const handleSelectCollection = (collection: IconCollectionId): void => {
    setState((prev: IconExplorerState) => ({
      ...prev,
      selectedCollection: collection,
      selectedCategory: "all",
    }));
  };

  const handleSelectCategory = (category: IconCategorySlug | "all"): void => {
    setState((prev: IconExplorerState) => ({
      ...prev,
      selectedCategory: category,
      selectedCollection:
        category === "all"
          ? prev.selectedCollection === "favorites"
            ? "all"
            : prev.selectedCollection
          : getCollectionForCategory(category),
    }));
  };

  const handleResetFilters = (): void => {
    setState((prev: IconExplorerState) => ({
      ...prev,
      searchTerm: "",
      selectedCollection: "all",
      selectedCategory: "all",
      selectedVariant: "outline",
      iconSize: 24,
      strokeWidth: 2,
      primaryColor: "currentColor",
      secondaryColor: "#3b82f6",
    }));
  };

  const activeFilterCount: number =
    (state.selectedCollection !== "all" || state.selectedCategory !== "all" ? 1 : 0) +
    (state.selectedVariant !== "outline" ? 1 : 0) +
    (state.iconSize !== 24 || state.strokeWidth !== 2 ? 1 : 0) +
    (state.primaryColor !== "currentColor" ? 1 : 0);

  const activeFilterLabel: string =
    state.selectedCategory !== "all"
      ? getCategoryById(state.selectedCategory)?.name || state.selectedCategory
      : state.selectedCollection !== "all"
        ? ICON_COLLECTIONS.find(
            (col: IconCollectionMeta): boolean => col.id === state.selectedCollection,
          )?.shortLabel || "Filters"
        : "Filters";

  const handleToggleBatch = (iconName: string): void => {
    setState((prev: IconExplorerState) => {
      const exists = prev.selectedIconsBatch.includes(iconName);
      return {
        ...prev,
        selectedIconsBatch: exists
          ? prev.selectedIconsBatch.filter((n: string) => n !== iconName)
          : [...prev.selectedIconsBatch, iconName],
      };
    });
  };

  const handleToggleFavorite = (iconName: string): void => {
    setState((prev: IconExplorerState) => {
      const exists = prev.favorites.includes(iconName);
      return {
        ...prev,
        favorites: exists
          ? prev.favorites.filter((n: string) => n !== iconName)
          : [...prev.favorites, iconName],
      };
    });
  };

  const handleSelectAllBatch = (): void => {
    setState((prev: IconExplorerState) => ({
      ...prev,
      selectedIconsBatch: ALL_ICONS.map((i: IconDefinition) => i.name),
    }));
  };

  const handleClearBatch = (): void => {
    setState((prev: IconExplorerState) => ({
      ...prev,
      selectedIconsBatch: [],
    }));
  };

  return (
    <div className="icon-studio-page" data-theme={resolvedMode}>
      {/* Top Navbar */}
      <header className="icon-studio-navbar">
        <div className="icon-studio-nav-left">
          <Link to="/" className="icon-studio-back-link">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Cinder</span>
          </Link>
        </div>

        {/* Centered Title */}
        <div className="icon-studio-brand-title">
          <span>IconForge Explorer</span>
        </div>

        {/* Nav Right Links & Theme Toggle */}
        <div className="icon-studio-nav-right">
          <IconButton
            icon={resolvedMode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            aria-label={`Switch to ${resolvedMode === "dark" ? "light" : "dark"} mode`}
            variant="ghost"
            size="sm"
            onClick={(): void => setMode(resolvedMode === "dark" ? "light" : "dark")}
            title={`Switch to ${resolvedMode === "dark" ? "light" : "dark"} mode`}
          />
          <Link to="/components/icon" className="icon-studio-secondary-link">
            Cinder Docs
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="icon-studio-github-btn"
          >
            GitHub
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="icon-studio-main">
        <div className="icon-explorer-content">
          <div className="icon-explorer-inner">
            <div className="icon-explorer-sticky-controls">
              <IconToolbar
                searchTerm={state.searchTerm}
                totalMatches={filteredIcons.length}
                activeFilterLabel={activeFilterLabel}
                activeFilterCount={activeFilterCount}
                onOpenFilters={(): void => setIsFilterDrawerOpen(true)}
                onResetFilters={handleResetFilters}
                onSearchChange={(searchTerm: string): void =>
                  setState((prev: IconExplorerState) => ({
                    ...prev,
                    searchTerm,
                  }))
                }
              />
            </div>

            {/* Icon Grid */}
            <div className="icon-cards-container grid-layout">
              {filteredIcons.length === 0 ? (
                <div className="icon-empty-state">
                  <p className="icon-empty-title">
                    {state.selectedCollection === "favorites"
                      ? "No starred icons yet"
                      : "No matching icons found"}
                  </p>
                  <p className="icon-empty-desc">
                    {state.selectedCollection === "favorites"
                      ? "Click the star button on any icon card to bookmark it here for quick access."
                      : "Try searching for a different keyword, tag, or reset the active collection and category filters."}
                  </p>
                  <button
                    type="button"
                    className="icon-empty-reset-btn"
                    onClick={handleResetFilters}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredIcons.map((icon: IconDefinition) => (
                  <IconCard
                    key={icon.name}
                    icon={icon}
                    variant={state.selectedVariant}
                    size={state.iconSize}
                    strokeWidth={state.strokeWidth}
                    primaryColor={state.primaryColor}
                    secondaryColor={state.secondaryColor}
                    isBatchSelected={state.selectedIconsBatch.includes(
                      icon.name,
                    )}
                    isFavorite={state.favorites.includes(icon.name)}
                    onSelect={(selectedIcon: IconDefinition): void =>
                      setState((prev: IconExplorerState) => ({
                        ...prev,
                        selectedIcon,
                      }))
                    }
                    onToggleBatch={handleToggleBatch}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Slide-out Filters, Appearance & Categories Drawer */}
      <IconFilterDrawer
        open={isFilterDrawerOpen}
        state={state}
        totalMatches={filteredIcons.length}
        hasAnyActiveCustomization={activeFilterCount > 0}
        onSelectCollection={handleSelectCollection}
        onSelectCategory={handleSelectCategory}
        onVariantChange={(selectedVariant: IconVariant): void =>
          setState((prev: IconExplorerState) => ({
            ...prev,
            selectedVariant,
          }))
        }
        onSizeChange={(iconSize: number): void =>
          setState((prev: IconExplorerState) => ({ ...prev, iconSize }))
        }
        onStrokeWidthChange={(strokeWidth: number): void =>
          setState((prev: IconExplorerState) => ({
            ...prev,
            strokeWidth,
          }))
        }
        onPrimaryColorChange={(primaryColor: string): void =>
          setState((prev: IconExplorerState) => ({
            ...prev,
            primaryColor,
          }))
        }
        onSecondaryColorChange={(secondaryColor: string): void =>
          setState((prev: IconExplorerState) => ({
            ...prev,
            secondaryColor,
          }))
        }
        onResetAll={handleResetFilters}
        onClose={(): void => setIsFilterDrawerOpen(false)}
      />

      {/* Detail Inspection Modal */}
      <IconDetailModal
        icon={state.selectedIcon}
        currentVariant={state.selectedVariant}
        primaryColor={state.primaryColor}
        secondaryColor={state.secondaryColor}
        onClose={(): void =>
          setState((prev: IconExplorerState) => ({
            ...prev,
            selectedIcon: null,
          }))
        }
        onSelectIcon={(icon: IconDefinition): void =>
          setState((prev: IconExplorerState) => ({
            ...prev,
            selectedIcon: icon,
          }))
        }
      />

      {/* Batch Export Floating Action Tray */}
      <IconBatchTray
        selectedNames={state.selectedIconsBatch}
        currentVariant={state.selectedVariant}
        primaryColor={state.primaryColor}
        secondaryColor={state.secondaryColor}
        onClear={handleClearBatch}
        onSelectAll={handleSelectAllBatch}
      />
    </div>
  );
}
