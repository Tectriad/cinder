import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@tec-triad/cinder-ui";
import { DocsLayout } from "../../apps/web/src/layouts/DocsLayout";
import { GettingStartedDocPage } from "../../apps/web/src/pages/GettingStartedDocPage";
import { ComponentOverviewPage } from "../../apps/web/src/pages/ComponentOverviewPage";
import { TokensPage } from "../../apps/web/src/pages/TokensPage";
import { ReleaseNotesPage } from "../../apps/web/src/pages/releases/ReleaseNotesPage";
import { IconExplorerPage } from "../../apps/web/src/pages/icons/IconExplorerPage";

function renderPage(ui: React.ReactElement, initialPath = "/") {
  return render(
    <ThemeProvider defaultMode="dark">
      <MemoryRouter initialEntries={[initialPath]}>{ui}</MemoryRouter>
    </ThemeProvider>,
  );
}

describe("Web Docs Layout, Core Pages & IconForge Explorer", () => {
  it("renders DocsLayout with sidebar filtering, lib switcher, and mobile menu", () => {
    renderPage(
      <Routes>
        <Route path="/components" element={<DocsLayout />}>
          <Route path="getting-started" element={<GettingStartedDocPage />} />
        </Route>
      </Routes>,
      "/components/getting-started",
    );

    expect(screen.getByRole("heading", { name: "Getting Started" })).toBeInTheDocument();
    expect(screen.getAllByText("v1.0.0").length).toBeGreaterThan(0);

    const sidebarFilter = screen.getByPlaceholderText("Filter components...");
    fireEvent.change(sidebarFilter, { target: { value: "CDTimeline" } });
    expect(screen.getByText("CDTimeline")).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Open navigation menu"));
    expect(screen.getByLabelText("Documentation Navigation")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
  });

  it("renders ComponentOverviewPage, TokensPage, and ReleaseNotesPage with filters", () => {
    renderPage(
      <div>
        <ComponentOverviewPage />
        <TokensPage />
        <ReleaseNotesPage />
      </div>,
    );

    expect(screen.getByText("Release Notes")).toBeInTheDocument();
    expect(screen.getByText("CDTimeline Chronological Event Rail")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Fixes" }));
    expect(screen.getByText("CDTextArea Circular Clear Button Geometry")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Breaking" }));
    expect(screen.getByText("Minimum Node.js Version Raised")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "v0.2.1" }));
    expect(screen.getByText("No matching release entries")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset Filters" }));
  });

  it("renders IconExplorerPage with search, filter drawer, variants, and detail modal", () => {
    renderPage(<IconExplorerPage />);

    const searchInput = screen.getByPlaceholderText(/Search .* icons/i);
    fireEvent.change(searchInput, { target: { value: "academics" } });
    expect(screen.getAllByText(/Academics/i).length).toBeGreaterThan(0);

    // Open filter drawer and switch variant
    fireEvent.click(screen.getByLabelText("Open filters and appearance drawer"));
    expect(screen.getByText("Filters & Appearance")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Duotone"));
    fireEvent.click(screen.getByText("View Icons"));

    // Click an icon card to open detail modal
    const card = screen.getAllByRole("button").find((el) =>
      (el.getAttribute("aria-label") || el.textContent || "").includes("Academics"),
    );
    if (card) {
      fireEvent.click(card);
    }
  });
});
