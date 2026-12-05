import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  ALL_CD_ICONS,
  CDBadge,
  CDBox,
  CDButton,
  CDButtonDropdown,
  CDButtonGroup,
  CDCard,
  CDCardContent,
  CDCardDescription,
  CDCardFooter,
  CDCardHeader,
  CDCardTitle,
  CDCode,
  CDContainer,
  CDCopyButton,
  CDDivider,
  CDFloatButton,
  CDFloatButtonGroup,
  CDGlassPanel,
  CDGrid,
  CDGridItem,
  CDHStack,
  CDHeading,
  CDIcon,
  CDIconButton,
  CDIconForge,
  CDIcons,
  CDKbd,
  CDLabel,
  CDLink,
  CDParagraph,
  CDSnippet,
  CDSpacer,
  CDStack,
  CDTag,
  CDText,
  CDTypography,
  CDVStack,
} from "@tec-triad/cinder-ui";

describe("Foundations, Surfaces, Layout & Typography", () => {
  it("renders buttons, icon buttons, groups, dropdowns, copy button, and float buttons", () => {
    const onClick = vi.fn();
    const onMenuSelect = vi.fn();
    render(
      <div>
        <CDButton variant="primary" size="md" onClick={onClick}>
          Primary
        </CDButton>
        <CDButton isLoading variant="secondary">
          Loading
        </CDButton>
        <CDButton as="a" href="#docs" variant="outline">
          LinkBtn
        </CDButton>
        <CDIconButton icon={<CDIcons.Search size={14} />} aria-label="Icon Search" />
        <CDButtonGroup>
          <CDButton size="sm">One</CDButton>
          <CDButton size="sm">Two</CDButton>
        </CDButtonGroup>
        <CDButtonDropdown
          label="Actions"
          items={[
            { key: "edit", label: "Edit", onClick: onMenuSelect },
            { key: "delete", label: "Delete", danger: true },
          ]}
        />
        <CDCopyButton value="npm i @tec-triad/cinder-ui" />
        <CDFloatButtonGroup>
          <CDFloatButton icon={<CDIcons.ArrowUp size={16} />} tooltip="Top" />
        </CDFloatButtonGroup>
      </div>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Primary" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText("LinkBtn").closest("a")).toHaveAttribute("href", "#docs");

    fireEvent.click(screen.getByRole("button", { name: /Actions/i }));
    fireEvent.click(screen.getByText("Edit"));
    expect(onMenuSelect).toHaveBeenCalledTimes(1);

    const copyBtn = screen.getAllByRole("button").find((b) =>
      (b.getAttribute("aria-label") || "").toLowerCase().includes("copy"),
    );
    if (copyBtn) {
      fireEvent.click(copyBtn);
    }
  });

  it("renders Card, GlassPanel, Badge, Tag, Snippet, and Link", () => {
    const onTagClose = vi.fn();
    render(
      <div>
        <CDCard variant="surface" interactive>
          <CDCardHeader>
            <CDCardTitle>Cluster</CDCardTitle>
            <CDCardDescription>Healthy nodes</CDCardDescription>
          </CDCardHeader>
          <CDCardContent>Body</CDCardContent>
          <CDCardFooter>Footer</CDCardFooter>
        </CDCard>
        <CDGlassPanel>Glass Content</CDGlassPanel>
        <CDBadge variant="primary" dot pulse>
          v0.2.0
        </CDBadge>
        <CDTag closable onClose={onTagClose}>
          Closable Tag
        </CDTag>
        <CDSnippet code="npm run build" prefix="$" />
        <CDLink href="https://example.com" external>
          External Docs
        </CDLink>
      </div>,
    );

    expect(screen.getByText("Cluster")).toBeInTheDocument();
    expect(screen.getByText("Glass Content")).toBeInTheDocument();
    expect(screen.getByText("npm run build")).toBeInTheDocument();
    expect(screen.getByText("External Docs").closest("a")).toHaveAttribute("target", "_blank");

    const closeBtn = screen.getByLabelText(/Remove|Close/i);
    fireEvent.click(closeBtn);
    expect(onTagClose).toHaveBeenCalledTimes(1);
  });

  it("renders Typography primitives, Cinder icons, and CDIconForge", () => {
    render(
      <div>
        <CDTypography>Typo</CDTypography>
        <CDHeading level={2}>Heading Two</CDHeading>
        <CDParagraph copyable>Copyable paragraph text</CDParagraph>
        <CDText type="muted">Muted note</CDText>
        <CDCode>const x = 1;</CDCode>
        <CDKbd>Cmd</CDKbd>
        <CDLabel htmlFor="email">Email</CDLabel>
        <CDIcon size={16}>
          <path d="M5 12h14" />
        </CDIcon>
        <CDIconForge name="academics" variant="duotone" size={24} />
        <span>{ALL_CD_ICONS.length}</span>
      </div>,
    );

    expect(screen.getByText("Heading Two")).toBeInTheDocument();
    expect(screen.getByText("Copyable paragraph text")).toBeInTheDocument();
    expect(ALL_CD_ICONS.length).toBeGreaterThan(30);
  });

  it("renders Layout primitives Box, Container, Grid, Stack, Divider, Spacer", () => {
    render(
      <CDContainer size="lg">
        <CDBox bg="surface" p={4} rounded="md" border>
          <CDGrid columns={12} gap="md">
            <CDGridItem colSpan={6}>Left</CDGridItem>
            <CDGridItem colSpan={6}>Right</CDGridItem>
          </CDGrid>
          <CDDivider textPlacement="center">Section</CDDivider>
          <CDHStack gap={2}>
            <span>Start</span>
            <CDSpacer />
            <span>End</span>
          </CDHStack>
          <CDVStack gap={2}>
            <CDStack direction="row">Stacked</CDStack>
          </CDVStack>
        </CDBox>
      </CDContainer>,
    );

    expect(screen.getByText("Left")).toBeInTheDocument();
    expect(screen.getByText("Section")).toBeInTheDocument();
    expect(screen.getByText("Stacked")).toBeInTheDocument();
  });
});
