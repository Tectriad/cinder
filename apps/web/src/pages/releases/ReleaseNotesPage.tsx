import { useState, type ReactElement } from "react";
import { Link } from "react-router-dom";
import { Badge, CDLayersIcon } from "@tec-triad/cinder-ui";
import { ArrowRight, Calendar, Tag } from "@tec-triad/iconforge-react";
import {
  RELEASE_NOTES,
  type ReleaseChangeItem,
  type ReleaseChangeKind,
  type ReleaseNoteEntry,
} from "./releaseNotesData";

type ReleaseFilterKind = "all" | ReleaseChangeKind;

const KIND_LABELS: Record<ReleaseChangeKind, string> = {
  feature: "New Feature",
  improvement: "Improvement",
  fix: "Bug Fix",
  breaking: "Breaking",
};

const KIND_BADGE_VARIANT: Record<ReleaseChangeKind, "primary" | "success" | "warning" | "danger"> = {
  feature: "primary",
  improvement: "success",
  fix: "warning",
  breaking: "danger",
};

const FILTER_OPTIONS: readonly { readonly id: ReleaseFilterKind; readonly label: string }[] = [
  { id: "all", label: "All Changes" },
  { id: "feature", label: "Features" },
  { id: "improvement", label: "Improvements" },
  { id: "fix", label: "Fixes" },
  { id: "breaking", label: "Breaking" },
];

export function ReleaseNotesPage(): ReactElement {
  const [selectedKind, setSelectedKind] = useState<ReleaseFilterKind>("all");
  const [selectedVersion, setSelectedVersion] = useState<string>("all");

  const visibleReleases: readonly ReleaseNoteEntry[] = RELEASE_NOTES.filter(
    (entry: ReleaseNoteEntry): boolean =>
      selectedVersion === "all" || entry.version === selectedVersion,
  )
    .map((entry: ReleaseNoteEntry): ReleaseNoteEntry => ({
      ...entry,
      changes:
        selectedKind === "all"
          ? entry.changes
          : entry.changes.filter(
              (change: ReleaseChangeItem): boolean => change.kind === selectedKind,
            ),
    }))
    .filter((entry: ReleaseNoteEntry): boolean => entry.changes.length > 0);

  return (
    <div className="cinder-doc-page cinder-releases-page">
      <div className="cinder-doc-header">
        <div className="cinder-releases-eyebrow">
          <Badge variant="primary" size="sm" dot>
            Release Changelog
          </Badge>
          <span className="cinder-releases-since">Tracking from v0.2.0</span>
        </div>

        <h1 className="cinder-doc-title">Release Notes</h1>
        <p className="cinder-doc-lead">
          Track new Cinder UI components, IconForge vector updates, design token improvements, and architectural milestones across each release.
        </p>
      </div>

      {/* Version & Change-Type Filter Controls */}
      <div className="cinder-releases-toolbar">
        <div className="cinder-releases-filter-group" role="group" aria-label="Filter by change type">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`cinder-releases-filter-btn ${selectedKind === opt.id ? "active" : ""}`}
              onClick={(): void => setSelectedKind(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="cinder-releases-version-pills" role="group" aria-label="Filter by release version">
          <button
            type="button"
            className={`cinder-releases-version-btn ${selectedVersion === "all" ? "active" : ""}`}
            onClick={(): void => setSelectedVersion("all")}
          >
            All Versions
          </button>
          {RELEASE_NOTES.map((rel: ReleaseNoteEntry) => (
            <button
              key={rel.version}
              type="button"
              className={`cinder-releases-version-btn ${selectedVersion === rel.version ? "active" : ""}`}
              onClick={(): void => setSelectedVersion(rel.version)}
            >
              v{rel.version}
            </button>
          ))}
        </div>
      </div>

      {/* Release Timeline */}
      {visibleReleases.length === 0 ? (
        <div className="cinder-releases-empty">
          <p className="cinder-releases-empty-title">No matching release entries</p>
          <p className="cinder-releases-empty-desc">
            Try switching back to All Changes or selecting another version.
          </p>
          <button
            type="button"
            className="cinder-releases-reset-btn"
            onClick={(): void => {
              setSelectedKind("all");
              setSelectedVersion("all");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="cinder-releases-timeline">
          {visibleReleases.map((release: ReleaseNoteEntry) => (
            <article
              key={release.version}
              id={`v${release.version}`}
              className="cinder-release-entry"
            >
              <aside className="cinder-release-aside">
                <div className="cinder-release-version-row">
                  <span className="cinder-release-version-tag">
                    <Tag size={13} aria-hidden="true" />
                    <span>v{release.version}</span>
                  </span>
                  {release.isLatest && (
                    <Badge variant="success" size="sm">
                      Latest
                    </Badge>
                  )}
                </div>
                <div className="cinder-release-date-row">
                  <Calendar size={13} aria-hidden="true" />
                  <time dateTime={release.date}>{release.date}</time>
                </div>
              </aside>

              <div className="cinder-release-card">
                <header className="cinder-release-card-header">
                  <h2 className="cinder-release-card-title">{release.title}</h2>
                  <p className="cinder-release-card-summary">{release.summary}</p>
                </header>

                {release.highlights.length > 0 && (
                  <div className="cinder-release-highlights">
                    <span className="cinder-release-highlights-label">Highlights</span>
                    <ul className="cinder-release-highlights-list">
                      {release.highlights.map((highlight: string, idx: number) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="cinder-release-changes-list">
                  {release.changes.map((change: ReleaseChangeItem, index: number) => (
                    <div key={`${release.version}-${index}`} className="cinder-release-change-item">
                      <div className="cinder-release-change-top">
                        <div className="cinder-release-change-title-wrap">
                          <Badge variant={KIND_BADGE_VARIANT[change.kind]} size="sm">
                            {KIND_LABELS[change.kind]}
                          </Badge>
                          <h3 className="cinder-release-change-title">{change.title}</h3>
                        </div>

                        {change.href && (
                          <Link to={change.href} className="cinder-release-change-link">
                            <span>{change.linkLabel || "Explore"}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        )}
                      </div>

                      <p className="cinder-release-change-summary">{change.summary}</p>

                      {change.packages && change.packages.length > 0 && (
                        <div className="cinder-release-change-packages">
                          <CDLayersIcon size={12} aria-hidden="true" />
                          {change.packages.map((pkg: string) => (
                            <code key={pkg} className="cinder-release-pkg-pill">
                              {pkg}
                            </code>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
