import { useEffect, useState, type ReactElement } from "react";
import { Link } from "react-router-dom";
import { Badge, Button, Card, CardDescription, CardTitle, CINDER_VERSION } from "@tec-triad/cinder-ui";
import { ArrowRight, ExternalLink, GitBranch, Tag } from "@tec-triad/iconforge-react";

interface GitHubRepoMeta {
  readonly stars: number;
  readonly openIssues: number;
}

export function LandingCommunitySection(): ReactElement {
  const [repoMeta, setRepoMeta] = useState<GitHubRepoMeta | null>(null);

  useEffect(() => {
    let cancelled: boolean = false;
    const loadRepoStats = async (): Promise<void> => {
      if (typeof fetch !== "function" || typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) {
        return;
      }
      try {
        const res = await fetch("https://api.github.com/repos/Tectriad/cinder");
        if (!res.ok) return;
        const json = (await res.json()) as { stargazers_count?: unknown; open_issues_count?: unknown };
        if (
          !cancelled &&
          typeof json.stargazers_count === "number" &&
          typeof json.open_issues_count === "number"
        ) {
          setRepoMeta({
            stars: json.stargazers_count,
            openIssues: json.open_issues_count,
          });
        }
      } catch {
        // Fallback to static repository links without fabricated numbers
      }
    };
    void loadRepoStats();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="community" className="section community-section" aria-labelledby="community-heading">
      <div className="app-container">
        <div className="section-header">
          <div className="section-tag">
            <Badge variant="accent" size="md" dot>Open Source &bull; TecTriad</Badge>
          </div>
          <h2 id="community-heading" className="section-title">
            Built in the Open. Contribute to Cinder.
          </h2>
          <p className="section-desc">
            Inspect the source, follow every release, report bugs, or propose new components on GitHub.
          </p>
        </div>

        <div className="community-grid">
          <Card variant="surface" className="community-repo-card">
            <div className="matrix-card-top">
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <GitBranch size={18} color="var(--cinder-primary)" aria-hidden="true" />
                <CardTitle style={{ fontSize: "17px" }}>Tectriad/cinder</CardTitle>
              </div>
              <Badge variant="primary" size="sm">v{CINDER_VERSION}</Badge>
            </div>
            <CardDescription className="matrix-card-desc" style={{ marginTop: "10px" }}>
              MIT-licensed monorepo hosting <code>@tec-triad/cinder-ui</code>,{" "}
              <code>@tec-triad/iconforge-core</code>, <code>@tec-triad/iconforge-react</code>, and{" "}
              <code>@tec-triad/iconforge-svg</code>.
            </CardDescription>

            <div className="community-meta-pills">
              <Badge variant="default" size="sm">Latest Release: v{CINDER_VERSION}</Badge>
              {repoMeta !== null && (
                <>
                  <Badge variant="primary" size="sm">Stars: {repoMeta.stars}</Badge>
                  <Badge variant="default" size="sm">Open Issues: {repoMeta.openIssues}</Badge>
                </>
              )}
            </div>

            <div className="hero-action-strip" style={{ marginTop: "18px" }}>
              <Button
                as="a"
                href="https://github.com/Tectriad/cinder"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                rightIcon={<ExternalLink size={14} aria-hidden="true" />}
              >
                Contribute to Cinder
              </Button>
              <Button
                as={Link}
                to="/release-notes"
                variant="outline"
                size="sm"
                leftIcon={<Tag size={14} aria-hidden="true" />}
              >
                Changelog (v{CINDER_VERSION})
              </Button>
            </div>
          </Card>

          <div className="community-links-grid">
            <a
              href="https://github.com/Tectriad/cinder/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="community-action-tile"
            >
              <span className="community-tile-title">Contribution Guide</span>
              <span className="community-tile-sub">Architecture standards, 500-line rules &amp; PR flow</span>
              <span className="showcase-doc-link">
                <span>Read CONTRIBUTING.md</span>
                <ExternalLink size={12} aria-hidden="true" />
              </span>
            </a>

            <a
              href="https://github.com/Tectriad/cinder/issues/new"
              target="_blank"
              rel="noopener noreferrer"
              className="community-action-tile"
            >
              <span className="community-tile-title">Report an Issue</span>
              <span className="community-tile-sub">Flag bugs, accessibility regressions, or docs gaps</span>
              <span className="showcase-doc-link">
                <span>Open Issue</span>
                <ExternalLink size={12} aria-hidden="true" />
              </span>
            </a>

            <a
              href="https://github.com/Tectriad/cinder/discussions"
              target="_blank"
              rel="noopener noreferrer"
              className="community-action-tile"
            >
              <span className="community-tile-title">Request a Component</span>
              <span className="community-tile-sub">Propose new UI or AI-native primitives for the roadmap</span>
              <span className="showcase-doc-link">
                <span>Start Discussion</span>
                <ExternalLink size={12} aria-hidden="true" />
              </span>
            </a>

            <Link to="/release-notes" className="community-action-tile">
              <span className="community-tile-title">Release History</span>
              <span className="community-tile-sub">Inspect v{CINDER_VERSION} security, performance &amp; component notes</span>
              <span className="showcase-doc-link">
                <span>View Release Notes</span>
                <ArrowRight size={12} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
