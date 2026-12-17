import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import { Button, Badge } from "@tec-triad/cinder-ui";
import { ArrowRight, GitBranch } from "@tec-triad/iconforge-react";

export function LandingCTASection(): ReactElement {
  return (
    <section className="section cta-section" aria-labelledby="cta-heading">
      <div className="app-container">
        <div className="cta-panel">
          <div className="cta-content">
            <Badge variant="accent" size="md" dot>
              Open-Source &bull; MIT Licensed
            </Badge>

            <h2 id="cta-heading" className="cta-title">
              Ready to build something better?
            </h2>

            <p className="cta-desc">
              Start building with Cinder and create interfaces that developers
              and users love.
            </p>

            <div className="cta-actions">
              <Button
                as={Link}
                to="/components/getting-started"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight size={16} aria-hidden="true" />}
              >
                Get Started
              </Button>
              <Button
                as={Link}
                to="/components/overview"
                variant="glass"
                size="lg"
              >
                Explore Components
              </Button>
              <Button
                as="a"
                href="https://github.com/Tectriad/cinder"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                leftIcon={<GitBranch size={16} aria-hidden="true" />}
              >
                Star on GitHub
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
