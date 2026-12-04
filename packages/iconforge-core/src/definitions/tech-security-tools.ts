import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const SECURITY_TOOL_SPECS: readonly TechIconSpec[] = [
  {
    name: "hashicorp-vault",
    label: "HashiCorp Vault",
    category: "cybersecurity",
    tags: ["vault", "secrets", "kms", "encryption"],
    aliases: ["vault"],
    brandColor: "#eab308",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 5h15L12 20.5 4.5 5z" } },
      { tag: "path", attrs: { d: "M9.5 9.5h5M12 9.5v4" } },
    ],
  },
  {
    name: "one-password",
    label: "1Password",
    category: "cybersecurity",
    tags: ["1password", "secrets", "credentials", "security"],
    aliases: ["1password"],
    brandColor: "#0094f5",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 4.3 } },
      { tag: "path", attrs: { d: "M12 9v6" } },
    ],
  },
  {
    name: "infisical",
    label: "Infisical",
    category: "cybersecurity",
    tags: ["open-source", "secrets-manager", "e2ee"],
    aliases: ["infisical-secrets"],
    brandColor: "#16a34a",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "M12 8v8M9 10h6M9 14h6" } },
    ],
  },
  {
    name: "semgrep",
    label: "Semgrep",
    category: "cybersecurity",
    tags: ["sast", "code-scan", "rules", "devsecops"],
    aliases: ["semgrep-dev"],
    brandColor: "#00a67e",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 8.5, cy: 12, r: 4.3 } },
      { tag: "circle", attrs: { cx: 15.5, cy: 12, r: 4.3 } },
    ],
  },
  {
    name: "tailscale",
    label: "Tailscale",
    category: "cybersecurity",
    tags: ["mesh-vpn", "wireguard", "zero-trust"],
    aliases: ["tailnet"],
    brandColor: "#38bdf8",
    filledMode: "solid",
    outline: [
      { tag: "circle", attrs: { cx: 6.5, cy: 7, r: 1.6 } },
      { tag: "circle", attrs: { cx: 12, cy: 7, r: 1.6 } },
      { tag: "circle", attrs: { cx: 17.5, cy: 7, r: 1.6 } },
      { tag: "circle", attrs: { cx: 6.5, cy: 12, r: 1.6, fill: "currentColor", stroke: "none" } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 1.6, fill: "currentColor", stroke: "none" } },
      { tag: "circle", attrs: { cx: 17.5, cy: 12, r: 1.6, fill: "currentColor", stroke: "none" } },
      { tag: "circle", attrs: { cx: 12, cy: 17, r: 1.6, fill: "currentColor", stroke: "none" } },
    ],
  },
  {
    name: "lets-encrypt",
    label: "Let's Encrypt",
    category: "cybersecurity",
    tags: ["acme", "ssl", "tls", "certificates"],
    aliases: ["letsencrypt"],
    brandColor: "#2563eb",
    secondaryColor: "#f59e0b",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M7.5 11V7.8a4.5 4.5 0 0 1 9 0V11" } },
      { tag: "rect", attrs: { x: 5.5, y: 11, width: 13, height: 8.8, rx: 2 } },
      { tag: "path", attrs: { d: "M10.5 15.5h3M12 14v3" } },
    ],
  },
  {
    name: "certbot",
    label: "Certbot",
    category: "cybersecurity",
    tags: ["eff", "acme", "tls-automation", "ssl"],
    aliases: ["certbot-eff"],
    brandColor: "#eab308",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 13, r: 6.8 } },
      { tag: "path", attrs: { d: "M12 3.5v2.8M9.5 13l1.6 1.5 3.4-3.4" } },
    ],
  },
  {
    name: "step-ca",
    label: "Step CA",
    category: "cybersecurity",
    tags: ["smallstep", "pki", "mtls", "certificates"],
    aliases: ["smallstep"],
    brandColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 18.5H9V15h4.5v-3.5H18V7.5M4.5 5.5H9V9h4.5" } },
    ],
  },
];

export const TECH_SECURITY_TOOL_ICONS: IconDefinition[] = createTechIcons(SECURITY_TOOL_SPECS);
