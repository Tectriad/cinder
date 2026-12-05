import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  CDAlert,
  CDAvatar,
  CDAvatarGroup,
  CDFeedback,
  CDFeedbackReaction,
  CDList,
  CDProgress,
  CDPromptInput,
  CDRating,
  CDSkeleton,
  CDSpinner,
  CDTable,
  CDTimeline,
  CDToastContainer,
  toast,
  type CDMCPServer,
  type CDPromptAttachment,
  type CDPromptModel,
} from "@tec-triad/cinder-ui";

describe("Feedback, Data Display, PromptInput & Timeline", () => {
  it("renders Alert, Spinner, Skeleton, Progress, Avatar, List, Table, Rating, Feedback", () => {
    const onSelect = vi.fn();
    const onSubmitFeedback = vi.fn();

    render(
      <div>
        <CDAlert type="warning" variant="subtle" title="Heads up" description="Memory at 85%" closable />
        <CDToastContainer />
        <CDSpinner size="md" />
        <CDSkeleton lines={2} />
        <CDProgress value={72} status="active" />
        <CDAvatarGroup maxCount={2}>
          <CDAvatar>AB</CDAvatar>
          <CDAvatar>CD</CDAvatar>
          <CDAvatar>EF</CDAvatar>
        </CDAvatarGroup>
        <CDList
          dataSource={[{ id: "1", title: "Node 1", description: "Healthy" }]}
          renderItem={(item) => <div key={item.id}>{item.title}</div>}
        />
        <CDTable
          rowKey="id"
          columns={[
            { title: "Service", dataIndex: "name", key: "name", sorter: true },
            { title: "Status", dataIndex: "status", key: "status" },
          ]}
          dataSource={[
            { id: "s1", name: "API Gateway", status: "Active" },
            { id: "s2", name: "Worker Pool", status: "Standby" },
          ]}
          rowSelection={{ selectedRowKeys: ["s1"], onChange: onSelect }}
        />
        <CDRating defaultValue={4} count={5} />
        <CDFeedbackReaction mode="binary" />
        <CDFeedback title="Rate Release" onSubmit={onSubmitFeedback} />
      </div>,
    );

    act(() => {
      const id = toast.success("Deployment finished");
      expect(typeof id).toBe("string");
      toast.dismiss(id);
    });

    expect(screen.getByText("API Gateway")).toBeInTheDocument();
    expect(screen.getByText("Memory at 85%")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Service"));
  });

  it("renders CDPromptInput with attachments, models, MCP reconnect, tokens, and submit", () => {
    const onSubmit = vi.fn();
    const onToggleMcp = vi.fn();
    const onReconnectMcp = vi.fn();
    const onAttachmentsChange = vi.fn();

    const models: CDPromptModel[] = [
      { id: "m1", name: "Claude Sonnet", provider: "Anthropic", badge: "Reasoning" },
      { id: "m2", name: "Gemini Pro", provider: "Google", badge: "Fast" },
    ];
    const mcpServers: CDMCPServer[] = [
      { id: "gh", name: "GitHub MCP", status: "connected", enabled: true, toolCount: 12 },
      { id: "db", name: "DB MCP", status: "error", enabled: false, toolCount: 4 },
    ];
    const attachments: CDPromptAttachment[] = [
      { id: "a1", name: "schema.sql", size: 2048, type: "text/plain" },
    ];

    render(
      <CDPromptInput
        defaultValue="Analyze schema"
        models={models}
        selectedModelId="m1"
        mcpServers={mcpServers}
        onToggleMcpServer={onToggleMcp}
        onReconnectMcpServer={onReconnectMcp}
        attachments={attachments}
        onAttachmentsChange={onAttachmentsChange}
        tokenUsage={{ used: 64000, limit: 128000, contextTokens: 60000, estimatedCost: "$0.08" }}
        suggestions={[{ id: "s1", label: "Audit Schema", prompt: "Audit DB schema" }]}
        onSubmit={onSubmit}
      />,
    );

    // Toggle model selector dropdown
    fireEvent.click(screen.getByText("Claude Sonnet"));
    expect(screen.getByText("Gemini Pro")).toBeInTheDocument();

    // Remove attachment
    fireEvent.click(screen.getByLabelText("Remove schema.sql"));
    expect(onAttachmentsChange).toHaveBeenCalledWith([]);

    // Submit prompt
    fireEvent.click(screen.getByLabelText("Send prompt"));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("renders CDTimeline via items array and declarative JSX children across modes", () => {
    const onItemClick = vi.fn();
    render(
      <div>
        <CDTimeline
          mode="alternate"
          cardVariant="surface"
          pending="Monitoring..."
          reverse
          items={[
            { id: "1", title: "Committed", timestamp: "10:00", color: "muted", badge: "Git" },
            { id: "2", title: "Deployed", timestamp: "10:15", color: "success", onClick: onItemClick },
          ]}
        />
        <CDTimeline orientation="horizontal">
          <CDTimeline.Item title="Phase 1" color="primary" loading>
            Initializing
          </CDTimeline.Item>
          <CDTimeline.Item title="Phase 2" color="danger" variant="outline">
            Flagged
          </CDTimeline.Item>
        </CDTimeline>
      </div>,
    );

    fireEvent.click(screen.getByText("Deployed"));
    expect(onItemClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Monitoring...")).toBeInTheDocument();
    expect(screen.getByText("Phase 1")).toBeInTheDocument();
  });
});
