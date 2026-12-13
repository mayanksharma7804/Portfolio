// Everything personal lives here. Edit this file to update the site.

export const person = {
  name: "Mayank Sharma",
  short: "Mayank",
  role: "Security engineer in the making",
  headline: "I build defences, then I try to break them.",
  location: "Delhi NCR, India",
  status: "Open to 2027 full-time roles",
  roles: ["Security Engineer", "Detection / SOC Engineer", "Cloud Security", "Backend (Python)"],
  email: "mayankews.chanakya1@gmail.com",
  github: "https://github.com/mayanksharma7804",
  githubHandle: "mayanksharma7804",
  linkedin: "https://linkedin.com/in/mayank-sharma-b0696131a",
  education: {
    degree: "B.Tech, Computer Science",
    school: "Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad",
    when: "Final year, graduating 2027",
  },
  intro:
    "Final-year Computer Science student at AKGEC. I work where security meets software: AI-agent security, browser isolation, detection engineering and privacy-preserving machine learning. Every project ships with an attack suite and the numbers that didn’t go my way.",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "Log", href: "#log" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export interface Principle {
  title: string;
  body: string;
  proof: string;
  proofHref: string;
}

export const principles: Principle[] = [
  {
    title: "Threat model before code",
    body: "Write down who attacks, what they want and what they can already do. Every control then has to point at a threat, and every threat at a test.",
    proof: "EZBI’s design doc maps each control to the escape-suite probe that checks it.",
    proofHref: "work/ezbi/#threat-model",
  },
  {
    title: "Freeze, then measure",
    body: "Tune on one split, freeze the rules in a commit, and only then read the test split. Otherwise the benchmark measures how well I fit my own examples.",
    proof: "AgentGate’s rules were frozen at commit ba3c71f before the test cases were read.",
    proofHref: "work/agentgate/#results",
  },
  {
    title: "Publish the numbers that hurt",
    body: "Recruiters and reviewers can smell a cherry-picked demo. The honest limitation is usually the most interesting part of the work.",
    proof: "AgentGate catches 0% of subtle, keyword-free tool poisoning without its LLM judge. It’s in the README.",
    proofHref: "work/agentgate/#limits",
  },
  {
    title: "Ship it like a product",
    body: "A project is done when a stranger can install it, run it and check my claims: packaging, CI, docs, one-command setup.",
    proof: "AgentGate is on PyPI; EZBI’s CI rebuilds everything and re-runs 30 attacks on every push.",
    proofHref: "work/ezbi/#ci",
  },
];

export interface LogEntry {
  project: string;
  slug: string;
  title: string;
  caught: string;
  fix: string;
}

/** "Mistakes I caught in my own work" — real entries from the projects' findings logs. */
export const log: LogEntry[] = [
  {
    project: "FedGuard",
    slug: "fedguard",
    title: "Our federated engine wasn’t doing federated averaging.",
    caught: "A parity check against the Flower framework disagreed: clients were being trained one after another, not averaged.",
    fix: "Rewrote the round loop. Our engine and Flower now agree to 1e-16 over five rounds.",
  },
  {
    project: "FedGuard",
    slug: "fedguard",
    title: "The privacy-noise formula was 5 to 20% off for small clients.",
    caught: "Experiment E0 trained each client twice, with and without noise, and measured the difference against the prediction.",
    fix: "Opacus samples batches at rate 1/⌈n/B⌉, not B/n. Fixed and regression-tested before any baseline ran.",
  },
  {
    project: "FedGuard",
    slug: "fedguard",
    title: "A 20-round budget was stopping private runs during warm-up.",
    caught: "40 rounds beat 20 in 31 of 32 paired configurations (+0.063 macro-F1).",
    fix: "129 runs superseded and re-run. The old numbers stay in the log, struck through.",
  },
  {
    project: "AgentGate",
    slug: "agentgate",
    title: "My detection rules fit the attacks I had already seen.",
    caught: "After a second freeze, recall on 20 unseen attack families was 50%, against 77% on the families I’d tuned on.",
    fix: "Reported it as the headline caveat, added a held-out red-team kit and an LLM-judge layer (subtle poisoning 57% → 93%).",
  },
  {
    project: "EZBI",
    slug: "ezbi",
    title: "v1 of my isolation tool turned its own isolation off.",
    caught: "Writing an escape suite: with v1's flags (CAP_SYS_ADMIN, seccomp=unconfined, --no-sandbox) only 5 of 20 attacks were blocked.",
    fix: "Rebuilt around a threat model. v2 on gVisor blocks 23 of 23.",
  },
  {
    project: "EZBI",
    slug: "ezbi",
    title: "A readiness probe that matched itself.",
    caught: "Tracing one session frame by frame: the pool handed out sandboxes before Chromium was up, because grep matched its own command line.",
    fix: "Two characters: grep '[-]-type=renderer'. The pool now hands out a sandbox only once its browser is really up.",
  },
];

export interface TimelineItem {
  when: string;
  title: string;
  org: string;
  body?: string;
  kind: "education" | "work" | "project" | "volunteer";
}

export const timeline: TimelineItem[] = [
  {
    when: "2026 to 2027",
    title: "Final-year project: FedGuard",
    org: "AKGEC, team of five",
    body: "Privacy-preserving, attack-resistant federated intrusion detection. 207 tracked runs, 58 documented findings.",
    kind: "project",
  },
  {
    when: "Jun 2025",
    title: "Cybersecurity Intern",
    org: "NullClass",
    body: "Training internship in network security and vulnerability scanning.",
    kind: "work",
  },
  {
    when: "Dec 2024 to now",
    title: "Youth Officer",
    org: "Pawzz Foundation",
    body: "Help run fundraising, conducted 2 workshops, and handle the team’s tech: forms, tools and troubleshooting.",
    kind: "volunteer",
  },
  {
    when: "Aug 2023 to May 2027",
    title: "B.Tech, Computer Science",
    org: "Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad",
    body: "CGPA 7.8 / 10",
    kind: "education",
  },
];

export interface Credential {
  title: string;
  org: string;
  when: string;
  note?: string;
}

export const credentials: Credential[] = [
  { title: "Cyber Security and Applied Ethical Hacking", org: "Infosys Springboard", when: "Apr 2025" },
  { title: "Ethical Hacking and Penetration Testing (Kali Linux)", org: "Infosys Springboard", when: "Apr 2025" },
  { title: "Introduction to Cyber Security", org: "Infosys Springboard", when: "Apr 2025" },
  { title: "Introduction to Cybersecurity", org: "Cisco Networking Academy", when: "Apr 2025" },
  {
    title: "Governance Analyst job simulation",
    org: "Goldman Sachs (Forage)",
    when: "Feb 2025",
    note: "Cracked a password dump with Hashcat to show an outdated hashing algorithm; wrote a governance memo on stronger hashing and password policy.",
  },
  {
    title: "Associate Cloud Computing Engineer job simulation",
    org: "Verizon (Forage)",
    when: "Feb 2025",
    note: "Tested a VPN product against cloud-native traits (redundancy, resiliency, least privilege) with Python.",
  },
  {
    title: "Software Engineering job simulation",
    org: "Electronic Arts (Forage)",
    when: "Mar 2025",
    note: "Feature proposal, C++ class design and a data-structure fix in a game codebase.",
  },
  { title: "The Complete 2024 Web Development Bootcamp", org: "Udemy", when: "Nov 2024" },
];

export const achievements = [
  {
    title: "Recommended twice by the Services Selection Board",
    body: "1 AFSB Dehradun (Indian Air Force, Flying Branch) and 12 SSB Bangalore (Indian Navy, Pilot): five-day assessments of reasoning, psychology, group tasks and leadership with low recommendation rates.",
  },
];

export interface SkillGroup {
  group: string;
  items: { name: string; usedIn?: string[] }[];
}

export const skills: SkillGroup[] = [
  {
    group: "Security",
    items: [
      { name: "Threat modelling (OWASP MCP Top 10, MITRE ATLAS)", usedIn: ["agentgate"] },
      { name: "Container isolation (gVisor, seccomp, AppArmor)", usedIn: ["ezbi"] },
      { name: "Detection engineering (Splunk SPL, Sigma, Wazuh)", usedIn: ["agentgate"] },
      { name: "SSRF & egress control, DNS-rebinding defence", usedIn: ["ezbi"] },
      { name: "Signed protocols (Ed25519, replay & freshness checks)", usedIn: ["greenwave"] },
      { name: "Differential privacy, Byzantine-robust aggregation", usedIn: ["fedguard"] },
      { name: "Kali Linux, Nmap, Wireshark, Burp Suite, Hashcat" },
    ],
  },
  {
    group: "Engineering",
    items: [
      { name: "Python (asyncio, FastAPI, pytest, typing)", usedIn: ["agentgate", "ezbi", "greenwave", "fedguard"] },
      { name: "TypeScript / JavaScript (Chrome MV3, Leaflet)", usedIn: ["ezbi", "greenwave"] },
      { name: "Docker, Linux, Bash", usedIn: ["ezbi", "agentgate"] },
      { name: "CI/CD with GitHub Actions, PyPI trusted publishing", usedIn: ["agentgate", "ezbi"] },
      { name: "SQLite, JSON-RPC, WebSockets, VNC/RFB", usedIn: ["agentgate", "ezbi"] },
      { name: "Kotlin, Jetpack Compose, Firebase (Android)", usedIn: ["ssbprep"] },
      { name: "Cloudflare Workers, payment verification (Razorpay, Play Billing)", usedIn: ["ssbprep"] },
      { name: "C, C++" },
    ],
  },
  {
    group: "ML & data",
    items: [
      { name: "PyTorch, Opacus, Flower", usedIn: ["fedguard"] },
      { name: "ONNX classifiers, LLM-as-judge evaluation", usedIn: ["agentgate"] },
      { name: "Simulation & paired benchmarking (confidence intervals)", usedIn: ["greenwave"] },
      { name: "OpenStreetMap / OSRM data pipelines", usedIn: ["greenwave"] },
    ],
  },
];
