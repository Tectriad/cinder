import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  CDAddressAutocomplete,
  CDCheckbox,
  CDCheckboxGroup,
  CDColorPickerPro,
  CDInput,
  CDMultiSelectPro,
  CDOTPInput,
  CDPhoneInput,
  CDRadio,
  CDRadioGroup,
  CDSelect,
  CDSlider,
  CDSwitch,
  CDTextArea,
} from "@tec-triad/cinder-ui";

describe("Form Controls & Specialized Inputs", () => {
  it("handles CDInput and CDTextArea with allowClear and showCount", () => {
    const onClear = vi.fn();
    render(
      <div>
        <CDInput label="Username" placeholder="Enter user" defaultValue="alice" />
        <CDTextArea
          aria-label="Notes"
          placeholder="Notes"
          defaultValue="Initial notes"
          allowClear
          showCount
          maxLength={20}
          onClear={onClear}
        />
      </div>,
    );

    expect(screen.getByDisplayValue("alice")).toBeInTheDocument();
    expect(screen.getByText("13 / 20")).toBeInTheDocument();

    const clearBtn = screen.getByLabelText("Clear input text");
    fireEvent.click(clearBtn);
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(screen.getByText("0 / 20")).toBeInTheDocument();
  });

  it("handles CDSelect single and searchable portal dropdown", () => {
    const onChange = vi.fn();
    render(
      <CDSelect
        label="Region"
        placeholder="Pick region"
        showSearch
        allowClear
        options={[
          { label: "US East", value: "us-east" },
          { label: "EU West", value: "eu-west" },
        ]}
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByRole("combobox"));
    const option = screen.getByText("US East");
    fireEvent.click(option);
    expect(onChange).toHaveBeenCalled();
    expect(onChange.mock.calls[0][0]).toBe("us-east");
  });

  it("handles Checkbox, CheckboxGroup, Radio, RadioGroup, Switch, and Slider", () => {
    const onSwitch = vi.fn();
    const onRadio = vi.fn();
    const onSlider = vi.fn();
    render(
      <div>
        <CDCheckbox defaultChecked label="Accept Terms" />
        <CDCheckboxGroup
          defaultValue={["a"]}
          options={[
            { label: "Option A", value: "a" },
            { label: "Option B", value: "b" },
          ]}
        />
        <CDRadio value="one">Single Radio</CDRadio>
        <CDRadioGroup
          name="env"
          options={[
            { label: "Staging", value: "staging" },
            { label: "Prod", value: "prod" },
          ]}
          onChange={onRadio}
        />
        <CDSwitch defaultChecked={false} onChange={onSwitch} aria-label="Auto scale" />
        <CDSlider value={40} min={0} max={100} onChange={onSlider} aria-label="Capacity" />
      </div>,
    );

    fireEvent.click(screen.getByLabelText("Auto scale"));
    expect(onSwitch).toHaveBeenCalled();
    expect(onSwitch.mock.calls[0][0]).toBe(true);

    fireEvent.click(screen.getByText("Prod"));
    expect(onRadio).toHaveBeenCalled();
    expect(onRadio.mock.calls[0][0]).toBe("prod");
  });

  it("handles CDOTPInput typing and paste", () => {
    const onComplete = vi.fn();
    render(<CDOTPInput length={4} onComplete={onComplete} />);

    const cells = screen.getAllByRole("textbox");
    expect(cells).toHaveLength(4);
    fireEvent.paste(cells[0], {
      clipboardData: { getData: () => "1234" },
    });
    expect(onComplete).toHaveBeenCalledWith("1234");
  });

  it("renders CDPhoneInput, CDAddressAutocomplete, CDMultiSelectPro, and CDColorPickerPro", () => {
    const onColor = vi.fn();
    render(
      <div>
        <CDPhoneInput defaultValue="5551234567" />
        <CDAddressAutocomplete
          placeholder="Search street"
          fetchSuggestions={async () => [
            {
              id: "1",
              mainText: "221B Baker Street",
              secondaryText: "London",
              details: { formattedAddress: "221B Baker Street, London" },
            },
          ]}
        />
        <CDMultiSelectPro
          placeholder="Assign roles"
          options={[
            { label: "Admin", value: "admin", group: "Core" },
            { label: "Viewer", value: "viewer", group: "Core" },
          ]}
        />
        <CDColorPickerPro defaultValue="#3b82f6" onChange={onColor} />
      </div>,
    );

    expect(screen.getByPlaceholderText("Search street")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Assign roles")).toBeInTheDocument();
  });
});
