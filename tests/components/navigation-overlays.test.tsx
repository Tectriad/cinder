import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  CDAccordion,
  CDAccordionItem,
  CDBreadcrumb,
  CDCodeEditor,
  CDDrawer,
  CDDropdown,
  CDDropdownMenu,
  CDEditor,
  CDJSONEditor,
  CDModal,
  CDNavbar,
  CDNavbarBrand,
  CDPagination,
  CDPopover,
  CDSidebar,
  CDSidebarContent,
  CDSidebarFooter,
  CDSidebarGroup,
  CDSidebarHeader,
  CDSidebarItem,
  CDStep,
  CDStepper,
  CDTabs,
  CDTooltip,
} from "@tec-triad/cinder-ui";

describe("Overlays, Navigation & Rich Editors", () => {
  it("opens and closes CDModal and CDDrawer via click and Escape", () => {
    const onModalClose = vi.fn();
    const onDrawerClose = vi.fn();

    render(
      <div>
        <CDModal open title="Deploy Confirmation" onClose={onModalClose}>
          Modal Body Content
        </CDModal>
        <CDDrawer open title="Filter Drawer" placement="right" onClose={onDrawerClose}>
          Drawer Body Content
        </CDDrawer>
      </div>,
    );

    expect(screen.getByText("Modal Body Content")).toBeInTheDocument();
    expect(screen.getByText("Drawer Body Content")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onModalClose).toHaveBeenCalled();
    expect(onDrawerClose).toHaveBeenCalled();
  });

  it("renders CDTooltip, CDPopover, CDDropdown, and CDDropdownMenu", () => {
    const onMenuAction = vi.fn();
    render(
      <div>
        <CDTooltip title="Help hint">
          <button type="button">Hover Me</button>
        </CDTooltip>
        <CDPopover title="Popover Title" content="Details panel" trigger="click">
          <button type="button">Open Popover</button>
        </CDPopover>
        <CDDropdown overlay={<div>Dropdown Overlay</div>} trigger="click">
          <button type="button">Legacy Dropdown</button>
        </CDDropdown>
        <CDDropdownMenu
          items={[
            { key: "rename", label: "Rename", onClick: onMenuAction },
            { key: "archive", label: "Archive" },
          ]}
        >
          <button type="button">Menu Trigger</button>
        </CDDropdownMenu>
      </div>,
    );

    fireEvent.mouseEnter(screen.getByText("Hover Me"));
    fireEvent.click(screen.getByText("Open Popover"));
    expect(screen.getByText("Details panel")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Menu Trigger"));
    fireEvent.click(screen.getByText("Rename"));
    expect(onMenuAction).toHaveBeenCalledTimes(1);
  });

  it("renders CDNavbar, CDSidebar, CDTabs, CDBreadcrumb, CDPagination, CDStepper, and CDAccordion", () => {
    const onPageChange = vi.fn();
    const onTabChange = vi.fn();
    render(
      <div>
        <CDNavbar>
          <CDNavbarBrand title="Cinder" />
          Nav Items
        </CDNavbar>
        <CDSidebar collapsible defaultCollapsed={false}>
          <CDSidebarHeader>Header</CDSidebarHeader>
          <CDSidebarContent>
            <CDSidebarGroup title="Core">
              <CDSidebarItem active>Overview</CDSidebarItem>
            </CDSidebarGroup>
          </CDSidebarContent>
          <CDSidebarFooter>Footer</CDSidebarFooter>
        </CDSidebar>
        <CDBreadcrumb
          items={[
            { title: "Home", href: "/" },
            { title: "Components" },
          ]}
        />
        <CDTabs
          defaultValue="tab1"
          onChange={onTabChange}
          items={[
            { key: "tab1", label: "Preview", children: <div>Preview Pane</div> },
            { key: "tab2", label: "Code", children: <div>Code Pane</div> },
          ]}
        />
        <CDPagination current={1} total={50} pageSize={10} onChange={onPageChange} />
        <CDStepper current={1}>
          <CDStep title="Step 1" />
          <CDStep title="Step 2" />
        </CDStepper>
        <CDAccordion>
          <CDAccordionItem key="a1" title="FAQ Item">
            FAQ Answer
          </CDAccordionItem>
        </CDAccordion>
      </div>,
    );

    fireEvent.click(screen.getByText("Code"));
    expect(onTabChange).toHaveBeenCalledWith("tab2");
    expect(screen.getByText("Code Pane")).toBeInTheDocument();

    fireEvent.click(screen.getByText("FAQ Item"));
    expect(screen.getByText("FAQ Answer")).toBeInTheDocument();
  });

  it("renders CDEditor, CDCodeEditor, and CDJSONEditor with mode toggle", () => {
    render(
      <div>
        <CDEditor
          defaultValue="<p>Hello Cinder</p>"
          placeholder="Write release note"
        />
        <CDCodeEditor
          defaultValue="const version: string = '0.2.0';"
          language="typescript"
          title="index.ts"
        />
        <CDJSONEditor
          defaultValue={{ name: "cinder", version: "0.2.0" }}
          title="package.json"
        />
      </div>,
    );

    expect(screen.getByText("index.ts")).toBeInTheDocument();
    expect(screen.getByText("package.json")).toBeInTheDocument();
    const codeModeBtns = screen.getAllByRole("button", { name: /^Code$/i });
    fireEvent.click(codeModeBtns[0]);
  });
});
