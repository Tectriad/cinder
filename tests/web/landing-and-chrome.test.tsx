import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@tec-triad/cinder-ui";
import { Navbar } from "../../apps/web/src/components/Navbar";
import { Footer } from "../../apps/web/src/components/Footer";
import { ScrollToTop } from "../../apps/web/src/components/ScrollToTop";
import { TokensTable } from "../../apps/web/src/components/TokensTable";
import { DemoCard } from "../../apps/web/src/components/DemoCard";
import { ApiTable } from "../../apps/web/src/components/ApiTable";
import { HomePage } from "../../apps/web/src/pages/HomePage";

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <ThemeProvider defaultMode="dark">
      <MemoryRouter>{ui}</MemoryRouter>
    </ThemeProvider>,
  );
}

describe("Web Chrome, Shared Docs Components & Landing Page", () => {
  it("renders Navbar with v0.2.1 badge, theme switch, and mobile drawer toggle", () => {
    renderWithProviders(<Navbar />);
    expect(screen.getByText("v0.2.1")).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Switch to light mode"));
    expect(screen.getByLabelText("Switch to dark mode")).toBeInTheDocument();

    const menuToggle = screen.getByLabelText("Open navigation menu");
    fireEvent.click(menuToggle);
    expect(screen.getByLabelText("Mobile Navigation")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByLabelText("Mobile Navigation"),
    ).not.toBeInTheDocument();
  });

  it("renders Footer, ScrollToTop, DemoCard, ApiTable, and TokensTable", () => {
    renderWithProviders(
      <div>
        <ScrollToTop />
        <DemoCard
          title="Button Demo"
          description="Sample button"
          code="<CDButton>Ok</CDButton>"
        >
          <button type="button">Ok</button>
        </DemoCard>
        <ApiTable
          data={[
            { property: "size", description: "Button size", type: "string" },
          ]}
        />
        <TokensTable />
        <Footer />
      </div>,
    );

    expect(screen.getByText("v0.2.1 Live")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Toggle code"));
    expect(screen.getByText("<CDButton>Ok</CDButton>")).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Copy code"));
    const searchInput = screen.getByPlaceholderText("Filter tokens...");
    fireEvent.change(searchInput, { target: { value: "--cinder-primary" } });
    expect(screen.getAllByText(/--cinder-primary/).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByLabelText("Clear search"));
    expect(searchInput).toHaveValue("");
  });

  it("renders HomePage and exercises interactive Landing sections", async () => {
    renderWithProviders(<HomePage />);

    expect(screen.getAllByText("v0.2.1").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/Build better interfaces\./i)).toBeInTheDocument();

    // Switch package manager snippet tab in LandingHero
    fireEvent.click(screen.getByRole("tab", { name: "pnpm" }));
    expect(
      screen.getByText("pnpm add @tec-triad/cinder-ui"),
    ).toBeInTheDocument();

    // Toggle source code preview in lazy-loaded LandingShowcaseSection
    const showCodeBtn = await screen.findByLabelText(/Toggle source for buttons/i, {}, { timeout: 10000 });
    fireEvent.click(showCodeBtn);
    expect(screen.getByText(/<Button variant="primary" onClick=\{run\}>Deploy<\/Button>/)).toBeInTheDocument();

    // Why Cinder pillars
    expect(await screen.findByText("Why Cinder", {}, { timeout: 10000 })).toBeInTheDocument();
    expect(screen.getAllByText("Developer-first").length).toBeGreaterThanOrEqual(2);

    // Filter Component Matrix & toggle Upcoming availability filter
    const filterInput = await screen.findByLabelText(
      "Filter components",
      {},
      { timeout: 10000 },
    );
    fireEvent.change(filterInput, { target: { value: "Timeline" } });
    expect(screen.getAllByText("Timeline").length).toBeGreaterThan(0);
    fireEvent.change(filterInput, { target: { value: "" } });
    fireEvent.click(screen.getByRole("tab", { name: /Advanced/i }));
    fireEvent.click(screen.getByRole("button", { name: "Upcoming" }));
    expect(screen.getAllByText("Command Palette").length).toBeGreaterThan(0);

    // Interactive Playground controls update generated JSX immediately
    const badgeTab = await screen.findByRole("tab", { name: "CDBadge" }, { timeout: 10000 });
    fireEvent.click(badgeTab);
    expect(screen.getAllByText(/<Badge variant=/).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "lg" }));
    expect(screen.getAllByText(/size="lg"/).length).toBeGreaterThan(0);

    // Switch IconForge showcase styles
    const duotoneTab = await screen.findByRole(
      "tab",
      { name: "Duotone" },
      { timeout: 10000 },
    );
    fireEvent.click(duotoneTab);
    expect(screen.getByText(/Duotone Style:/i)).toBeInTheDocument();

    // AI-native, Community & Final CTA
    expect((await screen.findAllByText(/Built for the next generation of interfaces\./i, {}, { timeout: 10000 })).length).toBeGreaterThan(0);
    expect((await screen.findAllByText(/Contribute to Cinder/i, {}, { timeout: 10000 })).length).toBeGreaterThanOrEqual(2);
    expect((await screen.findAllByText(/Ready to build something better\?/i, {}, { timeout: 10000 })).length).toBeGreaterThan(0);
  });
});
