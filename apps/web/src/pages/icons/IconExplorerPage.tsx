import { useState, useEffect, useMemo, useDeferredValue, useRef, type ReactElement } from "react";
import { Link } from "react-router-dom";
import {
  AISparkle,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Home,
  Menu,
  Tag,
  XClose,
} from "@tec-triad/iconforge-react";
import {
  IconButton,
  CDSunIcon,
  CDMoonIcon,
  CDLayersIcon,
  CDBoxIcon,
  useCinderTheme,
} from "@cinder-ui/core";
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

const INITIAL_ICON_BATCH = 72;

export function IconExplorerPage(): ReactElement {
  const { resolvedMode, setMode } = useCinderTheme();
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [visibleLimit, setVisibleLimit] = useState<number>(INITIAL_ICON_BATCH);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect((): (() => void) => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return (): void => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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

  const deferredSearchTerm: string = useDeferredValue(state.searchTerm);

  // Filtered icons across search, collection, category, and favorites
  const filteredIcons = useMemo<IconDefinition[]>(() => {
    const baseResults: IconDefinition[] = searchIcons({
      query: deferredSearchTerm,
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
  }, [deferredSearchTerm, state.selectedCollection, state.selectedCategory, state.favorites]);

  useEffect((): void => {
    setVisibleLimit(INITIAL_ICON_BATCH);
  }, [deferredSearchTerm, state.selectedCollection, state.selectedCategory]);

  useEffect((): (() => void) | undefined => {
    const sentinel: HTMLDivElement | null = loadMoreRef.current;
    if (!sentinel || visibleLimit >= filteredIcons.length || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer: IntersectionObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]): void => {
        if (entries.some((entry: IntersectionObserverEntry): boolean => entry.isIntersecting)) {
          setVisibleLimit((prev: number): number =>
            Math.min(prev + INITIAL_ICON_BATCH, filteredIcons.length),
          );
        }
      },
      { rootMargin: "240px" },
    );

    observer.observe(sentinel);
    return (): void => observer.disconnect();
  }, [visibleLimit, filteredIcons.length]);

  const visibleIcons = useMemo<IconDefinition[]>(
    () => filteredIcons.slice(0, visibleLimit),
    [filteredIcons, visibleLimit],
  );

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
            <ArrowLeft size={16} aria-hidden="true" />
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
            icon={resolvedMode === "dark" ? <CDSunIcon size={16} /> : <CDMoonIcon size={16} />}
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
            href="https://github.com/Tectriad/cinder"
            target="_blank"
            rel="noreferrer"
            className="icon-studio-github-btn"
          >
            GitHub
          </a>
          <button
            type="button"
            className="icon-studio-mobile-menu-btn"
            onClick={(): void => setIsMobileMenuOpen((prev: boolean): boolean => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="icon-studio-mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMobileMenuOpen ? <XClose size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Mobile Header Drawer */}
      {isMobileMenuOpen && (
        <div
          id="icon-studio-mobile-nav-drawer"
          className="icon-studio-mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="IconForge Navigation"
        >
          <nav className="icon-studio-mobile-nav-links" aria-label="Mobile IconForge Menu">
            <Link to="/" className="icon-studio-mobile-nav-link" onClick={(): void => setIsMobileMenuOpen(false)}>
              <Home size={16} aria-hidden="true" />
              <span>Home</span>
              <ArrowRight size={14} className="icon-studio-mobile-nav-arrow" aria-hidden="true" />
            </Link>
            <Link to="/components/overview" className="icon-studio-mobile-nav-link" onClick={(): void => setIsMobileMenuOpen(false)}>
              <CDBoxIcon size={16} aria-hidden="true" />
              <span>Components Overview</span>
              <ArrowRight size={14} className="icon-studio-mobile-nav-arrow" aria-hidden="true" />
            </Link>
            <Link to="/components/icon" className="icon-studio-mobile-nav-link" onClick={(): void => setIsMobileMenuOpen(false)}>
              <AISparkle size={16} color="var(--cinder-primary)" aria-hidden="true" />
              <span>IconForge Documentation</span>
              <ArrowRight size={14} className="icon-studio-mobile-nav-arrow" aria-hidden="true" />
            </Link>
            <Link to="/tokens" className="icon-studio-mobile-nav-link" onClick={(): void => setIsMobileMenuOpen(false)}>
              <CDLayersIcon size={16} aria-hidden="true" />
              <span>Design Tokens</span>
              <ArrowRight size={14} className="icon-studio-mobile-nav-arrow" aria-hidden="true" />
            </Link>
            <Link to="/release-notes" className="icon-studio-mobile-nav-link" onClick={(): void => setIsMobileMenuOpen(false)}>
              <Tag size={16} aria-hidden="true" />
              <span>Release Notes</span>
              <ArrowRight size={14} className="icon-studio-mobile-nav-arrow" aria-hidden="true" />
            </Link>
            <a
              href="https://github.com/Tectriad/cinder"
              target="_blank"
              rel="noreferrer"
              className="icon-studio-mobile-nav-link"
              onClick={(): void => setIsMobileMenuOpen(false)}
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>GitHub Repository</span>
              <ArrowRight size={14} className="icon-studio-mobile-nav-arrow" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}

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
                visibleIcons.map((icon: IconDefinition) => (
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

            {visibleLimit < filteredIcons.length && (
              <div
                ref={loadMoreRef}
                style={{ display: "flex", justifyContent: "center", padding: "24px 0 8px" }}
              >
                <button
                  type="button"
                  className="icon-empty-reset-btn"
                  onClick={(): void =>
                    setVisibleLimit((prev: number): number =>
                      Math.min(prev + INITIAL_ICON_BATCH, filteredIcons.length),
                    )
                  }
                >
                  Load More ({filteredIcons.length - visibleLimit} remaining)
                </button>
              </div>
            )}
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
