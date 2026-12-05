import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  CDFilePicker,
  CDOutlookCalendar,
  CDPromptInput,
  CDToastContainer,
  toast,
  type CDCalendarEvent,
} from "@tec-triad/cinder-ui";
import { validateFieldValue } from "../../packages/cinder/src/components/form-builder/validators";
import {
  formatJSONString,
  getJSONValueType,
  minifyJSONString,
  safeStringify,
  validateJSON,
} from "../../packages/cinder/src/components/json-editor/jsonUtils";
import {
  computeTextStats,
} from "../../packages/cinder/src/components/editor/editorUtils";
import {
  formatFileSize,
} from "../../packages/cinder/src/components/file-picker/FileIcons";

describe("Deep Component Interactions, Utilities & Validators", () => {
  it("renders persistent CDToast notifications and dismisses them", () => {
    render(<CDToastContainer />);

    act(() => {
      toast.info("Build queued", { duration: 0 });
      toast.warning("Cache cold", { duration: 0 });
      toast.error("Timeout", { description: "Gateway retry failed", duration: 0 });
    });

    expect(screen.getByText("Build queued")).toBeInTheDocument();
    expect(screen.getByText("Cache cold")).toBeInTheDocument();
    expect(screen.getByText("Gateway retry failed")).toBeInTheDocument();

    act(() => {
      toast.clear();
    });
    expect(screen.queryByText("Build queued")).not.toBeInTheDocument();
  });

  it("validates FormBuilder rules, presets, bounds, patterns, and async custom fns", async () => {
    expect(
      await validateFieldValue("", { name: "email", label: "Email", type: "text", required: true }, {}),
    ).toBeDefined();

    expect(
      await validateFieldValue(
        "bad-email",
        { name: "email", label: "Email", type: "text", validation: { preset: "email" } },
        {},
      ),
    ).toContain("valid email");

    expect(
      await validateFieldValue(
        "admin@cinder.dev",
        { name: "email", label: "Email", type: "text", validation: { preset: "email" } },
        {},
      ),
    ).toBeUndefined();

    expect(
      await validateFieldValue(
        "ab",
        { name: "code", label: "Code", type: "text", validation: { minLength: 4 } },
        {},
      ),
    ).toBeDefined();

    expect(
      await validateFieldValue(
        2,
        { name: "port", label: "Port", type: "number", validation: { min: 10, max: 100 } },
        {},
      ),
    ).toBeDefined();

    expect(
      await validateFieldValue(
        "taken",
        {
          name: "handle",
          label: "Handle",
          type: "text",
          validation: {
            custom: async (v) => (v === "taken" ? "Already in use" : undefined),
          },
        },
        {},
      ),
    ).toBe("Already in use");
  });

  it("exercises JSON editor utilities, text stats, and file size formatting", () => {
    expect(getJSONValueType(null)).toBe("null");
    expect(getJSONValueType([1, 2])).toBe("array");
    expect(getJSONValueType(42)).toBe("number");
    expect(getJSONValueType(true)).toBe("boolean");
    expect(getJSONValueType({ a: 1 })).toBe("object");

    const pretty = formatJSONString('{"a":1}');
    expect(pretty).toContain("\n");
    expect(minifyJSONString(pretty)).toBe('{"a":1}');
    expect(validateJSON('{"a":1}')).toBeNull();
    expect(validateJSON("{bad")).not.toBeNull();
    expect(safeStringify({ ok: true })).toContain('"ok"');

    expect(computeTextStats("hello cinder ui")).toEqual({ words: 3, chars: 15 });
    expect(formatFileSize(0)).toBe("0 B");
    expect(formatFileSize(2048)).toBe("2.0 KB");
    expect(formatFileSize(2 * 1024 * 1024)).toBe("2.0 MB");
  });

  it("opens PromptInput MCP server popover, toggles & reconnects servers, and opens token meter", () => {
    const onToggle = vi.fn();
    const onReconnect = vi.fn();
    const onStop = vi.fn();

    render(
      <CDPromptInput
        isStreaming
        onStop={onStop}
        mcpServers={[
          { id: "gh", name: "GitHub MCP", status: "connected", enabled: true, toolCount: 14 },
          { id: "pg", name: "Postgres MCP", status: "error", enabled: false, toolCount: 6 },
        ]}
        onToggleMcpServer={onToggle}
        onReconnectMcpServer={onReconnect}
        tokenUsage={{ used: 112000, limit: 128000, contextTokens: 108000, estimatedCost: "$0.22" }}
      />,
    );

    // Open MCP server popover
    const mcpTrigger = screen.getByTitle(/MCP connections/i);
    fireEvent.click(mcpTrigger);
    expect(screen.getByText("GitHub MCP")).toBeInTheDocument();
    expect(screen.getByText("Postgres MCP")).toBeInTheDocument();

    const switches = screen.getAllByRole("switch");
    fireEvent.click(switches[0]);
    expect(onToggle).toHaveBeenCalled();

    const retryBtn = screen.getByLabelText("Reconnect Postgres MCP");
    fireEvent.click(retryBtn);
    expect(onReconnect).toHaveBeenCalledWith("pg");

    // Open Token meter popover & verify stop button
    const tokenBtn = screen.getByTitle(/Context usage:/i);
    fireEvent.click(tokenBtn);
    expect(screen.getByText("$0.22")).toBeInTheDocument();

    const stopBtn = screen.getByLabelText("Stop generation");
    fireEvent.click(stopBtn);
    expect(onStop).toHaveBeenCalledTimes(1);
  });

  it("handles CDFilePicker multi-format items and CDOutlookCalendar event modal deletion", () => {
    const onDelete = vi.fn();
    const onCreate = vi.fn();
    const sampleEvent: CDCalendarEvent = {
      id: "evt-del-1",
      title: "Incident Postmortem",
      startDate: new Date(2026, 11, 4, 10, 0),
      endDate: new Date(2026, 11, 4, 11, 0),
      location: "War Room A",
      description: "Root cause timeline review",
      category: "Incident",
      variant: "danger",
    };

    render(
      <div>
        <CDFilePicker
          defaultFileList={[
            { uid: "1", name: "clip.mp4", size: 500000, fileType: "video", status: "success" },
            { uid: "2", name: "track.mp3", size: 200000, fileType: "audio", status: "uploading", percent: 50 },
            { uid: "3", name: "notes.docx", size: 12000, fileType: "document", status: "error", error: "Too large" },
          ]}
        />
        <CDOutlookCalendar
          defaultValue={new Date(2026, 11, 4)}
          defaultView="day"
          events={[sampleEvent]}
          onEventDelete={onDelete}
          onEventCreate={onCreate}
        />
      </div>,
    );

    expect(screen.getByText("clip.mp4")).toBeInTheDocument();
    expect(screen.getByText("Too large")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Incident Postmortem"));
    expect(screen.getByText("Root cause timeline review")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Delete Event" }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
