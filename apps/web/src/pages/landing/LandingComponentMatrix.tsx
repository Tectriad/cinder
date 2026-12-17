import { useState, useMemo, type ReactElement, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { Card, CardTitle, CardDescription, Badge, Input } from "@tec-triad/cinder-ui";
import { Search, ArrowRight } from "@tec-triad/iconforge-react";
import { COMPONENT_EXPLORER_CATEGORIES } from "./landingCatalogData";
import type { ComponentCategory, ComponentMeta } from "./types";

type StatusFilter = "all" | "available" | "upcoming";

export function LandingComponentMatrix(): ReactElement {
  const [selectedCatId, setSelectedCatId] = useState<string>("general");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [filterQuery, setFilterQuery] = useState<string>("");

  const activeCategory: ComponentCategory = useMemo(
    () =>
      COMPONENT_EXPLORER_CATEGORIES.find((c) => c.id === selectedCatId) ||
      COMPONENT_EXPLORER_CATEGORIES[0],
    [selectedCatId],
  );

  const displayedComponents: readonly ComponentMeta[] = useMemo(() => {
    const trimmedQuery: string = filterQuery.trim().toLowerCase();
    const baseList: readonly ComponentMeta[] = trimmedQuery
      ? COMPONENT_EXPLORER_CATEGORIES.flatMap((cat) =>
          cat.components.filter(
            (comp) =>
              comp.name.toLowerCase().includes(trimmedQuery) ||
              comp.description.toLowerCase().includes(trimmedQuery),
          ),
        )
      : activeCategory.components;

    if (statusFilter === "available") {
      return baseList.filter((comp) => comp.status !== "upcoming");
    }
    if (statusFilter === "upcoming") {
      return baseList.filter((comp) => comp.status === "upcoming");
    }
    return baseList;
  }, [activeCategory, filterQuery, statusFilter]);

  const getBadgeProps = (
    status: ComponentMeta["status"],
  ): { variant: "accent" | "default" | "warning"; label: string } => {
    if (status === "upcoming") {
      return { variant: "warning", label: "Upcoming" };
    }
    if (status === "new") {
      return { variant: "accent", label: "New" };
    }
    if (status === "updated") {
      return { variant: "accent", label: "Updated" };
    }
    return { variant: "default", label: "Available" };
  };

  return (
    <section
      id="components-explorer"
      className="section matrix-section"
      aria-labelledby="matrix-heading"
    >
      <div className="app-container">
        <div className="section-header">
          <div className="section-tag">
            <Badge variant="primary" size="md">
              Component Explorer
            </Badge>
          </div>
          <h2 id="matrix-heading" className="section-title">
            55+ Shipped Primitives &amp; Transparent Roadmap
          </h2>
          <p className="section-desc">
            Explore every implemented component category with direct links to live documentation,
            alongside upcoming AI-native and developer primitives on our roadmap.
          </p>
        </div>

        <div className="matrix-controls-bar">
          <div className="matrix-filter-top-row">
            <div className="matrix-search-wrapper">
              <Input
                value={filterQuery}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setFilterQuery(e.target.value)}
                prefixIcon={<Search size={16} aria-hidden="true" />}
                placeholder="Search components across all 8 categories..."
                aria-label="Filter components"
              />
            </div>

            <div className="matrix-status-pills" role="group" aria-label="Availability filter">
              {(["all", "available", "upcoming"] as const).map((mode: StatusFilter) => {
                const active: boolean = statusFilter === mode;
                const label: string =
                  mode === "all" ? "All" : mode === "available" ? "Available" : "Upcoming";
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={active}
                    className={`matrix-status-btn ${active ? "matrix-status-btn-active" : ""}`}
                    onClick={() => setStatusFilter(mode)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {!filterQuery && (
            <div className="matrix-pills-row" role="tablist" aria-label="Component categories">
              {COMPONENT_EXPLORER_CATEGORIES.map((cat: ComponentCategory) => {
                const isSelected: boolean = cat.id === selectedCatId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`matrix-pill-btn ${isSelected ? "matrix-pill-btn-active" : ""}`}
                    onClick={() => setSelectedCatId(cat.id)}
                  >
                    <span>{cat.name}</span>
                    <span className="matrix-pill-badge">{cat.badgeText}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="matrix-grid">
          {displayedComponents.map((comp: ComponentMeta) => {
            const badgeMeta = getBadgeProps(comp.status);
            const cardInner: ReactElement = (
              <Card
                variant="surface"
                interactive={Boolean(comp.href)}
                className={`matrix-card ${comp.status === "upcoming" ? "matrix-card-upcoming" : ""}`}
              >
                <div className="matrix-card-top">
                  <CardTitle className="matrix-card-title">{comp.name}</CardTitle>
                  <Badge variant={badgeMeta.variant} size="sm">
                    {badgeMeta.label}
                  </Badge>
                </div>
                <CardDescription className="matrix-card-desc">
                  {comp.description}
                </CardDescription>
                <div className="matrix-card-cta">
                  {comp.href ? (
                    <>
                      <span>View Documentation</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </>
                  ) : (
                    <span className="matrix-upcoming-note">In design &amp; architecture roadmap</span>
                  )}
                </div>
              </Card>
            );

            if (comp.href) {
              return (
                <Link key={comp.name} to={comp.href} className="matrix-card-link">
                  {cardInner}
                </Link>
              );
            }

            return (
              <div key={comp.name} className="matrix-card-link">
                {cardInner}
              </div>
            );
          })}
        </div>

        {displayedComponents.length === 0 && (
          <div className="matrix-empty-state">
            <p>
              No {statusFilter === "all" ? "" : `${statusFilter} `}components found
              {filterQuery ? ` matching "${filterQuery}"` : " in this category"}.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
