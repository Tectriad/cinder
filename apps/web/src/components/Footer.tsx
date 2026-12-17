import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import { Badge, CINDER_VERSION } from "@tec-triad/cinder-ui";
import { CinderLogo } from "./CinderLogo";
import { ExternalLink } from "@tec-triad/iconforge-react";

export function Footer(): ReactElement {
  return (
    <footer className="site-footer" aria-label="Site Footer">
      <div className="app-container footer-container">
        <div className="footer-columns-grid">
          {/* Brand Pillar */}
          <div className="footer-brand-col">
            <div className="footer-brand-header">
              <div className="footer-logo-box" aria-hidden="true">
                <CinderLogo size={24} />
              </div>
              <span className="footer-brand-title">CINDER UI</span>
            </div>
            <p className="footer-brand-desc">
              Developer-focused React component ecosystem engineered by TecTriad for accessible,
              composable interfaces in Cinder Slate.
            </p>
            <div className="footer-brand-badges">
              <Badge variant="success" size="sm" dot>
                v{CINDER_VERSION} Live
              </Badge>
              <Badge variant="primary" size="sm">
                MIT Licensed
              </Badge>
            </div>
          </div>

          {/* Resources */}
          <div className="footer-col">
            <h4 className="footer-col-title">Resources</h4>
            <ul className="footer-links-list">
              <li><Link to="/components/getting-started" className="footer-link">Documentation</Link></li>
              <li><Link to="/components/overview" className="footer-link">Components</Link></li>
              <li><Link to="/#playground" className="footer-link">Playground</Link></li>
              <li><Link to="/release-notes" className="footer-link">Changelog</Link></li>
              <li><Link to="/tokens" className="footer-link">Design Tokens</Link></li>
            </ul>
          </div>

          {/* Packages */}
          <div className="footer-col">
            <h4 className="footer-col-title">Packages</h4>
            <ul className="footer-links-list">
              <li>
                <a
                  href="https://www.npmjs.com/package/@tec-triad/cinder-ui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-external-link"
                >
                  <span>@tec-triad/cinder-ui</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/@tec-triad/iconforge-react"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-external-link"
                >
                  <span>@tec-triad/iconforge-react</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link to="/icons" className="footer-link">IconForge Studio</Link>
              </li>
            </ul>
          </div>

          {/* Community & Legal */}
          <div className="footer-col">
            <h4 className="footer-col-title">Community &amp; Legal</h4>
            <ul className="footer-links-list">
              <li>
                <a
                  href="https://github.com/Tectriad/cinder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-external-link"
                >
                  <span>GitHub</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Tectriad/cinder/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-external-link"
                >
                  <span>Issues</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Tectriad/cinder/discussions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-external-link"
                >
                  <span>Discussions</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Tectriad/cinder/blob/main/CONTRIBUTING.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-external-link"
                >
                  <span>Contributing</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Tectriad/cinder/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-external-link"
                >
                  <span>License (MIT)</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
              <li><Link to="/legal" className="footer-link">Privacy &amp; Legal Notice</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} TecTriad. Built with precision in Cinder Slate.
          </span>
        </div>
      </div>
    </footer>
  );
}
