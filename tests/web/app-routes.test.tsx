import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@tec-triad/cinder-ui";
import App from "../../apps/web/src/App";
import { THEME_REFERENCES } from "../../apps/web/src/data/themes";
import { IconBatchTray } from "../../apps/web/src/pages/icons/IconBatchTray";
import { LegalNoticePage } from "../../apps/web/src/pages/LegalNoticePage";
import { ALL_ICONS } from "@tec-triad/iconforge-core";

describe("App Router, Themes Data & Icon Batch Tray", () => {
  it("renders App root route cleanly", async () => {
    window.history.pushState({}, "", "/");
    render(<App />);
    expect(
      await screen.findByText(/The Component Engineering Engine Built in/i, {}, { timeout: 10000 }),
    ).toBeInTheDocument();
  });

  it("exports theme references catalog", () => {
    expect(Array.isArray(THEME_REFERENCES)).toBe(true);
    expect(THEME_REFERENCES.length).toBeGreaterThan(0);
    expect(THEME_REFERENCES[0].id).toBe("cinder-slate");
  });

  it("handles IconBatchTray selection count, ZIP export trigger, and clear action", () => {
    const selected = ALL_ICONS.slice(0, 2).map((i) => i.name);
    let cleared = false;

    render(
      <ThemeProvider defaultMode="dark">
        <MemoryRouter>
          <IconBatchTray
            selectedNames={selected}
            currentVariant="outline"
            primaryColor="#3b82f6"
            secondaryColor="#60a5fa"
            onClear={() => {
              cleared = true;
            }}
            onSelectAll={() => {}}
          />
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(screen.getByText("icons selected for export")).toBeInTheDocument();
    const downloadBtn = screen.getByRole("button", { name: /Download ZIP|Export ZIP/i });
    fireEvent.click(downloadBtn);

    const clearBtn = screen.getByRole("button", { name: /Clear/i });
    fireEvent.click(clearBtn);
    expect(cleared).toBe(true);
  });

  it("renders LegalNoticePage disclosures cleanly", () => {
    render(
      <ThemeProvider defaultMode="dark">
        <MemoryRouter>
          <LegalNoticePage />
        </MemoryRouter>
      </ThemeProvider>,
    );
    expect(screen.getByText(/Legal, Privacy & Trademark Notice/i)).toBeInTheDocument();
    expect(screen.getByText(/MIT Open-Source License/i)).toBeInTheDocument();
    expect(screen.getByText(/Trademarks & Third-Party Brand Icons/i)).toBeInTheDocument();
  });
});
