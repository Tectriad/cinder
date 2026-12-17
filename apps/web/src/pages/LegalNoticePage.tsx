import type { ReactElement } from "react";
import { CDCard, CDCardContent, CDCardHeader, CDCardTitle } from "@tec-triad/cinder-ui";

export function LegalNoticePage(): ReactElement {
  return (
    <div className="cinder-doc-page">
      <div className="cinder-doc-header">
        <h1 className="cinder-doc-title">Legal, Privacy &amp; Trademark Notice</h1>
        <p className="cinder-doc-lead">
          Open-source licensing terms, zero-cookie privacy disclosures, and third-party brand mark
          guidelines for Cinder UI and IconForge.
        </p>
      </div>

      <div style={{ display: "grid", gap: "16px" }}>
        <CDCard variant="surface">
          <CDCardHeader>
            <CDCardTitle>MIT Open-Source License</CDCardTitle>
          </CDCardHeader>
          <CDCardContent>
            <p style={{ margin: 0, color: "var(--cinder-muted)", lineHeight: 1.7 }}>
              Cinder UI (<code>@tec-triad/cinder-ui</code>) and IconForge packages
              (<code>@tec-triad/iconforge-core</code>, <code>@tec-triad/iconforge-react</code>,{" "}
              <code>@tec-triad/iconforge-svg</code>) are licensed under the MIT License (Copyright &copy; 2026
              TecTriad). The software and documentation are provided &ldquo;as is&rdquo;, without
              warranty of any kind.
            </p>
          </CDCardContent>
        </CDCard>

        <CDCard variant="surface">
          <CDCardHeader>
            <CDCardTitle>Privacy, Cookies &amp; Browser Storage</CDCardTitle>
          </CDCardHeader>
          <CDCardContent>
            <p style={{ margin: 0, color: "var(--cinder-muted)", lineHeight: 1.7 }}>
              This documentation showcase does not set tracking cookies, run analytics trackers, or
              require user accounts. Dark and light mode theme selection is stored exclusively in
              local browser storage (<code>localStorage</code>). Typography stylesheets (Plus Jakarta Sans
              and JetBrains Mono) are requested from Google Fonts (<code>fonts.googleapis.com</code> and{" "}
              <code>fonts.gstatic.com</code>), and static assets are served via GitHub Pages.
            </p>
          </CDCardContent>
        </CDCard>

        <CDCard variant="surface">
          <CDCardHeader>
            <CDCardTitle>Trademarks &amp; Third-Party Brand Icons</CDCardTitle>
          </CDCardHeader>
          <CDCardContent>
            <p style={{ margin: 0, color: "var(--cinder-muted)", lineHeight: 1.7 }}>
              The names &ldquo;TecTriad&rdquo;, &ldquo;Cinder UI&rdquo;, and &ldquo;IconForge&rdquo;
              are identifiers of TecTriad. Vector symbols depicting external cloud providers,
              languages, tools, and platforms remain trademarks of their respective owners.
              Inclusion in IconForge does not imply sponsorship, affiliation, or endorsement.
            </p>
          </CDCardContent>
        </CDCard>
      </div>
    </div>
  );
}
