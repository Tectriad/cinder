import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  CDBreadcrumb,
  CDCodeEditor,
  CDEditor,
  CDLink,
  CDNavbar,
  CDNavbarBrand,
  CDNavbarItem,
} from "@tec-triad/cinder-ui";
import { ALL_ICONS, generateSvgString } from "@tec-triad/iconforge-core";

describe("Security Hardening & XSS Prevention", () => {
  it("sanitizes unsafe HTML payloads inside CDEditor", () => {
    render(
      <CDEditor
        defaultValue={
          '<p>Safe <strong>text</strong></p><script>window.__xss=1</script><img src="x" onerror="alert(1)" /><a href="javascript:alert(2)" target="_blank">BadLink</a>'
        }
      />,
    );

    const textbox = screen.getByRole("textbox");
    expect(textbox.innerHTML).toContain("<p>Safe <strong>text</strong></p>");
    expect(textbox.innerHTML).not.toContain("<script");
    expect(textbox.innerHTML).not.toContain("onerror");
    expect(textbox.innerHTML).not.toContain("javascript:");
    const link = textbox.querySelector("a");
    expect(link).toBeTruthy();
    expect(link?.getAttribute("href")).toBeNull();
    expect(link?.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("blocks dangerous URI protocols on CDLink, CDNavbar, and CDBreadcrumb", () => {
    render(
      <div>
        <CDLink href="  JaVaScRiPt:alert(1)">Bad CDLink</CDLink>
        <CDLink href="https://example.com" target="_blank">
          Safe Target Blank
        </CDLink>
        <CDNavbar>
          <CDNavbarBrand title="BadBrand" href="data:text/html,<script>alert(1)</script>" />
          <CDNavbarItem href="vbscript:msgbox(1)">BadNavItem</CDNavbarItem>
          <CDNavbarItem href="/docs/button">SafeNavItem</CDNavbarItem>
        </CDNavbar>
        <CDBreadcrumb
          items={[
            { title: "BadCrumb", href: "//evil.example/phish" },
            { title: "SafeCrumb", href: "/docs" },
            { title: "Current" },
          ]}
        />
      </div>,
    );

    expect(screen.getByText("Bad CDLink").closest("a")).not.toHaveAttribute("href");
    const safeBlank = screen.getByText("Safe Target Blank").closest("a");
    expect(safeBlank).toHaveAttribute("href", "https://example.com");
    expect(safeBlank).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.getByText("BadBrand").closest("a")).toBeNull();
    expect(screen.getByText("BadNavItem").closest("a")).not.toHaveAttribute("href");
    expect(screen.getByText("SafeNavItem").closest("a")).toHaveAttribute("href", "/docs/button");

    expect(screen.getByText("BadCrumb").closest("a")).toBeNull();
    expect(screen.getByText("SafeCrumb").closest("a")).toHaveAttribute("href", "/docs");
  });

  it("escapes XML attributes in iconforge generateSvgString", () => {
    const icon = ALL_ICONS[0];
    const svg = generateSvgString(icon, "gradient", {
      ariaLabel: 'Close"><script>alert(1)</script>',
      className: 'custom" onclick="alert(1)',
      gradientStart: '#000" onload="alert(1)',
    });

    expect(svg).not.toContain('"><script>');
    expect(svg).not.toContain('onclick="alert(1)"');
    expect(svg).not.toContain('onload="alert(1)"');
    expect(svg).toContain("&quot;&gt;&lt;script&gt;");
  });

  it("escapes HTML and avoids corrupted span attributes in CDCodeEditor", () => {
    const { container } = render(
      <CDCodeEditor
        language="typescript"
        defaultValue={'const html = "<img src=x onerror=alert(1)>"; // comment = 1'}
      />,
    );

    const pre = container.querySelector(".cinder-code-highlight-layer");
    expect(pre).toBeTruthy();
    expect(pre?.innerHTML).not.toContain("<img");
    expect(pre?.querySelectorAll("img").length).toBe(0);
    expect(pre?.innerHTML).not.toContain('class<span class="cinder-tok-operator">=</span>');
  });
});
