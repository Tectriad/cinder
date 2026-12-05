import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  CDAreaChart,
  CDBarChart,
  CDCalendar,
  CDColumnChart,
  CDDatePicker,
  CDFilePicker,
  CDFilePickerDragger,
  CDFilePickerPreviewModal,
  CDFormBuilder,
  CDLineChart,
  CDOutlookCalendar,
  CDPieChart,
  CDRadialBarChart,
  CDTimePicker,
  CDTimeRangePicker,
} from "@tec-triad/cinder-ui";

describe("Pickers, Calendars, FormBuilder & Charts", () => {
  it("handles CDFilePicker, Dragger, PictureCard, and PreviewModal", () => {
    const onPreviewClose = vi.fn();
    render(
      <div>
        <CDFilePicker
          listType="picture-card"
          defaultFileList={[
            {
              uid: "img-1",
              name: "topology.png",
              size: 4096,
              fileType: "image",
              status: "success",
              url: "https://example.com/topology.png",
              thumbUrl: "https://example.com/topology-thumb.png",
            },
          ]}
        />
        <CDFilePickerDragger title="Drop files" description="PNG up to 5MB" />
        <CDFilePickerPreviewModal
          open
          file={{
            uid: "pdf-1",
            name: "spec.pdf",
            size: 2048,
            fileType: "pdf",
            status: "success",
          }}
          onClose={onPreviewClose}
        />
      </div>,
    );

    expect(screen.getByText("Drop files")).toBeInTheDocument();
    expect(screen.getAllByText("spec.pdf").length).toBeGreaterThan(0);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onPreviewClose).toHaveBeenCalledTimes(1);
  });

  it("handles CDDatePicker, CDTimePicker, CDTimeRangePicker, and CDCalendar", () => {
    const onDateSelect = vi.fn();
    const onTimeRangeChange = vi.fn();
    render(
      <div>
        <CDDatePicker placeholder="Select date" allowClear onChange={onDateSelect} />
        <CDTimePicker placeholder="Select time" />
        <CDTimeRangePicker
          title="Shifts"
          defaultValue={[{ id: "s1", start: "09:00", end: "17:00" }]}
          onChange={onTimeRangeChange}
        />
        <CDCalendar defaultValue={new Date(2026, 11, 4)} />
      </div>,
    );

    expect(screen.getByText("Select date")).toBeInTheDocument();
    expect(screen.getByText("Shifts")).toBeInTheDocument();
  });

  it("handles CDOutlookCalendar views, zoom toggle, and event modals", () => {
    render(
      <CDOutlookCalendar
        defaultView="week"
        allowFullscreen
        openModalOnClick
        events={[
          {
            id: "e1",
            title: "Architecture Sync",
            startDate: new Date(2026, 11, 4, 10, 0),
            endDate: new Date(2026, 11, 4, 11, 0),
            category: "Engineering",
            variant: "primary",
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Month" }));
    fireEvent.click(screen.getByRole("button", { name: "Year" }));
    fireEvent.click(screen.getByRole("button", { name: "Day" }));
    fireEvent.click(screen.getByLabelText("Zoom Calendar"));
    expect(screen.getByLabelText("Exit Zoom")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
  });

  it("handles CDFormBuilder with wrap flag, validation, and card layout", () => {
    const { container, rerender } = render(
      <CDFormBuilder
        wrap
        fields={[
          { name: "service", label: "Service Name", type: "text", colSpan: 6, required: true },
          {
            name: "tier",
            label: "Tier",
            type: "select",
            colSpan: 6,
            options: [{ label: "Prod", value: "prod" }],
          },
        ]}
      />,
    );

    expect(container.querySelector("form.cinder-form-wrap")).toBeInTheDocument();

    rerender(
      <CDFormBuilder
        variant="cards"
        wrap={false}
        header={{ title: "Survey Header", description: "Answer below" }}
        fields={[
          {
            name: "mood",
            label: "Satisfaction",
            type: "radio",
            options: [{ label: "Great", value: "great" }],
          },
        ]}
      />,
    );

    expect(screen.getByText("Survey Header")).toBeInTheDocument();
    expect(container.querySelector("form.cinder-form-wrap")).not.toBeInTheDocument();
  });

  it("renders all Chart components cleanly", () => {
    const labels = ["Q1", "Q2", "Q3"];
    const datasets = [{ label: "Throughput", data: [12, 24, 36] }];
    const { container } = render(
      <div>
        <CDBarChart title="Bar" labels={labels} datasets={datasets} />
        <CDColumnChart title="Column" labels={labels} datasets={datasets} />
        <CDLineChart title="Line" labels={labels} datasets={datasets} />
        <CDAreaChart title="Area" labels={labels} datasets={datasets} />
        <CDPieChart title="Pie" labels={["A", "B"]} data={[40, 60]} />
        <CDRadialBarChart title="Radial" data={[{ label: "SLA", value: 75, max: 100 }]} />
      </div>,
    );

    expect(container.querySelectorAll("canvas").length).toBeGreaterThanOrEqual(5);
  });
});
