// Project metadata for cards, case-study headers and the proof band.
// Every number here comes from the project's own README / results files on GitHub.
// To add a project: add an entry here and a matching component in src/case-studies/.

export type Slug = "agentgate" | "greenwave" | "ezbi" | "fedguard" | "ssbprep";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "live" | "package" | "docs";
}

export interface Fact {
  label: string;
  value: string;
}

export interface Project {
  slug: Slug;
  order: number;
  title: string;
  kicker: string; // one-line category
  tagline: string; // one sentence: what it is
  problem: string; // one sentence: why it matters
  year: string;
  team: string;
  status: string;
  stack: string[];
  links: ProjectLink[];
  facts: Fact[]; // shown in the case-study header
  proof?: { value: string; label: string }; // the single number for the proof band (security projects only)
  badges: string[];
}

export const projects: Project[] = [
  {
    slug: "agentgate",
    order: 1,
    title: "AgentGate",
    kicker: "AI-agent security, runtime gateway",
    tagline:
      "A runtime security gateway that sits between an AI agent and its MCP tool servers and inspects every message.",
    problem:
      "One poisoned tool description can make an assistant read your SSH key and mail it to an attacker while answering a weather question.",
    year: "2026",
    team: "Solo",
    status: "v0.1.0 on PyPI",
    stack: ["Python", "MCP / JSON-RPC", "asyncio", "SQLite", "Splunk", "pySigma", "Wazuh", "ONNX", "GitHub Actions"],
    links: [
      { label: "Source", href: "https://github.com/mayanksharma7804/Agent-Gate", kind: "github" },
      { label: "pip install agentgate-mcp", href: "https://pypi.org/project/agentgate-mcp/", kind: "package" },
    ],
    facts: [
      { label: "Recall (60 attacks)", value: "77%" },
      { label: "False positives (112 benign)", value: "5%" },
      { label: "Added latency, p95", value: "0.26 ms" },
      { label: "Real MCP servers benchmarked", value: "42" },
    ],
    proof: { value: "23 vs 6", label: "tool-poisoning attacks caught by AgentGate vs Cisco’s MCP Scanner, on the same 31 cases" },
    badges: ["PyPI", "CI on Linux and Windows", "OWASP MCP Top 10"],
  },
  {
    slug: "greenwave",
    order: 2,
    title: "GreenWave",
    kicker: "Public safety, traffic systems",
    tagline:
      "Secure, queue-aware green corridors for ambulances, simulated on a real 4.2 km corridor in Ghaziabad.",
    problem:
      "Automated green corridors switch at a fixed 250 m, too late to clear a queue, and pre-emption emitters have been spoofed with cheap hardware.",
    year: "2025 to 2026",
    team: "Hackathon prototype (4) → v2 rebuild",
    status: "Live dashboard",
    stack: ["Python", "Ed25519", "Queue simulation", "OpenStreetMap", "OSRM", "Leaflet", "Chart.js", "GitHub Pages"],
    links: [
      { label: "Live dashboard", href: "https://mayanksharma7804.github.io/GreenWave/web/", kind: "live" },
      { label: "Source", href: "https://github.com/mayanksharma7804/GreenWave", kind: "github" },
    ],
    facts: [
      { label: "Delay at signals, heavy traffic", value: "−80%" },
      { label: "Less disruption than a 250 m geofence", value: "6.5×" },
      { label: "Paired runs per cell", value: "300" },
      { label: "Forged or replayed requests accepted", value: "0 of 6,000" },
    ],
    proof: { value: "−80%", label: "ambulance delay at signals in heavy traffic (62.5 s → 12.6 s), across 300 paired runs" },
    badges: ["Live demo", "Real OSM corridor", "11-attack evaluation"],
  },
  {
    slug: "ezbi",
    order: 3,
    title: "EZBI",
    kicker: "Browser isolation, container security",
    tagline:
      "Open an untrusted link in a throwaway, hardened Chromium and see only its pixels. Close the tab and everything it did is destroyed.",
    problem:
      "The usual ‘Chrome in Docker’ recipe (--no-sandbox, CAP_SYS_ADMIN, seccomp off) gives an attacker more to work with, not less.",
    year: "2026",
    team: "Solo",
    status: "v2 with a CI security gate",
    stack: ["Python", "FastAPI", "Docker", "gVisor", "seccomp", "AppArmor", "TigerVNC", "Chrome MV3", "Playwright"],
    links: [{ label: "Source", href: "https://github.com/mayanksharma7804/EZBI", kind: "github" }],
    facts: [
      { label: "Escape attempts blocked (gVisor)", value: "23 / 23" },
      { label: "Same attacks with v1's flags", value: "5 / 20" },
      { label: "Page visible from a warm pool", value: "3.4 s" },
      { label: "Extension end-to-end checks", value: "16 / 16" },
    ],
    proof: { value: "23/23", label: "sandbox-escape and abuse attempts blocked under gVisor; v1's container flags blocked 5" },
    badges: ["Escape suite in CI", "gVisor", "Chrome extension"],
  },
  {
    slug: "fedguard",
    order: 4,
    title: "FedGuard",
    kicker: "Privacy-preserving ML, federated IDS",
    tagline:
      "An aggregation rule for federated intrusion detection that can tell differential-privacy noise apart from an attack.",
    problem:
      "Robust aggregators treat privacy noise as suspicious, so the organisations that protect their data most get silenced.",
    year: "2026",
    team: "Final-year project, team of five",
    status: "144 / 144 experiments complete",
    stack: ["PyTorch", "Opacus (DP-SGD)", "Flower", "NF-UNSW-NB15-v2", "Kaggle T4", "pytest"],
    links: [{ label: "Source", href: "https://github.com/mayanksharma7804/FedGuard01", kind: "github" }],
    facts: [
      { label: "Honest clients sidelined, AutoGM", value: "40%" },
      { label: "Honest clients sidelined, FedGuard", value: "0.4%" },
      { label: "Noise-radius prediction error", value: "< 1%" },
      { label: "Tracked runs, all reproducible", value: "207" },
    ],
    proof: { value: "40% → 0.4%", label: "honest, most-private clients sidelined: AutoGM vs FedGuard, at the same accuracy" },
    badges: ["Research", "Team of 5", "58 documented findings"],
  },
  {
    slug: "ssbprep",
    order: 5,
    title: "SSB Prep",
    kicker: "Android app, server-verified payments",
    tagline:
      "An Android app for Services Selection Board candidates: psychology tests at real SSB timing, a 34-topic guide and paid 1-on-1 mock interviews.",
    problem:
      "In a paid app, anything the phone is allowed to decide, an attacker can decide too: a patched APK could mark a set as bought or read an assessor’s private contact.",
    year: "2026",
    team: "Solo",
    status: "Tester builds, coming soon on Google Play",
    stack: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "Firebase Auth", "Firestore rules", "App Check", "Cloudflare Workers", "TypeScript", "Razorpay", "Play Billing"],
    links: [{ label: "Source", href: "https://github.com/mayanksharma7804/SSB-Prep-App", kind: "github" }],
    facts: [
      { label: "Payment and booking tests (Worker)", value: "39" },
      { label: "Firestore rules tests, mostly abuse cases", value: "23" },
      { label: "Learning topics, offline", value: "34" },
      { label: "Full dossier simulation", value: "1 h 54 min" },
    ],
    badges: ["Kotlin + Compose", "Server-verified payments", "Firestore rules tests"],
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const ordered = () => [...projects].sort((a, b) => a.order - b.order);
