import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  ALL_ICONS,
  ALL_ICON_CATEGORIES,
  ICONFORGE_ICON_COUNT,
  ICONFORGE_STYLE_COUNT,
  createZipArchive,
  downloadSvgFile,
  generateJsxSnippet,
  generateReactImport,
  generateSvgString,
  getCategoryById,
  getIconDefinition,
  getRelatedIcons,
  searchIcons,
  toPascalCase,
  type IconDefinition,
  type IconVariant,
} from "@tec-triad/iconforge-core";
import {
  AISparkle,
  Academics,
  Check,
  ExamPaper,
  Git,
  IconForge,
  Search,
} from "@tec-triad/iconforge-react";

describe("IconForge Core Engine", () => {
  it("exports curated icon registry and categories", () => {
    expect(ALL_ICONS.length).toBe(449);
    expect(ICONFORGE_ICON_COUNT).toBe(ALL_ICONS.length);
    expect(ICONFORGE_STYLE_COUNT).toBe(6);
    expect(ALL_ICON_CATEGORIES.length).toBeGreaterThan(15);

    const cat = getCategoryById("education");
    expect(cat?.id).toBe("education");
    expect(getIconDefinition("academics")).toBeDefined();
    expect(getIconDefinition("non-existent-icon-xyz")).toBeUndefined();
  });

  it("searches icons by query, category, aliases, tags, and limit", () => {
    const all = searchIcons({ limit: 5 });
    expect(all).toHaveLength(5);

    const academic = searchIcons({ category: "education" });
    expect(academic.length).toBe(16);

    const byQuery = searchIcons({ query: "gradebook" });
    expect(byQuery.some((i: IconDefinition) => i.name === "gradebook")).toBe(true);

    const none = searchIcons({ query: "zzzzzz-unmatched-icon" });
    expect(none).toHaveLength(0);

    const sampleIcon = getIconDefinition("academics") as IconDefinition;
    const related = getRelatedIcons(sampleIcon, 3);
    expect(related.length).toBeLessThanOrEqual(3);
    expect(related.every((r: IconDefinition) => r.name !== sampleIcon.name)).toBe(true);
  });

  it("generates SVG strings across all 6 visual variants", () => {
    const icon = getIconDefinition("academics") as IconDefinition;
    const variants: readonly IconVariant[] = [
      "outline",
      "filled",
      "duotone",
      "multicolor",
      "gradient",
      "rounded",
    ];

    for (const variant of variants) {
      const svg = generateSvgString(icon, variant, {
        size: 32,
        strokeWidth: 2,
        primaryColor: "#3b82f6",
        secondaryColor: "#60a5fa",
      });
      expect(svg).toContain("<svg");
      expect(svg).toContain('width="32"');
      if (variant === "gradient") {
        expect(svg).toContain("<linearGradient");
      }
    }
  });

  it("handles git, vscode, and visual-studio tech icons cleanly", () => {
    for (const name of ["git", "vscode", "visual-studio"]) {
      const def = getIconDefinition(name);
      expect(def).toBeDefined();
      const svg = generateSvgString(def as IconDefinition, "outline");
      expect(svg).toContain('viewBox="0 0 24 24"');
    }
  });

  it("formats export helpers, downloads SVGs, and builds uncompressed ZIP blobs", () => {
    expect(toPascalCase("exam-paper")).toBe("ExamPaper");
    expect(generateReactImport("exam-paper")).toBe(
      'import { ExamPaper } from "@tec-triad/iconforge-react";',
    );
    expect(generateJsxSnippet("exam-paper", "duotone", 20, "#3b82f6")).toBe(
      '<ExamPaper variant="duotone" size={20} color="#3b82f6" />',
    );
    expect(generateJsxSnippet("exam-paper")).toBe("<ExamPaper />");

    const icon = getIconDefinition("exam-paper") as IconDefinition;
    expect(() => downloadSvgFile(icon, "outline")).not.toThrow();

    const zipBlob = createZipArchive([
      { name: "exam-paper.svg", content: generateSvgString(icon, "outline") },
      { name: "check.svg", content: "<svg></svg>" },
    ]);
    expect(zipBlob).toBeInstanceOf(Blob);
    expect(zipBlob.size).toBeGreaterThan(50);
  });
});

describe("IconForge React Components", () => {
  it("renders IconForge component with sizes, variants, gradient ids, and fallback", () => {
    const { container } = render(
      <div>
        <IconForge name="academics" size="xs" aria-label="Academics XS" />
        <IconForge name="git" size="sm" variant="filled" aria-label="Git Filled" />
        <IconForge name="vscode" size="md" variant="duotone" aria-label="VSCode Duotone" />
        <IconForge
          name="visual-studio"
          size="lg"
          variant="gradient"
          gradientStart="#3b82f6"
          gradientEnd="#8b5cf6"
          aria-label="VS Gradient"
        />
        <IconForge name="exam-paper" size="xl" strokeWidth={1.5} aria-label="Exam XL" />
        <IconForge name="missing-icon-fallback" aria-label="Fallback Icon" />
      </div>,
    );

    expect(screen.getByLabelText("Academics XS")).toHaveAttribute("width", "14");
    expect(screen.getByLabelText("Git Filled")).toHaveAttribute("width", "18");
    expect(screen.getByLabelText("VSCode Duotone")).toHaveAttribute("width", "24");
    expect(screen.getByLabelText("VS Gradient")).toHaveAttribute("width", "32");
    expect(screen.getByLabelText("Exam XL")).toHaveAttribute("width", "48");
    expect(container.querySelector("linearGradient")).toBeInTheDocument();
  });

  it("renders named icon wrappers cleanly", () => {
    render(
      <div>
        <AISparkle size={16} data-testid="ai-sparkle" />
        <Search size={16} data-testid="search-icon" />
        <Check size={16} data-testid="check-icon" />
        <Academics size={18} data-testid="academics-icon" />
        <ExamPaper size={18} data-testid="exam-icon" />
        <Git size={18} data-testid="git-icon" />
      </div>,
    );

    expect(screen.getByTestId("ai-sparkle")).toHaveAttribute("width", "16");
    expect(screen.getByTestId("academics-icon")).toHaveAttribute("width", "18");
    expect(screen.getByTestId("git-icon")).toHaveAttribute("width", "18");
  });
});
