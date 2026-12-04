import type { IconDefinition } from "../types";

export const SECURITY_INFRA_ICONS: IconDefinition[] = [
  {
    name: "secret-rotation",
    label: "Secret Rotation",
    category: "cybersecurity",
    tags: ["secrets", "kms", "rotation", "keys", "vault", "security"],
    aliases: ["key-rotation", "rotate-secret"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 3v5h5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M16 16h5v5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 9, y: 11.5, width: 6, height: 4.5, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M10.5 11.5V10a1.5 1.5 0 0 1 3 0v1.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16M16 16h5v5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10.5 11.5V10a1.5 1.5 0 0 1 3 0v1.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 9, y: 11.5, width: 6, height: 4.5, rx: 1, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 9, y: 11.5, width: 6, height: 4.5, rx: 1, fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16M16 16h5v5M10.5 11.5V10a1.5 1.5 0 0 1 3 0v1.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 9, y: 11.5, width: 6, height: 4.5, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16M16 16h5v5", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10.5 11.5V10a1.5 1.5 0 0 1 3 0v1.5", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 9, y: 11.5, width: 6, height: 4.5, rx: 1, fill: "#f59e0b", opacity: 0.2, stroke: "#f59e0b", strokeWidth: 2 } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16M16 16h5v5M10.5 11.5V10a1.5 1.5 0 0 1 3 0v1.5", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 9, y: 11.5, width: 6, height: 4.5, rx: 1, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16M16 16h5v5M10.5 11.5V10a1.5 1.5 0 0 1 3 0v1.5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 9, y: 11.5, width: 6, height: 4.5, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
      ],
    },
  },
  {
    name: "certificate-renewal",
    label: "Certificate Renewal",
    category: "cybersecurity",
    tags: ["ssl", "tls", "x509", "certificate", "renew", "https"],
    aliases: ["ssl-renewal", "cert-renew"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M12 18H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 8h8M7 12h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M21 14v3h-3M14.5 16.5a3.5 3.5 0 0 1 6.1-1.6M15 20v-3h3M21.5 17.5a3.5 3.5 0 0 1-6.1 1.6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M5 4h14a2 2 0 0 1 2 2v4.5a5.5 5.5 0 0 0-8.5 7.5H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2 3a1 1 0 0 0 0 2h8a1 1 0 1 0 0-2H7zm0 4a1 1 0 0 0 0 2h4a1 1 0 1 0 0-2H7z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M21 14v3h-3M14.5 16.5a3.5 3.5 0 0 1 6.1-1.6M15 20v-3h3M21.5 17.5a3.5 3.5 0 0 1-6.1 1.6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 14, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M12 18H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M7 8h8M7 12h4M21 14v3h-3M14.5 16.5a3.5 3.5 0 0 1 6.1-1.6M15 20v-3h3M21.5 17.5a3.5 3.5 0 0 1-6.1 1.6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M12 18H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 8h8M7 12h4", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M21 14v3h-3M14.5 16.5a3.5 3.5 0 0 1 6.1-1.6M15 20v-3h3M21.5 17.5a3.5 3.5 0 0 1-6.1 1.6", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M5 4h14a2 2 0 0 1 2 2v4.5a5.5 5.5 0 0 0-8.5 7.5H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2 3a1 1 0 0 0 0 2h8a1 1 0 1 0 0-2H7zm0 4a1 1 0 0 0 0 2h4a1 1 0 1 0 0-2H7z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M21 14v3h-3M14.5 16.5a3.5 3.5 0 0 1 6.1-1.6M15 20v-3h3M21.5 17.5a3.5 3.5 0 0 1-6.1 1.6", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M12 18H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v3M7 8h8M7 12h4M21 14v3h-3M14.5 16.5a3.5 3.5 0 0 1 6.1-1.6M15 20v-3h3M21.5 17.5a3.5 3.5 0 0 1-6.1 1.6", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "passkey",
    label: "Passkey",
    category: "cybersecurity",
    tags: ["webauthn", "fido2", "passwordless", "biometric", "auth", "login"],
    aliases: ["webauthn", "passwordless"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 9, cy: 7, r: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 20v-2a4 4 0 0 1 4-4h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 11.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M17.5 14v6M17.5 18.5H20M17.5 16.5H19.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "circle", attrs: { cx: 9, cy: 7, r: 3.75, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 19a4 4 0 0 1 4-4h4a1 1 0 0 1 1 1v4H4a1 1 0 0 1-1-1z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M17.5 8.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M17.5 14v6M17.5 18.5H20M17.5 16.5H19.5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 9, cy: 7, r: 3.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 17.5, cy: 11.5, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 9, cy: 7, r: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 20v-2a4 4 0 0 1 4-4h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 11.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M17.5 14v6M17.5 18.5H20M17.5 16.5H19.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "circle", attrs: { cx: 9, cy: 7, r: 3.5, fill: "none", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 20v-2a4 4 0 0 1 4-4h4", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 11.5, r: 2.5, fill: "none", stroke: "#f59e0b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M17.5 14v6M17.5 18.5H20M17.5 16.5H19.5", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "circle", attrs: { cx: 9, cy: 7, r: 3.75, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M3 19a4 4 0 0 1 4-4h4a1 1 0 0 1 1 1v4H4a1 1 0 0 1-1-1z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M17.5 8.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M17.5 14v6M17.5 18.5H20M17.5 16.5H19.5", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 9, cy: 7, r: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M3 20v-2a4 4 0 0 1 4-4h4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 11.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M17.5 14v6M17.5 18.5H20M17.5 16.5H19.5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "ip-allowlist",
    label: "IP Allowlist",
    category: "cybersecurity",
    tags: ["whitelist", "cidr", "firewall", "ip", "access-control", "security"],
    aliases: ["ip-whitelist", "cidr-allow"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M8.5 9.5h7M8.5 13h3M13 15l1.5 1.5 3-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM8.5 8.5a1 1 0 1 0 0 2h7a1 1 0 1 0 0-2h-7zm0 3.5a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3zm9.21 1.79a.85.85 0 0 0-1.21 0L14.5 15.8l-.8-.8a.85.85 0 1 0-1.2 1.2l1.4 1.4a.85.85 0 0 0 1.2 0l2.6-2.6a.85.85 0 0 0 0-1.2z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM8.5 9.5h7M8.5 13h3M13 15l1.5 1.5 3-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M8.5 9.5h7M8.5 13h3", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "m13 15 1.5 1.5 3-3", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM8.5 8.5a1 1 0 1 0 0 2h7a1 1 0 1 0 0-2h-7zm0 3.5a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3zm9.21 1.79a.85.85 0 0 0-1.21 0L14.5 15.8l-.8-.8a.85.85 0 1 0-1.2 1.2l1.4 1.4a.85.85 0 0 0 1.2 0l2.6-2.6a.85.85 0 0 0 0-1.2z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6.5a1.5 1.5 0 0 1 1.5-1.5c2 0 4.3-1.1 5.9-2.5a1 1 0 0 1 1.2 0C14.2 3.9 16.5 5 18.5 5A1.5 1.5 0 0 1 20 6.5zM8.5 9.5h7M8.5 13h3M13 15l1.5 1.5 3-3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "vulnerability-scan",
    label: "Vulnerability Scan",
    category: "cybersecurity",
    tags: ["cve", "pentest", "security-scan", "threat", "scanner", "alert"],
    aliases: ["cve-scan", "threat-scan"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 7.5 16 9.2v2.8c0 2.5-1.7 4.2-4 5.2-2.3-1-4-2.7-4-5.2V9.2z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 10.5v2M12 14.5h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 7.5 16 9.2v2.8c0 2.5-1.7 4.2-4 5.2-2.3-1-4-2.7-4-5.2V9.2zM12 10a.75.75 0 0 1 .75.75v1.75a.75.75 0 1 1-1.5 0V10.75A.75.75 0 0 1 12 10zm0 3.75a.85.85 0 1 0 0 1.7.85.85 0 0 0 0-1.7z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M12 7.5 16 9.2v2.8c0 2.5-1.7 4.2-4 5.2-2.3-1-4-2.7-4-5.2V9.2z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M12 7.5 16 9.2v2.8c0 2.5-1.7 4.2-4 5.2-2.3-1-4-2.7-4-5.2V9.2zM12 10.5v2M12 14.5h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 7.5 16 9.2v2.8c0 2.5-1.7 4.2-4 5.2-2.3-1-4-2.7-4-5.2V9.2z", fill: "#ef4444", opacity: 0.15, stroke: "#ef4444", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 10.5v2M12 14.5h.01", fill: "none", stroke: "#ef4444", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 7.5 16 9.2v2.8c0 2.5-1.7 4.2-4 5.2-2.3-1-4-2.7-4-5.2V9.2zM12 10a.75.75 0 0 1 .75.75v1.75a.75.75 0 1 1-1.5 0V10.75A.75.75 0 0 1 12 10zm0 3.75a.85.85 0 1 0 0 1.7.85.85 0 0 0 0-1.7z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M3 7V5.5A2.5 2.5 0 0 1 5.5 3H7M17 3h1.5A2.5 2.5 0 0 1 21 5.5V7M21 17v1.5a2.5 2.5 0 0 1-2.5 2.5H17M7 21H5.5A2.5 2.5 0 0 1 3 18.5V17M12 7.5 16 9.2v2.8c0 2.5-1.7 4.2-4 5.2-2.3-1-4-2.7-4-5.2V9.2zM12 10.5v2M12 14.5h.01", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
