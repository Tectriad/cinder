import { lazy, Suspense, type ReactElement } from "react";
import { Navbar } from "../components/Navbar";
import { LandingHero } from "./landing/LandingHero";

const LandingLivePreview = lazy(() =>
  import("./landing/LandingLivePreview").then((m) => ({ default: m.LandingLivePreview })),
);
const LandingComponentMatrix = lazy(() =>
  import("./landing/LandingComponentMatrix").then((m) => ({ default: m.LandingComponentMatrix })),
);
const LandingIconForgeSection = lazy(() =>
  import("./landing/LandingIconForgeSection").then((m) => ({ default: m.LandingIconForgeSection })),
);
const LandingTokensSection = lazy(() =>
  import("./landing/LandingTokensSection").then((m) => ({ default: m.LandingTokensSection })),
);
const LandingMetricsSection = lazy(() =>
  import("./landing/LandingMetricsSection").then((m) => ({ default: m.LandingMetricsSection })),
);
const LandingCTASection = lazy(() =>
  import("./landing/LandingCTASection").then((m) => ({ default: m.LandingCTASection })),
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
          <LandingLivePreview />
          <LandingComponentMatrix />
          <LandingIconForgeSection />
          <LandingTokensSection />
          <LandingMetricsSection />
          <LandingCTASection />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default HomePage;
