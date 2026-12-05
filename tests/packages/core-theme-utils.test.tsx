import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  CINDER_TOKEN_PREFIX,
  CINDER_VERSION,
  ThemeProvider,
  cinderSlateDarkTheme,
  cinderSlateLightTheme,
  cn,
  defaultThemes,
  themeToCssVariables,
  useCinderTheme,
} from "@tec-triad/cinder-ui";

function ThemeProbe() {
  const { mode, resolvedMode, setMode, activeTheme, setActiveThemeId, availableThemes } =
    useCinderTheme();
  return (
    <div>
      <span data-testid="mode">{mode}</span>
      <span data-testid="resolved">{resolvedMode}</span>
      <span data-testid="theme-count">{Object.keys(availableThemes).length}</span>
      <span data-testid="bg-token">{activeTheme.colors.bg}</span>
      <button type="button" onClick={() => setMode("light")}>
        Switch Light
      </button>
      <button type="button" onClick={() => setMode("system")}>
        Switch System
      </button>
      <button type="button" onClick={() => setActiveThemeId("emerald")}>
        Custom Emerald
      </button>
    </div>
  );
}

describe("Core Package Version, Utils & Theme", () => {
  it("exports CINDER_VERSION 0.2.0 and cn utility", () => {
    expect(CINDER_VERSION).toBe("0.2.0");
    expect(cn("a", false, undefined, "b", { c: true, d: false })).toBe("a b c");
  });

  it("converts DesignTokenContract into CSS custom properties", () => {
    const vars = themeToCssVariables(cinderSlateDarkTheme);
    expect(vars["--cinder-bg"]).toBe(cinderSlateDarkTheme.colors.bg);
    expect(vars["--cinder-primary"]).toBe(cinderSlateDarkTheme.colors.primary);
    expect(cinderSlateLightTheme.colors.bg).toBe("#fafafa");
    expect(CINDER_TOKEN_PREFIX).toBe("--cinder");
    expect(Object.keys(defaultThemes).length).toBeGreaterThanOrEqual(2);
  });

  it("throws when useCinderTheme is used outside ThemeProvider", () => {
    const BrokenConsumer = () => {
      useCinderTheme();
      return null;
    };
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<BrokenConsumer />)).toThrow();
    spy.mockRestore();
  });

  it("manages dark, light, system modes and custom themes cleanly", () => {
    localStorage.clear();
    render(
      <ThemeProvider
        defaultMode="dark"
        customThemes={{
          emerald: {
            ...cinderSlateDarkTheme,
            colors: { ...cinderSlateDarkTheme.colors, primary: "#10b981" },
          },
        }}
      >
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("resolved")).toHaveTextContent("dark");
    expect(Number(screen.getByTestId("theme-count").textContent)).toBeGreaterThanOrEqual(3);

    fireEvent.click(screen.getByText("Switch Light"));
    expect(screen.getByTestId("resolved")).toHaveTextContent("light");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");

    fireEvent.click(screen.getByText("Custom Emerald"));
    fireEvent.click(screen.getByText("Switch System"));
    expect(screen.getByTestId("mode")).toHaveTextContent("system");
  });
});
