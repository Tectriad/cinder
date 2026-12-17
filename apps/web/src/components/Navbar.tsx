import { useState, useEffect, type ReactElement } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Button,
  Badge,
  IconButton,
  useCinderTheme,
  CINDER_VERSION,
  CDLayersIcon,
  CDBoxIcon,
  CDSunIcon,
  CDMoonIcon,
} from "@tec-triad/cinder-ui";
import { ICONFORGE_ICON_COUNT, ICONFORGE_STYLE_COUNT } from "@tec-triad/iconforge-core";
import {
  AISparkle,
  Menu,
  XClose,
  ArrowRight,
  Tag,
  GitBranch,
  SlidersHorizontal,
} from "@tec-triad/iconforge-react";
import { CinderLogo } from "./CinderLogo";

export function Navbar(): ReactElement {
  const { resolvedMode, setMode } = useCinderTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = (): void => {
    setMode(resolvedMode === "dark" ? "light" : "dark");
  };

  return (
    <header className="site-header">
      <div className="app-container site-nav">
        {/* Left: Logo + Brand */}
        <Link to="/" className="brand-wrapper" aria-label="Cinder UI Home">
          <div className="brand-logo-icon">
            <CinderLogo size={32} />
          </div>
          <span className="brand-name">CINDER UI</span>
          <Badge variant="primary" size="sm" dot pulse>
            v{CINDER_VERSION}
          </Badge>
        </Link>

        {/* Center Navigation Links */}
        <nav className="nav-links" aria-label="Main Navigation">
          <Link
            to="/components/overview"
            className={`nav-link ${location.pathname.startsWith("/components/overview") ? "nav-link-active" : ""}`}
          >
            <span>Components</span>
          </Link>
          <Link
            to="/#why-cinder"
            className={`nav-link ${location.pathname === "/" && location.hash === "#why-cinder" ? "nav-link-active" : ""}`}
          >
            <span>Features</span>
          </Link>
          <Link
            to="/#playground"
            className={`nav-link ${location.pathname === "/" && location.hash === "#playground" ? "nav-link-active" : ""}`}
          >
            <span>Playground</span>
          </Link>
          <Link
            to="/components/getting-started"
            className={`nav-link ${location.pathname.startsWith("/components") && !location.pathname.startsWith("/components/overview") ? "nav-link-active" : ""}`}
          >
            <span>Documentation</span>
          </Link>
          <Link
            to="/release-notes"
            className={`nav-link ${location.pathname.startsWith("/release-notes") || location.pathname.startsWith("/changelog") ? "nav-link-active" : ""}`}
          >
            <span>Changelog</span>
          </Link>
        </nav>

        {/* Right Actions: GitHub, Theme Switcher, Get Started CTA */}
        <div className="nav-right-actions">
          <a
            href="https://github.com/Tectriad/cinder"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github-icon-link"
            aria-label="Cinder UI GitHub repository"
            title="GitHub Repository"
          >
            <GitBranch size={16} aria-hidden="true" />
          </a>

          <IconButton
            icon={resolvedMode === "dark" ? <CDSunIcon size={16} /> : <CDMoonIcon size={16} />}
            aria-label={`Switch to ${resolvedMode === "dark" ? "light" : "dark"} mode`}
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            title={`Switch to ${resolvedMode === "dark" ? "light" : "dark"} mode`}
          />

          <Button
            as={Link}
            to="/components/getting-started"
            variant="primary"
            size="sm"
            className="nav-cta-btn"
          >
            Get Started
          </Button>

          <button
            type="button"
            className="mobile-menu-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMobileMenuOpen ? (
              <XClose size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="mobile-nav-drawer-content app-container">
            <nav className="mobile-nav-links" aria-label="Mobile Menu">
              <Link to="/components/overview" className="mobile-nav-link">
                <div className="mobile-nav-icon-box">
                  <CDBoxIcon size={18} color="var(--cinder-primary)" aria-hidden="true" />
                </div>
                <div className="mobile-nav-link-text">
                  <span className="mobile-nav-link-title">Components</span>
                  <span className="mobile-nav-link-sub">Explore the component library</span>
                </div>
                <ArrowRight size={14} className="mobile-nav-arrow" aria-hidden="true" />
              </Link>

              <Link to="/#why-cinder" className="mobile-nav-link">
                <div className="mobile-nav-icon-box">
                  <AISparkle size={18} color="var(--cinder-primary)" aria-hidden="true" />
                </div>
                <div className="mobile-nav-link-text">
                  <span className="mobile-nav-link-title">Features</span>
                  <span className="mobile-nav-link-sub">Composability, types &amp; accessibility</span>
                </div>
                <ArrowRight size={14} className="mobile-nav-arrow" aria-hidden="true" />
              </Link>

              <Link to="/#playground" className="mobile-nav-link">
                <div className="mobile-nav-icon-box">
                  <SlidersHorizontal size={18} color="var(--cinder-primary)" aria-hidden="true" />
                </div>
                <div className="mobile-nav-link-text">
                  <span className="mobile-nav-link-title">Playground</span>
                  <span className="mobile-nav-link-sub">Live property controls &amp; JSX generator</span>
                </div>
                <ArrowRight size={14} className="mobile-nav-arrow" aria-hidden="true" />
              </Link>

              <Link to="/components/getting-started" className="mobile-nav-link">
                <div className="mobile-nav-icon-box">
                  <CDLayersIcon size={18} color="var(--cinder-primary)" aria-hidden="true" />
                </div>
                <div className="mobile-nav-link-text">
                  <span className="mobile-nav-link-title">Documentation</span>
                  <span className="mobile-nav-link-sub">Install, theming &amp; component APIs</span>
                </div>
                <ArrowRight size={14} className="mobile-nav-arrow" aria-hidden="true" />
              </Link>

              <Link to="/icons" className="mobile-nav-link">
                <div className="mobile-nav-icon-box">
                  <AISparkle size={18} color="var(--cinder-primary)" aria-hidden="true" />
                </div>
                <div className="mobile-nav-link-text">
                  <span className="mobile-nav-link-title">IconForge Studio</span>
                  <span className="mobile-nav-link-sub">
                    {ICONFORGE_ICON_COUNT} icons ({ICONFORGE_ICON_COUNT * ICONFORGE_STYLE_COUNT} SVGs)
                  </span>
                </div>
                <ArrowRight size={14} className="mobile-nav-arrow" aria-hidden="true" />
              </Link>

              <Link to="/release-notes" className="mobile-nav-link">
                <div className="mobile-nav-icon-box">
                  <Tag size={18} color="var(--cinder-primary)" aria-hidden="true" />
                </div>
                <div className="mobile-nav-link-text">
                  <span className="mobile-nav-link-title">Changelog</span>
                  <span className="mobile-nav-link-sub">v{CINDER_VERSION} releases &amp; history</span>
                </div>
                <ArrowRight size={14} className="mobile-nav-arrow" aria-hidden="true" />
              </Link>
            </nav>

            <div className="mobile-nav-footer">
              <span className="mobile-nav-version">@tec-triad/cinder-ui v{CINDER_VERSION}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                leftIcon={resolvedMode === "dark" ? <CDSunIcon size={14} /> : <CDMoonIcon size={14} />}
              >
                {resolvedMode === "dark" ? "Light Mode" : "Dark Mode"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
