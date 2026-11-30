import { useState, type ReactElement } from "react";
import {
  CDFeedback,
  CDRating,
  CDFeedbackReaction,
  Button,
  Badge,
  type CDFeedbackPayload,
  type CDRatingVariant,
} from "@cinder-ui/core";
import { DemoCard } from "../../components/DemoCard";
import { ApiTable } from "../../components/ApiTable";
import {
  FEEDBACK_API_PROPS,
  RATING_API_PROPS,
  REACTION_API_PROPS,
  FULL_FEEDBACK_CODE,
  RATING_PRIMITIVE_CODE,
  REACTION_PRIMITIVE_CODE,
  LAYOUT_MODES_CODE,
} from "./feedbackDocData";

export function FeedbackDocPage(): ReactElement {
  const [lastPayload, setLastPayload] = useState<CDFeedbackPayload | null>(null);
  const [starScore, setStarScore] = useState<number>(4.5);
  const [npsScore, setNpsScore] = useState<number>(9);
  const [sentimentValue, setSentimentValue] = useState<string>("satisfied");
  const [binaryValue, setBinaryValue] = useState<string>("helpful");
  const [activeRatingVariant, setActiveRatingVariant] = useState<CDRatingVariant>("star");

  const handleFeedbackSubmit = async (payload: CDFeedbackPayload): Promise<void> => {
    await new Promise<void>((resolve) => setTimeout(resolve, 500));
    setLastPayload(payload);
  };

  return (
    <div className="cinder-doc-page">
      <div className="cinder-doc-header">
        <h1 className="cinder-doc-title">Feedback &amp; Rating</h1>
        <p className="cinder-doc-lead">
          Complete user feedback collection system combining expressive vector sentiment reactions, star/numeric NPS ratings, topic tags, validated comments, file attachments, and multiple presentation containers.
        </p>

        <div className="cinder-doc-import">
          <code>
            import &#123; CDFeedback, CDRating, CDFeedbackReaction &#125; from &apos;@cinder-ui/core&apos;;
          </code>
        </div>
      </div>

      <section id="when-to-use" className="cinder-doc-section">
        <h2 className="cinder-section-heading">Built With Cinder Primitives</h2>
        <ul className="cinder-doc-list">
          <li>
            <strong>New Feedback Primitives</strong>: <code>CDRating</code> (star, heart, flame, bolt, half-star, and 0-10 numeric NPS) and <code>CDFeedbackReaction</code> (5-level vector sentiment faces and binary helpfulness).
          </li>
          <li>
            <strong>Composed Cinder Components</strong>: Powered internally by <code>CDCard</code>, <code>CDTag</code>, <code>CDSelect</code>, <code>CDTextArea</code>, <code>CDInput</code>, <code>CDFilePicker</code>, <code>CDSwitch</code>, <code>CDCheckbox</code>, <code>CDAlert</code>, <code>CDButton</code>, <code>CDModal</code>, <code>CDDrawer</code>, and <code>CDPopover</code>.
          </li>
          <li>
            <strong>Submission Lifecycle</strong>: Built-in field validation, async loading state, error alerts, and post-submission confirmation summary with resubmit support.
          </li>
        </ul>
      </section>

      <section id="examples" className="cinder-doc-section">
        <h2 className="cinder-section-heading">Live Demonstration</h2>

        <div className="cinder-demos-grid">
          <DemoCard
            title="Complete Feedback Submission Widget"
            description="Full interactive feedback flow combining vector mood expressions, half-star rating, checkable topic chips, auto-sizing comment box, email validation, screenshot attachment, and follow-up consent."
            code={FULL_FEEDBACK_CODE}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start" }}>
              <CDFeedback
                title="Share Your Experience"
                description="Tell us how Cinder UI is working in your project."
                badge="Interactive"
                reactionMode="sentiment"
                ratingVariant="star"
                allowHalfRating
                categorySelector="tags"
                showEmail
                showAttachment
                showFollowUpToggle
                showDiagnosticsToggle
                showCancel
                requireRating
                onSubmit={handleFeedbackSubmit}
              />

              {lastPayload && (
                <div
                  style={{
                    width: "100%",
                    maxWidth: "560px",
                    padding: "12px 14px",
                    borderRadius: "8px",
                    border: "1px solid var(--cinder-border)",
                    backgroundColor: "var(--cinder-bg)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <Badge variant="success" dot>Last Submitted Payload</Badge>
                    <span style={{ fontSize: "11px", color: "var(--cinder-muted)" }}>
                      {lastPayload.submittedAt}
                    </span>
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      fontSize: "12px",
                      fontFamily: "var(--cinder-font-mono)",
                      color: "var(--cinder-text)",
                      overflowX: "auto",
                    }}
                  >
                    {JSON.stringify(
                      {
                        reaction: lastPayload.reaction,
                        rating: lastPayload.rating,
                        categories: lastPayload.categories,
                        comment: lastPayload.comment,
                        email: lastPayload.email,
                        allowFollowUp: lastPayload.allowFollowUp,
                        includeDiagnostics: lastPayload.includeDiagnostics,
                        attachmentCount: lastPayload.attachments.length,
                      },
                      null,
                      2,
                    )}
                  </pre>
                </div>
              )}
            </div>
          </DemoCard>

          <DemoCard
            title="CDRating: Stars, Icons &amp; 0-10 NPS Scale"
            description="Standalone keyboard-accessible rating control supporting half-steps, custom SVG icon variants, descriptive hover labels, and numeric NPS ranges."
            code={RATING_PRIMITIVE_CODE}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
                <span style={{ fontSize: "12px", fontWeight: 600 }}>Icon Style:</span>
                {(["star", "heart", "flame", "bolt"] as CDRatingVariant[]).map(
                  (v: CDRatingVariant): ReactElement => (
                    <Button
                      key={v}
                      size="sm"
                      variant={activeRatingVariant === v ? "primary" : "secondary"}
                      onClick={(): void => setActiveRatingVariant(v)}
                    >
                      {v.charAt(0).toUpperCase() + v.slice(1)}
                    </Button>
                  ),
                )}
              </div>

              <CDRating
                label="Interactive Icon Rating (Half-Step Enabled)"
                variant={activeRatingVariant}
                value={starScore}
                onChange={setStarScore}
                allowHalf
                showValue
                size="lg"
                labels={["Poor", "Fair", "Good", "Great", "Excellent"]}
              />

              <CDRating
                label="Net Promoter Score (0 to 10)"
                variant="numeric"
                count={11}
                minNumber={0}
                value={npsScore}
                onChange={setNpsScore}
                showValue
                helperText="How likely are you to recommend Cinder UI to a colleague?"
              />
            </div>
          </DemoCard>

          <DemoCard
            title="CDFeedbackReaction: Vector Sentiment &amp; Binary Helpfulness"
            description="Expressive vector SVG mood selector in card or pill layouts alongside a compact helpfulness toggle."
            code={REACTION_PRIMITIVE_CODE}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <CDFeedbackReaction
                label="How satisfied are you with this release?"
                mode="sentiment"
                variant="card"
                value={sentimentValue}
                onChange={(val: string): void => setSentimentValue(val)}
              />

              <CDFeedbackReaction
                label="Was this guide helpful?"
                mode="binary"
                variant="pill"
                size="sm"
                value={binaryValue}
                onChange={(val: string): void => setBinaryValue(val)}
              />
            </div>
          </DemoCard>

          <DemoCard
            title="Presentation Modes: Inline, Modal, Drawer &amp; Popover"
            description="Embed feedback inline on a page or launch it inside Cinder's Modal, Drawer, or Popover containers."
            code={LAYOUT_MODES_CODE}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <CDFeedback
                  layoutMode="modal"
                  title="Send Product Feedback"
                  description="Captured via CDModal overlay."
                  trigger={<Button variant="primary">Open Feedback Modal</Button>}
                  showEmail
                  showFollowUpToggle
                  onSubmit={handleFeedbackSubmit}
                />

                <CDFeedback
                  layoutMode="drawer"
                  title="Workspace Feedback"
                  description="Slide-over feedback sheet via CDDrawer."
                  trigger={<Button variant="secondary">Open Feedback Drawer</Button>}
                  categorySelector="select"
                  showAttachment
                  onSubmit={handleFeedbackSubmit}
                />

                <CDFeedback
                  layoutMode="popover"
                  title="Quick Rating"
                  description="Compact floating CDPopover widget."
                  trigger={<Button variant="outline">Quick Popover</Button>}
                  reactionMode="binary"
                  ratingVariant="none"
                  categorySelector="none"
                  commentMaxLength={200}
                  onSubmit={handleFeedbackSubmit}
                />
              </div>

              <CDFeedback
                layoutMode="inline"
                title="Inline Article Feedback"
                description="Compact inline layout ideal for documentation pages."
                reactionMode="binary"
                ratingVariant="star"
                categorySelector="none"
                commentPlaceholder="Optional note on how we can clarify this page..."
                onSubmit={handleFeedbackSubmit}
              />
            </div>
          </DemoCard>
        </div>
      </section>

      <section id="api" className="cinder-doc-section">
        <h2 className="cinder-section-heading">API Specification</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          <ApiTable title="CDFeedback Props" data={FEEDBACK_API_PROPS} />
          <ApiTable title="CDRating Props" data={RATING_API_PROPS} />
          <ApiTable title="CDFeedbackReaction Props" data={REACTION_API_PROPS} />
        </div>
      </section>
    </div>
  );
}
