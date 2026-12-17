import { lazy, Suspense, type ReactElement } from "react";
import { Navbar } from "../components/Navbar";
import { LandingHero } from "./landing/LandingHero";

const LandingShowcaseSection = lazy(() =>
  import("./landing/LandingShowcaseSection").then((m) => ({
    default: m.LandingShowcaseSection,
  })),
);
const LandingWhySection = lazy(() =>
  import("./landing/LandingWhySection").then((m) => ({
    default: m.LandingWhySection,
  })),
);
const LandingComponentMatrix = lazy(() =>
  import("./landing/LandingComponentMatrix").then((m) => ({
    default: m.LandingComponentMatrix,
  })),
);
const LandingPlaygroundSection = lazy(() =>
  import("./landing/LandingPlaygroundSection").then((m) => ({
    default: m.LandingPlaygroundSection,
  })),
);
const LandingDXSection = lazy(() =>
  import("./landing/LandingDXSection").then((m) => ({
    default: m.LandingDXSection,
  })),
);
const LandingTokensSection = lazy(() =>
  import("./landing/LandingTokensSection").then((m) => ({
    default: m.LandingTokensSection,
  })),
);
const LandingAISection = lazy(() =>
  import("./landing/LandingAISection").then((m) => ({
    default: m.LandingAISection,
  })),
);
const LandingIconForgeSection = lazy(() =>
  import("./landing/LandingIconForgeSection").then((m) => ({
    default: m.LandingIconForgeSection,
  })),
);
const LandingEcosystemSection = lazy(() =>
  import("./landing/LandingEcosystemSection").then((m) => ({
    default: m.LandingEcosystemSection,
  })),
);
const LandingCommunitySection = lazy(() =>
  import("./landing/LandingCommunitySection").then((m) => ({
    default: m.LandingCommunitySection,
  })),
);
const LandingCTASection = lazy(() =>
  import("./landing/LandingCTASection").then((m) => ({
    default: m.LandingCTASection,
  })),
);
const Footer = lazy(() =>
  import("../components/Footer").then((m) => ({ default: m.Footer })),
);

export function HomePage(): ReactElement {
  return (
    <div className="cinder-app">
      <Navbar />
      <main id="main-content">
        <LandingHero />
        <Suspense fallback={null}>
          <LandingShowcaseSection />
          <LandingWhySection />
          <LandingComponentMatrix />
          <LandingPlaygroundSection />
          <LandingDXSection />
          <LandingTokensSection />
          <LandingAISection />
          <LandingIconForgeSection />
          <LandingEcosystemSection />
          <LandingCommunitySection />
          <LandingCTASection />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
