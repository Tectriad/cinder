import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@tec-triad/cinder-ui";

import { AccordionDocPage } from "../../apps/web/src/pages/components/AccordionDocPage";
import { AddressAutocompleteDocPage } from "../../apps/web/src/pages/components/AddressAutocompleteDocPage";
import { AlertDocPage } from "../../apps/web/src/pages/components/AlertDocPage";
import { AvatarDocPage } from "../../apps/web/src/pages/components/AvatarDocPage";
import { BadgeDocPage } from "../../apps/web/src/pages/components/BadgeDocPage";
import { BreadcrumbDocPage } from "../../apps/web/src/pages/components/BreadcrumbDocPage";
import { ButtonDocPage } from "../../apps/web/src/pages/components/ButtonDocPage";
import { CalendarDocPage } from "../../apps/web/src/pages/components/CalendarDocPage";
import { CardDocPage } from "../../apps/web/src/pages/components/CardDocPage";
import { ChartDocPage } from "../../apps/web/src/pages/components/ChartDocPage";
import { CheckboxDocPage } from "../../apps/web/src/pages/components/CheckboxDocPage";
import { CodeEditorDocPage } from "../../apps/web/src/pages/components/CodeEditorDocPage";
import { ColorPickerProDocPage } from "../../apps/web/src/pages/components/ColorPickerProDocPage";
import { DatePickerDocPage } from "../../apps/web/src/pages/components/DatePickerDocPage";
import { DrawerDocPage } from "../../apps/web/src/pages/components/DrawerDocPage";
import { DropdownDocPage } from "../../apps/web/src/pages/components/DropdownDocPage";
import { EditorDocPage } from "../../apps/web/src/pages/components/EditorDocPage";
import { FeedbackDocPage } from "../../apps/web/src/pages/components/FeedbackDocPage";
import { FilePickerDocPage } from "../../apps/web/src/pages/components/FilePickerDocPage";
import { FloatButtonDocPage } from "../../apps/web/src/pages/components/FloatButtonDocPage";
import { FormBuilderDocPage } from "../../apps/web/src/pages/components/FormBuilderDocPage";
import { IconDocPage } from "../../apps/web/src/pages/components/IconDocPage";
import { InputDocPage } from "../../apps/web/src/pages/components/InputDocPage";
import { JSONEditorDocPage } from "../../apps/web/src/pages/components/JSONEditorDocPage";
import { LayoutDocPage } from "../../apps/web/src/pages/components/LayoutDocPage";
import { LinkDocPage } from "../../apps/web/src/pages/components/LinkDocPage";
import { ListDocPage } from "../../apps/web/src/pages/components/ListDocPage";
import { ModalDocPage } from "../../apps/web/src/pages/components/ModalDocPage";
import { MultiSelectProDocPage } from "../../apps/web/src/pages/components/MultiSelectProDocPage";
import { NavbarDocPage } from "../../apps/web/src/pages/components/NavbarDocPage";
import { OTPInputDocPage } from "../../apps/web/src/pages/components/OTPInputDocPage";
import { PaginationDocPage } from "../../apps/web/src/pages/components/PaginationDocPage";
import { PhoneInputDocPage } from "../../apps/web/src/pages/components/PhoneInputDocPage";
import { PopoverDocPage } from "../../apps/web/src/pages/components/PopoverDocPage";
import { ProgressDocPage } from "../../apps/web/src/pages/components/ProgressDocPage";
import { PromptInputDocPage } from "../../apps/web/src/pages/components/PromptInputDocPage";
import { RadioDocPage } from "../../apps/web/src/pages/components/RadioDocPage";
import { SelectDocPage } from "../../apps/web/src/pages/components/SelectDocPage";
import { SidebarDocPage } from "../../apps/web/src/pages/components/SidebarDocPage";
import { SkeletonDocPage } from "../../apps/web/src/pages/components/SkeletonDocPage";
import { SliderDocPage } from "../../apps/web/src/pages/components/SliderDocPage";
import { SpinnerDocPage } from "../../apps/web/src/pages/components/SpinnerDocPage";
import { StepperDocPage } from "../../apps/web/src/pages/components/StepperDocPage";
import { SwitchDocPage } from "../../apps/web/src/pages/components/SwitchDocPage";
import { TableDocPage } from "../../apps/web/src/pages/components/TableDocPage";
import { TabsDocPage } from "../../apps/web/src/pages/components/TabsDocPage";
import { TagDocPage } from "../../apps/web/src/pages/components/TagDocPage";
import { TextAreaDocPage } from "../../apps/web/src/pages/components/TextAreaDocPage";
import { TimePickerDocPage } from "../../apps/web/src/pages/components/TimePickerDocPage";
import { TimeRangePickerDocPage } from "../../apps/web/src/pages/components/TimeRangePickerDocPage";
import { TimelineDocPage } from "../../apps/web/src/pages/components/TimelineDocPage";
import { ToastDocPage } from "../../apps/web/src/pages/components/ToastDocPage";
import { TooltipDocPage } from "../../apps/web/src/pages/components/TooltipDocPage";
import { TypographyDocPage } from "../../apps/web/src/pages/components/TypographyDocPage";

const ALL_DOC_PAGES: readonly {
  readonly name: string;
  readonly Component: () => React.ReactNode;
}[] = [
  { name: "AccordionDocPage", Component: AccordionDocPage },
  { name: "AddressAutocompleteDocPage", Component: AddressAutocompleteDocPage },
  { name: "AlertDocPage", Component: AlertDocPage },
  { name: "AvatarDocPage", Component: AvatarDocPage },
  { name: "BadgeDocPage", Component: BadgeDocPage },
  { name: "BreadcrumbDocPage", Component: BreadcrumbDocPage },
  { name: "ButtonDocPage", Component: ButtonDocPage },
  { name: "CalendarDocPage", Component: CalendarDocPage },
  { name: "CardDocPage", Component: CardDocPage },
  { name: "ChartDocPage", Component: ChartDocPage },
  { name: "CheckboxDocPage", Component: CheckboxDocPage },
  { name: "CodeEditorDocPage", Component: CodeEditorDocPage },
  { name: "ColorPickerProDocPage", Component: ColorPickerProDocPage },
  { name: "DatePickerDocPage", Component: DatePickerDocPage },
  { name: "DrawerDocPage", Component: DrawerDocPage },
  { name: "DropdownDocPage", Component: DropdownDocPage },
  { name: "EditorDocPage", Component: EditorDocPage },
  { name: "FeedbackDocPage", Component: FeedbackDocPage },
  { name: "FilePickerDocPage", Component: FilePickerDocPage },
  { name: "FloatButtonDocPage", Component: FloatButtonDocPage },
  { name: "FormBuilderDocPage", Component: FormBuilderDocPage },
  { name: "IconDocPage", Component: IconDocPage },
  { name: "InputDocPage", Component: InputDocPage },
  { name: "JSONEditorDocPage", Component: JSONEditorDocPage },
  { name: "LayoutDocPage", Component: LayoutDocPage },
  { name: "LinkDocPage", Component: LinkDocPage },
  { name: "ListDocPage", Component: ListDocPage },
  { name: "ModalDocPage", Component: ModalDocPage },
  { name: "MultiSelectProDocPage", Component: MultiSelectProDocPage },
  { name: "NavbarDocPage", Component: NavbarDocPage },
  { name: "OTPInputDocPage", Component: OTPInputDocPage },
  { name: "PaginationDocPage", Component: PaginationDocPage },
  { name: "PhoneInputDocPage", Component: PhoneInputDocPage },
  { name: "PopoverDocPage", Component: PopoverDocPage },
  { name: "ProgressDocPage", Component: ProgressDocPage },
  { name: "PromptInputDocPage", Component: PromptInputDocPage },
  { name: "RadioDocPage", Component: RadioDocPage },
  { name: "SelectDocPage", Component: SelectDocPage },
  { name: "SidebarDocPage", Component: SidebarDocPage },
  { name: "SkeletonDocPage", Component: SkeletonDocPage },
  { name: "SliderDocPage", Component: SliderDocPage },
  { name: "SpinnerDocPage", Component: SpinnerDocPage },
  { name: "StepperDocPage", Component: StepperDocPage },
  { name: "SwitchDocPage", Component: SwitchDocPage },
  { name: "TableDocPage", Component: TableDocPage },
  { name: "TabsDocPage", Component: TabsDocPage },
  { name: "TagDocPage", Component: TagDocPage },
  { name: "TextAreaDocPage", Component: TextAreaDocPage },
  { name: "TimePickerDocPage", Component: TimePickerDocPage },
  { name: "TimeRangePickerDocPage", Component: TimeRangePickerDocPage },
  { name: "TimelineDocPage", Component: TimelineDocPage },
  { name: "ToastDocPage", Component: ToastDocPage },
  { name: "TooltipDocPage", Component: TooltipDocPage },
  { name: "TypographyDocPage", Component: TypographyDocPage },
];

describe("All Component Documentation Pages", () => {
  it.each(ALL_DOC_PAGES)("renders $name without runtime errors", ({ Component }) => {
    render(
      <ThemeProvider defaultMode="dark">
        <MemoryRouter>
          <Component />
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(screen.getAllByRole("heading").length).toBeGreaterThan(0);
  });
});
