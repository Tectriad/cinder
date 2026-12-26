import { createRef, type DragEvent, type MouseEvent, type ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import {
  CDDropdown,
  CDFeedback,
  CDFilePicker,
  CDFormBuilder,
  CDTimePicker,
  CDTooltip,
  type CDFileItem,
  type CDFormBuilderRef,
  type CDFormContextValue,
  type CDFormFieldConfig,
  type CDFeedbackPayload,
} from "@tec-triad/cinder-ui";

describe("Coverage Interaction Flows", (): void => {
  it("validates, submits, fails, and resets CDFeedback across layout modes", async (): Promise<void> => {
    const onSubmit = vi.fn<(payload: CDFeedbackPayload) => Promise<boolean | void>>()
      .mockResolvedValueOnce(false)
      .mockRejectedValueOnce(new Error("Network offline"))
      .mockResolvedValueOnce(true);
    const onChange = vi.fn<(payload: Omit<CDFeedbackPayload, "submittedAt">) => void>();
    const onCancel = vi.fn<() => void>();

    render(
      <CDFeedback
        layoutMode="inline"
        title="Product Feedback"
        description="Tell us what you think"
        badge="Beta"
        requireReaction
        requireRating
        requireCategory
        requireComment
        requireEmail
        showEmail
        showAttachment
        showFollowUpToggle
        showDiagnosticsToggle
        showCancel
        onSubmit={onSubmit}
        onChange={onChange}
        onCancel={onCancel}
      />,
    );

    const submitBtn: HTMLElement = screen.getByRole("button", { name: /Submit Feedback/i });
    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Please select an expression/i)).toBeInTheDocument();
    expect(screen.getByText(/Please provide a rating/i)).toBeInTheDocument();
    expect(screen.getByText(/Please choose at least one topic/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter your feedback comments/i)).toBeInTheDocument();
    expect(screen.getByText(/Email address is required/i)).toBeInTheDocument();

    const emailInput: HTMLElement = screen.getByPlaceholderText("you@company.com");
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Please enter a valid email address/i)).toBeInTheDocument();

    const goodReaction: HTMLElement = screen.getAllByRole("radio", { name: /Good/i })[0];
    fireEvent.click(goodReaction);
    const ratingStars: HTMLElement[] = screen.getAllByRole("radio");
    if (ratingStars.length > 0) {
      fireEvent.click(ratingStars[ratingStars.length - 1]);
    }
    const uiTag: HTMLElement = screen.getByText("UI / UX");
    fireEvent.click(uiTag);
    fireEvent.click(uiTag);
    fireEvent.click(uiTag);

    const commentBox: HTMLElement = screen.getByPlaceholderText(/What worked well/i);
    fireEvent.change(commentBox, { target: { value: "Great components overall" } });
    fireEvent.change(emailInput, { target: { value: "dev@example.com" } });

    const switches: HTMLElement[] = screen.getAllByRole("switch");
    if (switches.length > 0) {
      fireEvent.click(switches[0]);
    }
    const checkboxes: HTMLElement[] = screen.getAllByRole("checkbox");
    if (checkboxes.length > 0) {
      fireEvent.click(checkboxes[checkboxes.length - 1]);
    }

    fireEvent.click(submitBtn);
    await waitFor((): void => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
    expect(await screen.findByText(/Unable to submit feedback/i)).toBeInTheDocument();

    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Network offline/i)).toBeInTheDocument();

    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Thank you for your feedback/i)).toBeInTheDocument();
    expect(onChange).toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /Submit Another Response/i }));
    expect(screen.getByRole("button", { name: /Submit Feedback/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Reset/i }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("opens and closes CDFeedback modal, drawer, and popover modes", (): void => {
    const onOpenChange = vi.fn<(open: boolean) => void>();

    render(
      <div>
        <CDFeedback layoutMode="modal" title="Modal Feedback" onOpenChange={onOpenChange} showCancel />
        <CDFeedback layoutMode="drawer" title="Drawer Feedback" showCancel />
        <CDFeedback layoutMode="popover" title="Popover Feedback" badge="New" />
      </div>,
    );

    const sendButtons: HTMLElement[] = screen.getAllByRole("button", { name: /Send Feedback/i });
    fireEvent.click(sendButtons[0]);
    expect(screen.getByText("Modal Feedback")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Reset/i }));

    fireEvent.click(sendButtons[1]);
    expect(screen.getByText("Drawer Feedback")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Give Feedback/i }));
    expect(screen.getByText("Popover Feedback")).toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalled();
  });

  it("handles CDFilePicker uploads, validation, preview, drop, and removal", async (): Promise<void> => {
    vi.useFakeTimers();
    const onChange = vi.fn<(fileList: CDFileItem[]) => void>();
    const onPreview = vi.fn<(file: CDFileItem) => void>();
    const onDrop = vi.fn<(event: DragEvent<HTMLElement>) => void>();
    const onRemove = vi.fn<(file: CDFileItem) => boolean>()
      .mockReturnValueOnce(false)
      .mockReturnValueOnce(true);

    const customRequest = vi.fn(
      (opts: {
        onProgress: (p: number) => void;
        onSuccess: () => void;
        onError: (err: Error) => void;
      }): void => {
        opts.onProgress(50);
        opts.onSuccess();
      },
    );

    const { container } = render(
      <CDFilePicker
        multiple
        maxCount={2}
        maxSize={500}
        onChange={onChange}
        onPreview={onPreview}
        onRemove={onRemove}
        onDrop={onDrop}
        beforeUpload={(file: File): boolean => !file.name.includes("blocked")}
        customRequest={customRequest}
      >
        <button type="button">Upload Files</button>
      </CDFilePicker>,
    );

    const input: HTMLInputElement | null = container.querySelector('input[type="file"]');
    expect(input).not.toBeNull();

    const validFile: File = new File(["hello"], "photo.png", { type: "image/png" });
    const blockedFile: File = new File(["nope"], "blocked.txt", { type: "text/plain" });
    const largeFile: File = new File(["x".repeat(600)], "huge.pdf", { type: "application/pdf" });

    await act(async (): Promise<void> => {
      fireEvent.change(input as HTMLInputElement, {
        target: { files: [validFile, blockedFile, largeFile] },
      });
    });

    expect(customRequest).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalled();
    expect(screen.getByText("photo.png")).toBeInTheDocument();
    expect(screen.getByText("huge.pdf")).toBeInTheDocument();

    const trigger: Element | null = container.querySelector(".cinder-file-trigger");
    expect(trigger).not.toBeNull();
    fireEvent.dragOver(trigger as Element);
    await act(async (): Promise<void> => {
      fireEvent.drop(trigger as Element, {
        dataTransfer: { files: [new File(["drop"], "dropped.txt", { type: "text/plain" })] },
      });
    });
    expect(onDrop).toHaveBeenCalledTimes(1);

    const previewButtons: HTMLElement[] = screen.queryAllByRole("button", { name: /Preview/i });
    if (previewButtons.length > 0) {
      fireEvent.click(previewButtons[0]);
      expect(onPreview).toHaveBeenCalledTimes(1);
    }

    const removeButtons: HTMLElement[] = screen.queryAllByRole("button", { name: /Remove/i });
    if (removeButtons.length > 0) {
      await act(async (): Promise<void> => {
        fireEvent.click(removeButtons[0]);
      });
      await act(async (): Promise<void> => {
        fireEvent.click(removeButtons[0]);
      });
      expect(onRemove).toHaveBeenCalled();
    }

    vi.useRealTimers();
  });

  it("handles CDTooltip hover, focus, click, escape, and placements", (): void => {
    vi.useFakeTimers();
    const onOpenChange = vi.fn<(open: boolean) => void>();

    render(
      <div>
        <CDTooltip
          title="Hover hint"
          trigger="hover"
          placement="bottom"
          color="#111111"
          mouseEnterDelay={10}
          mouseLeaveDelay={10}
          onOpenChange={onOpenChange}
        >
          <button type="button">Hover Target</button>
        </CDTooltip>
        <CDTooltip title="Focus hint" trigger="focus" placement="left">
          <button type="button">Focus Target</button>
        </CDTooltip>
        <CDTooltip title="Click hint" trigger="click" placement="right">
          <button type="button">Click Target</button>
        </CDTooltip>
      </div>,
    );

    const hoverBtn: HTMLElement = screen.getByRole("button", { name: "Hover Target" });
    fireEvent.mouseEnter(hoverBtn);
    act((): void => {
      vi.advanceTimersByTime(20);
    });
    expect(screen.getByRole("tooltip")).toHaveTextContent("Hover hint");
    fireEvent(window, new Event("resize"));
    fireEvent.mouseLeave(hoverBtn);
    act((): void => {
      vi.advanceTimersByTime(20);
    });
    expect(screen.queryByText("Hover hint")).not.toBeInTheDocument();

    const focusBtn: HTMLElement = screen.getByRole("button", { name: "Focus Target" });
    fireEvent.focus(focusBtn);
    expect(screen.getByText("Focus hint")).toBeInTheDocument();
    fireEvent.blur(focusBtn);
    expect(screen.queryByText("Focus hint")).not.toBeInTheDocument();

    const clickBtn: HTMLElement = screen.getByRole("button", { name: "Click Target" });
    fireEvent.click(clickBtn);
    expect(screen.getByText("Click hint")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByText("Click hint")).not.toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalled();

    vi.useRealTimers();
  });

  it("handles CDDropdown click, hover, menu items, outside click, and escape", (): void => {
    vi.useFakeTimers();
    const onItemClick = vi.fn<(event?: MouseEvent<HTMLButtonElement>) => void>();
    const onOpenChange = vi.fn<(open: boolean) => void>();

    render(
      <div>
        <button type="button">Outside Button</button>
        <CDDropdown
          trigger={["click", "hover"]}
          placement="topRight"
          onOpenChange={onOpenChange}
          menu={{
            items: [
              { key: "g1", groupTitle: "Actions" },
              { key: "edit", label: "Edit Item", extra: "E", onClick: onItemClick },
              { key: "div1", divider: true },
              { key: "delete", label: "Delete", danger: true, disabled: true },
            ],
          }}
        >
          <button type="button">Open Menu</button>
        </CDDropdown>
      </div>,
    );

    const trigger: HTMLElement = screen.getByRole("button", { name: "Open Menu" });
    fireEvent.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByText("Actions")).toBeInTheDocument();
    expect(screen.getByText("E")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Edit Item/i }));
    expect(onItemClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    fireEvent.mouseEnter(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.mouseLeave(trigger);
    act((): void => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    fireEvent.click(trigger);
    fireEvent.mouseDown(screen.getByRole("button", { name: "Outside Button" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    fireEvent.click(trigger);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalled();

    vi.useRealTimers();
  });

  it("handles CDTimePicker 12h selection, seconds, now, clear, and OK", (): void => {
    const onChange = vi.fn<(time: Date | null, timeString: string) => void>();

    render(
      <CDTimePicker
        format="hh:mm:ss"
        use12Hours
        hourStep={1}
        minuteStep={15}
        secondStep={30}
        disabledHours={(): number[] => [1]}
        disabledMinutes={(): number[] => [45]}
        disabledSeconds={(): number[] => [30]}
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    const zeroButtons: HTMLElement[] = screen.getAllByRole("button", { name: "00" });
    fireEvent.click(zeroButtons[0]);
    if (zeroButtons.length > 1) {
      fireEvent.click(zeroButtons[1]);
    }
    fireEvent.click(screen.getByRole("button", { name: "PM" }));
    fireEvent.click(screen.getByRole("button", { name: "02" }));
    fireEvent.click(screen.getByRole("button", { name: "AM" }));
    fireEvent.click(screen.getByRole("button", { name: "Now" }));
    expect(onChange).toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Clear time" }));
    expect(onChange).toHaveBeenLastCalledWith(null, "");

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(screen.getByRole("button", { name: "OK" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("exercises CDFormBuilder card mode, field renderers, validation, and ref API", async (): Promise<void> => {
    const formRef = createRef<CDFormBuilderRef>();
    const onSubmit = vi.fn<(values: Record<string, unknown>, formContext: CDFormContextValue) => void | Promise<void>>();
    const onChange = vi.fn<(values: Record<string, unknown>, changedField: { name: string; value: unknown }) => void>();

    const fields: CDFormFieldConfig[] = [
      { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Jane Doe" },
      { name: "age", label: "Age", type: "number", defaultValue: 25, min: 18, max: 99 },
      { name: "bio", label: "Bio", type: "textarea", placeholder: "About you", subtitle: "Optional" },
      {
        name: "role",
        label: "Role",
        type: "select",
        options: [
          { label: "Engineer", value: "eng" },
          { label: "Designer", value: "des" },
        ],
      },
      {
        name: "plan",
        label: "Plan",
        type: "radio",
        options: [
          { label: "Free", value: "free" },
          { label: "Pro", value: "pro" },
        ],
      },
      { name: "agree", label: "Agree to Terms", type: "checkbox", placeholder: "I agree" },
      {
        name: "topics",
        label: "Topics",
        type: "checkbox-group",
        options: [
          { label: "UI", value: "ui" },
          { label: "API", value: "api" },
        ],
      },
      { name: "notify", label: "Notifications", type: "switch", placeholder: "Enable email" },
      { name: "score", label: "Score", type: "slider", min: 0, max: 10, defaultValue: 5 },
      {
        name: "custom",
        label: "Custom",
        type: "custom",
        renderCustom: (): ReactElement => <div>Custom Control</div>,
      },
      {
        name: "hiddenField",
        label: "Hidden",
        type: "text",
        visible: (): boolean => false,
      },
    ];

    render(
      <CDFormBuilder
        ref={formRef}
        variant="cards"
        fields={fields}
        validationMode="onChange"
        header={{ title: "Survey", description: "Please complete" }}
        onChange={onChange}
        onSubmit={onSubmit}
      />,
    );

    const nameInput: HTMLElement = screen.getByPlaceholderText("Jane Doe");
    fireEvent.focus(nameInput);
    fireEvent.change(nameInput, { target: { value: "Jane" } });
    fireEvent.blur(nameInput);

    const ageInput: HTMLElement = screen.getByDisplayValue("25");
    fireEvent.change(ageInput, { target: { value: "30" } });

    const bioInput: HTMLElement = screen.getByPlaceholderText("About you");
    fireEvent.change(bioInput, { target: { value: "Hello" } });

    fireEvent.click(screen.getByLabelText("Pro"));
    fireEvent.click(screen.getByText("I agree"));
    fireEvent.click(screen.getByText("UI"));
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByText("Custom Control")).toBeInTheDocument();
    expect(screen.queryByText("Hidden")).not.toBeInTheDocument();

    await act(async (): Promise<void> => {
      await formRef.current?.submitForm();
    });

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalled();
    expect(formRef.current?.getValues().name).toBe("Jane");
    expect(formRef.current?.getErrors()).toEqual({});

    act((): void => {
      formRef.current?.setFieldValue("name", "Updated");
      formRef.current?.resetForm();
    });
    expect(formRef.current?.getValues().name).toBeUndefined();
  });
});
