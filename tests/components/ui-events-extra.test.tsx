import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import {
  CDAddressAutocomplete,
  CDColorPickerPro,
  CDDatePicker,
  CDEditor,
  CDPagination,
  CDPhoneInput,
  CDTimeRangePicker,
} from "@tec-triad/cinder-ui";

describe("Additional Event & Branch Coverage", () => {
  it("handles CDPhoneInput country selection and CDAddressAutocomplete suggestion pick", async () => {
    const onPhone = vi.fn();
    const onAddress = vi.fn();

    render(
      <div>
        <CDPhoneInput defaultValue="5551234" onChange={onPhone} />
        <CDAddressAutocomplete
          debounceMs={0}
          fetchSuggestions={async () => [
            {
              id: "addr-1",
              mainText: "1600 Amphitheatre Pkwy",
              secondaryText: "Mountain View, CA",
              details: {
                formattedAddress: "1600 Amphitheatre Pkwy, Mountain View, CA",
                streetNumber: "1600",
                streetName: "Amphitheatre Pkwy",
                city: "Mountain View",
                state: "CA",
              },
            },
          ]}
          onSelectAddress={onAddress}
        />
      </div>,
    );

    const countryBtn = screen.getByRole("button", { name: /\+1|US/i });
    fireEvent.click(countryBtn);
    const searchCountry = screen.getByPlaceholderText(/Search country/i);
    fireEvent.change(searchCountry, { target: { value: "India" } });
    const indiaOption = screen.getByText(/India/i);
    fireEvent.click(indiaOption);
    expect(onPhone).toHaveBeenCalled();

    const addrInput = screen.getByPlaceholderText(/Start typing an address/i);
    fireEvent.focus(addrInput);
    fireEvent.change(addrInput, { target: { value: "1600" } });
    const suggestion = await waitFor(() => screen.getByText("1600 Amphitheatre Pkwy"));
    fireEvent.click(suggestion);
    expect(onAddress).toHaveBeenCalledWith(
      expect.objectContaining({ formattedAddress: "1600 Amphitheatre Pkwy, Mountain View, CA" }),
    );
  });

  it("handles CDPagination page clicks and CDTimeRangePicker interval add/clear", () => {
    const onPage = vi.fn();
    const onTimeRange = vi.fn();

    render(
      <div>
        <CDPagination current={2} total={60} pageSize={10} onChange={onPage} />
        <CDTimeRangePicker
          defaultValue={[{ id: "slot-1", start: "09:00", end: "12:00" }]}
          presets={[{ label: "Full Day", slots: [{ start: "09:00", end: "17:00" }] }]}
          onChange={onTimeRange}
        />
        <CDColorPickerPro defaultValue="#3b82f6" mode="both" />
        <CDDatePicker defaultValue={new Date(2026, 11, 4)} allowClear />
        <CDEditor
          defaultValue="<p>Editable</p>"
          mentions={[{ id: "u1", name: "Alice", handle: "alice" }]}
        />
      </div>,
    );

    fireEvent.click(screen.getByLabelText("Page 3"));
    expect(onPage).toHaveBeenCalledWith(3, 10);

    fireEvent.click(screen.getByText("Full Day"));
    expect(onTimeRange).toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /Gradient/i }));
  });
});
