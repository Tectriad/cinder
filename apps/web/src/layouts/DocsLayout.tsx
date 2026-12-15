import { useState, useEffect, useMemo, useRef, type ChangeEvent, type ReactElement } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Badge,
  IconButton,
  CDIcons,
  useCinderTheme,
} from "@cinder-ui/core";
import { ICONFORGE_ICON_COUNT, ICONFORGE_STYLE_COUNT } from "@tec-triad/iconforge-core";
import {
  AISparkle,
  ArrowRight,
  Home,
  Menu,
  Tag,
  XClose,
} from "@tec-triad/iconforge-react";
import { CinderLogo } from "../components/CinderLogo";
import {
  COMPONENT_CATEGORIES,
  type ComponentCategory,
  type ComponentNavItem,
} from "./docsSidebarData";

const MOBILE_MEDIA_QUERY = "(max-width: 960px)";

export function DocsLayout(): ReactElement {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeLibrary, setActiveLibrary] = useState<string>("@cinder-ui/core");
  const [showLibDropdown, setShowLibDropdown] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const libSwitcherRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const { resolvedMode, setMode } = useCinderTheme();

  // Close transient drawers and popovers on route change
  useEffect((): void => {
    setIsMobileMenuOpen(false);
    setIsMobileSidebarOpen(false);
    setShowLibDropdown(false);
  }, [location.pathname]);

  // Dismiss menus on Escape or outside click
  useEffect((): (() => void) => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsMobileSidebarOpen(false);
        setShowLibDropdown(false);
      }
    };

    const handlePointerDown = (event: MouseEvent): void => {
      if (
        showLibDropdown &&
        libSwitcherRef.current &&
        !libSwitcherRef.current.contains(event.target as Node)
      ) {
        setShowLibDropdown(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handlePointerDown);
    return (): void => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, [showLibDropdown]);

  const handleToggleSidebar = (): void => {
    const isMobileViewport: boolean = window.matchMedia(MOBILE_MEDIA_QUERY).matches;
    if (isMobileViewport) {
      setIsMobileMenuOpen(false);
      setIsMobileSidebarOpen((prev: boolean): boolean => !prev);
      return;
    }
    setIsSidebarCollapsed((prev: boolean): boolean => !prev);
  };

  const handleToggleMobileMenu = (): void => {
    setIsMobileSidebarOpen(false);
    setShowLibDropdown(false);
    setIsMobileMenuOpen((prev: boolean): boolean => !prev);
  };

  const filteredCategories = useMemo<ComponentCategory[]>(() => {
    const query: string = searchTerm.toLowerCase();
    if (!query) return [...COMPONENT_CATEGORIES];
    return COMPONENT_CATEGORIES.map(
      (cat: ComponentCategory): ComponentCategory => ({
        ...cat,
        items: cat.items.filter(
          (item: ComponentNavItem): boolean =>
            item.name.toLowerCase().includes(query) ||
            item.subtitle.toLowerCase().includes(query),
        ),
      }),
    ).filter((cat: ComponentCategory): boolean => cat.items.length > 0);
  }, [searchTerm]);

  return (
    <div className="cinder-docs-layout">
      {/* Top Navigation Bar */}
      <header className="cinder-top-nav">
        <div className="cinder-top-nav-left">
          <Link to="/" className="cinder-brand" aria-label="Cinder UI Home">
            <div className="cinder-brand-icon">
              <CinderLogo size={32} />
            </div>
            <span className="cinder-brand-title">CINDER UI</span>
          </Link>

          <button
            type="button"
            className="cinder-docs-sidebar-toggle-btn"
            onClick={handleToggleSidebar}
            aria-label="Toggle component navigation sidebar"
            title="Toggle component navigation sidebar"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
            </svg>
          </button>

          {/* Multiple Component Library Switcher */}
          <div className="cinder-lib-switcher" ref={libSwitcherRef}>
            <button
              className="cinder-lib-btn"
              onClick={(): void => setShowLibDropdown((prev: boolean): boolean => !prev)}
              aria-expanded={showLibDropdown}
              type="button"
            >
              <span className="cinder-lib-tag">{activeLibrary}</span>
              <span className="cinder-lib-version">v0.2.1</span>
              <CDIcons.ChevronDown size={14} color="var(--cinder-muted)" />
            </button>

            {showLibDropdown && (
              <div className="cinder-lib-menu" role="menu">
                <div
                  className={`cinder-lib-menu-item ${activeLibrary === "@cinder-ui/core" ? "active" : ""}`}
                  onClick={(): void => {
                    setActiveLibrary("@cinder-ui/core");
                    setShowLibDropdown(false);
                  }}
                  role="menuitem"
                  tabIndex={0}
                >
                  <div className="cinder-lib-menu-header">
                    <span style={{ fontWeight: 600 }}>@cinder-ui/core</span>
                    <Badge variant="primary" size="sm" className="cinder-lib-status-badge">
                      Active
                    </Badge>
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--cinder-muted)" }}>
                    Core UI Primitives &amp; Foundation
                  </div>
                </div>
                <Link
                  to="/icons"
                  className="cinder-lib-menu-item"
                  style={{ textDecoration: "none", color: "inherit", display: "block" }}
                  onClick={(): void => setShowLibDropdown(false)}
                >
                  <div className="cinder-lib-menu-header">
                    <span style={{ fontWeight: 600 }}>@tec-triad/iconforge-react</span>
                    <Badge variant="success" size="sm" className="cinder-lib-status-badge">
                      Ecosystem
                    </Badge>
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--cinder-muted)" }}>
                    {ICONFORGE_ICON_COUNT} Icons &middot; {ICONFORGE_ICON_COUNT * ICONFORGE_STYLE_COUNT} SVGs in {ICONFORGE_STYLE_COUNT} Styles
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Nav Links + Controls */}
        <div className="cinder-top-nav-right">
          <nav className="cinder-nav-menu" aria-label="Docs Primary Navigation">
            <NavLink to="/" className={({ isActive }): string => `cinder-nav-link ${isActive ? "active" : ""}`}>
              Home
            </NavLink>
            <NavLink to="/components/button" className={({ isActive }): string => `cinder-nav-link ${isActive ? "active" : ""}`}>
              Components
            </NavLink>
            <NavLink to="/icons" className={({ isActive }): string => `cinder-nav-link ${isActive ? "active" : ""}`}>
              Icon Studio
            </NavLink>
            <NavLink to="/tokens" className={({ isActive }): string => `cinder-nav-link ${isActive ? "active" : ""}`}>
              Design Tokens
            </NavLink>
            <NavLink to="/release-notes" className={({ isActive }): string => `cinder-nav-link ${isActive ? "active" : ""}`}>
              Releases
            </NavLink>
          </nav>

          <IconButton
            icon={resolvedMode === "dark" ? <CDIcons.Sun size={16} /> : <CDIcons.Moon size={16} />}
            aria-label={`Switch to ${resolvedMode === "dark" ? "light" : "dark"} mode`}
            variant="ghost"
            size="sm"
            onClick={(): void => setMode(resolvedMode === "dark" ? "light" : "dark")}
            title={`Switch to ${resolvedMode === "dark" ? "light" : "dark"} mode`}
          />

          <button
            type="button"
            className="cinder-docs-mobile-menu-btn"
            onClick={handleToggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="docs-mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMobileMenuOpen ? <XClose size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Mobile Docs Top Nav Drawer */}
      {isMobileMenuOpen && (
        <div
          id="docs-mobile-nav-drawer"
          className="cinder-docs-mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Documentation Navigation"
        >
          <nav className="cinder-docs-mobile-nav-links" aria-label="Mobile Docs Links">
            <Link to="/" className="cinder-docs-mobile-nav-link">
              <Home size={16} aria-hidden="true" />
              <span>Home</span>
              <ArrowRight size={14} className="cinder-docs-mobile-nav-arrow" aria-hidden="true" />
            </Link>
            <Link to="/components/overview" className="cinder-docs-mobile-nav-link">
              <CDIcons.Box size={16} aria-hidden="true" />
              <span>Components Overview</span>
              <ArrowRight size={14} className="cinder-docs-mobile-nav-arrow" aria-hidden="true" />
            </Link>
            <Link to="/icons" className="cinder-docs-mobile-nav-link">
              <AISparkle size={16} color="var(--cinder-primary)" aria-hidden="true" />
              <span>IconForge Studio ({ICONFORGE_ICON_COUNT} Icons)</span>
              <ArrowRight size={14} className="cinder-docs-mobile-nav-arrow" aria-hidden="true" />
            </Link>
            <Link to="/tokens" className="cinder-docs-mobile-nav-link">
              <CDIcons.Layers size={16} aria-hidden="true" />
              <span>Design Tokens</span>
              <ArrowRight size={14} className="cinder-docs-mobile-nav-arrow" aria-hidden="true" />
            </Link>
            <Link to="/release-notes" className="cinder-docs-mobile-nav-link">
              <Tag size={16} aria-hidden="true" />
              <span>Release Notes (v0.2.1)</span>
              <ArrowRight size={14} className="cinder-docs-mobile-nav-arrow" aria-hidden="true" />
            </Link>
          </nav>

          <div className="cinder-docs-mobile-nav-actions">
            <button
              type="button"
              className="cinder-docs-mobile-browse-btn"
              onClick={(): void => {
                setIsMobileMenuOpen(false);
                setIsMobileSidebarOpen(true);
              }}
            >
              Browse Component Sidebar
            </button>
          </div>
        </div>
      )}

      {/* Main Body: Sidebar + Content */}
      <div className="cinder-body-container">
        {isMobileSidebarOpen && (
          <div
            className="cinder-docs-sidebar-backdrop"
            onClick={(): void => setIsMobileSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Desktop Floating Edge Collapse Toggle */}
        <button
          type="button"
          className="cinder-docs-sidebar-edge-toggle"
          style={{ left: isSidebarCollapsed ? "8px" : "268px" }}
          onClick={(): void => setIsSidebarCollapsed((prev: boolean): boolean => !prev)}
          aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isSidebarCollapsed ? <CDIcons.ChevronRight size={14} /> : <CDIcons.ChevronLeft size={14} />}
        </button>

        {/* Left Sidebar (Sticky on Desktop, Off-canvas Drawer on Mobile) */}
        <aside
          className={`cinder-docs-sidebar ${isSidebarCollapsed ? "collapsed" : ""} ${isMobileSidebarOpen ? "mobile-open" : ""}`}
        >
          <div className="cinder-docs-sidebar-header">
            <div className="cinder-docs-sidebar-mobile-top">
              <span className="cinder-docs-sidebar-mobile-label">Components</span>
              <button
                type="button"
                className="cinder-docs-sidebar-mobile-close"
                onClick={(): void => setIsMobileSidebarOpen(false)}
                aria-label="Close component sidebar"
              >
                <XClose size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="cinder-docs-sidebar-search">
              <CDIcons.Search size={13} className="cinder-docs-sidebar-search-icon" />
              <input
                type="text"
                placeholder="Filter components..."
                value={searchTerm}
                onChange={(e: ChangeEvent<HTMLInputElement>): void => setSearchTerm(e.target.value)}
                className="cinder-docs-sidebar-search-input"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={(): void => setSearchTerm("")}
                  className="cinder-docs-sidebar-search-clear"
                  aria-label="Clear filter"
                >
                  &times;
                </button>
              )}
            </div>

            <nav className="cinder-docs-sidebar-quick-nav">
              <NavLink
                to="/components/getting-started"
                className={({ isActive }): string =>
                  `cinder-docs-sidebar-quick-link ${isActive ? "active" : ""}`
                }
              >
                <CDIcons.Sparkles size={13} />
                <span>Start</span>
              </NavLink>
              <NavLink
                to="/components/overview"
                className={({ isActive }): string =>
                  `cinder-docs-sidebar-quick-link ${isActive ? "active" : ""}`
                }
              >
                <CDIcons.Box size={13} />
                <span>Overview</span>
              </NavLink>
              <NavLink
                to="/tokens"
                className={({ isActive }): string =>
                  `cinder-docs-sidebar-quick-link ${isActive ? "active" : ""}`
                }
              >
                <CDIcons.Layers size={13} />
                <span>Tokens</span>
              </NavLink>
            </nav>
          </div>

          <div className="cinder-docs-sidebar-groups">
            {filteredCategories.length === 0 ? (
              <div className="cinder-docs-sidebar-empty">
                <span className="cinder-docs-sidebar-empty-text">No components found</span>
                <button
                  type="button"
                  onClick={(): void => setSearchTerm("")}
                  className="cinder-docs-sidebar-empty-btn"
                >
                  Clear filter
                </button>
              </div>
            ) : (
              filteredCategories.map((cat: ComponentCategory): ReactElement => (
                <div key={cat.title} className="cinder-docs-sidebar-group">
                  <div className="cinder-docs-sidebar-group-header">
                    <span className="cinder-docs-sidebar-group-title">{cat.title}</span>
                    <span className="cinder-docs-sidebar-group-count">{cat.items.length}</span>
                  </div>
                  <div className="cinder-docs-sidebar-items">
                    {cat.items.map((item: ComponentNavItem): ReactElement => (
                      <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }): string =>
                          `cinder-docs-sidebar-item ${isActive ? "active" : ""}`
                        }
                        title={`${item.name} — ${item.subtitle}`}
                      >
                        <div className="cinder-docs-sidebar-item-left">
                          <span className="cinder-docs-sidebar-item-name">{item.name}</span>
                          <span className="cinder-docs-sidebar-item-sub">{item.subtitle}</span>
                        </div>
                        {item.badge && (
                          <span className="cinder-docs-sidebar-badge">{item.badge}</span>
                        )}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="cinder-main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
