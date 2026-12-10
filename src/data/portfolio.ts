import type { ToolKey } from "@/components/ToolLogo";
// Shared data across pages — no JSX here (icon data stays in page files)
import type { ArtTheme } from "@/components/ProjectArt";

export type HiringRole = "rpa" | "ai" | "sap";

export const ROLE_OPTIONS: { id: HiringRole; label: string }[] = [
  { id: "rpa", label: "RPA Developer" },
  { id: "ai", label: "AI Automation" },
  { id: "sap", label: "SAP · ERP" },
];

export type ProjectLink = { kind: "github" | "demo" | "case" | "doc"; href?: string; gatedSlug?: string; label: string };

/* Core competencies — shared by /about-me and /resume */
export const CORE_COMPETENCIES: { group: string; items: string }[] = [
  {
    group: "Stakeholder Communication & User Immersion",
    items: "Sit with business users to observe how the work actually happens, translate pain points into technical requirements, and act as the bridge between business and technical delivery — reporting back in the language each side understands.",
  },
  {
    group: "Development & Execution",
    items: "Build and ship production systems end to end — SAP S/4HANA automation, RPA bots, and self-built AI tooling — through UAT to rollout, not prototypes handed off half-finished.",
  },
  {
    group: "Project Prioritization & Planning",
    items: "Assess incoming requests, size effort against business impact, and handle multiple priorities in parallel — sequencing concurrent automation projects so the highest-value work ships first.",
  },
  {
    group: "Continuous Learning & Innovation",
    items: "Keep abreast of new developments across AI, automation, data engineering, and the wider big-data ecosystem; judge which of them are worth applying to enterprise and e-commerce processes; propose automation ideas sourced from problems seen in the business, and share what I learn with the team.",
  },
  {
    group: "Self-Driven / Independent",
    items: "Work without step-by-step direction — take the problem, analyze it, plan the approach, execute, surface blockers early, propose a solution, and deliver.",
  },
];

/* Project documents (public PDFs in /public/docs) — shown on /projects */
export const PROJECT_DOCS: { name: string; org: string; note: string; href?: string; gatedSlug?: string }[] = [
  {
    name: "Traffic Detection — YOLOv5 + OCR + GPS",
    org: "PTT Digital",
    note: "Computer vision pipeline — detection, OCR, GPS matching",
    gatedSlug: "traffic-light-cv",
  },
  {
    name: "RPA Automation Projects",
    org: "PTT Digital",
    note: "Blue Prism — web data extraction, inventory API sync, SAP GUI entry",
    gatedSlug: "rpa-project-ptt",
  },
  {
    name: "RPA Coursework Project",
    org: "Bangkok University",
    note: "Purchase order data extraction with UiPath + OCR",
    href: "/docs/rpa-project-bu.pdf",
  },
  {
    name: "Elephant Detection & Alert System",
    org: "Ultimate Technology",
    note: "YOLOv5s vs SSD vs Faster R-CNN on 5G Smart Pole",
    gatedSlug: "intern-elephant-detection",
  },
  {
    name: "Smart Pill Dispenser",
    org: "Senior project · Bangkok University",
    note: "IoT dispenser — PostgreSQL, C# REST API, LVGL, PlatformIO",
    href: "/docs/senior-project-smart-pill-dispenser.pdf",
  },
];

export const PROJECTS: {
  accent: string;
  badges: string[];
  name: string;
  desc: string;
  image: string;
  /** Slide-style covers must not be cropped; default is "cover". */
  imageFit?: "cover" | "contain";
  art: ArtTheme;
  stats: { v: string; l: string }[];
  links?: ProjectLink[];
  roles: HiringRole[];
  liveEvent?: { eventName: string; org: string; photo: string };
}[] = [
  {
    accent: "bg-purple-600",
    badges: ["Featured", "Live Presentation", "PTT Digital"],
    roles: ["ai"],
    name: "AI Code Assistant for QA",
    desc: "Presented live at PTT Digital YOU&AI Forward Together AI showcase. AI code review assistant that offloads routine QA checks from senior reviewers — +75% QA productivity, 5-20% release-cycle cost reduction measured in production.",
    image: "/project-ai-code-qa.jpg",
    art: "pipeline",
    liveEvent: {
      eventName: "YOU&AI Forward Together",
      org: "PTT Digital",
      photo: "/event-you-ai-forward.jpg",
    },
    stats: [
      { v: "+75%", l: "QA productivity" },
      { v: "5-20%", l: "Cost / release" },
      { v: "Live", l: "AI showcase" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
  {
    accent: "bg-blue-500",
    badges: ["Featured", "SAP S/4HANA"],
    roles: ["rpa", "sap"],
    name: "BG Alert Automation",
    desc: "Problem: manual BG expiry review in SAP was slow, error-prone, and had no audit trail. Approach: pre-mortem on failure modes first, then UiPath bot extracting from Web GUI, classifying 30d / 7d / expired. Impact: manual compliance review eliminated, every alert email-traceable.",
    image: "/project-bg-alert.jpg",
    art: "sap-monitor",
    stats: [
      { v: "Daily", l: "Coverage" },
      { v: "Eliminated", l: "Manual monitor" },
      { v: "Full", l: "Audit trail" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
  {
    accent: "bg-amber-500",
    badges: ["Document AI", "Power Platform"],
    roles: ["rpa", "ai", "sap"],
    name: "Payment Advice Automation",
    desc: "Problem: payment advice manually keyed and emailed — error-prone, no trail. Approach: AI Builder OCR with ≥85% confidence gate, SAP master data validation, finance-owned review queue for failures. Impact: zero manual keying errors since deploy, SOX-grade audit trail per advice.",
    image: "/covers/payment-advice.png",
    imageFit: "contain",
    art: "document-ocr",
    stats: [
      { v: "AI Builder", l: "OCR engine" },
      { v: "Reduced", l: "Manual entry" },
      { v: "Auto", l: "Distributed" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
  {
    accent: "bg-emerald-500",
    badges: ["SAP OB83", "Financial ERP"],
    roles: ["sap"],
    name: "Market Rate Maintenance (THOR & SOFR)",
    desc: "Problem: OB83 date-based rate classification couldn't support IBOR-replacement rates. Approach: reframed the root cause — classification model, not data entry — and redesigned around Reference fields. Impact: extensible rate management, compliant with IBOR transition.",
    image: "/project-thor-sofr.jpg",
    art: "finance-rate",
    stats: [
      { v: "THOR+SOFR", l: "Rate types" },
      { v: "Reference", l: "Classification" },
      { v: "Improved", l: "Maintainability" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
  {
    accent: "bg-cyan-600",
    badges: ["PTT Digital", "Computer Vision"],
    roles: ["ai"],
    name: "Traffic Detection — YOLOv5 + OCR + GPS",
    desc: "Problem: manual monitoring of industrial traffic couldn't scale. Approach: computer vision pipeline — YOLOv5 vehicle detection, OCR plate reading, GPS coordinate matching. Impact: 92.5% detection accuracy in field conditions.",
    image: "/project-traffic-light.jpg",
    art: "vision-grid",
    stats: [
      { v: "92.5%", l: "Detection accuracy" },
      { v: "YOLOv5", l: "+ OCR + GPS" },
      { v: "Field", l: "Deployed conditions" },
    ],
    links: [
      { kind: "case", href: "/portfolio#projects", label: "Case study" },
      { kind: "doc", gatedSlug: "traffic-light-cv", label: "Project document" },
    ],
  },
  {
    accent: "bg-rose-500",
    badges: ["In delivery", "SAP · Compliance"],
    roles: ["rpa", "sap"],
    name: "WHT Certificate Distribution",
    desc: "Withholding Tax certificates pulled from SAP, rendered per vendor, and emailed out. External vendors were blocked by DLP because the default Purview sensitivity label is Internal and setting the label via API is reverted by policy — so the bot downgrades it to General through the real UI before sending. Row-level checkpoint CSV keeps remarks durable if the run dies mid-batch.",
    image: "",
    art: "document-ocr",
    stats: [
      { v: "DLP-safe", l: "External send" },
      { v: "Row-level", l: "Durable checkpoint" },
      { v: "Split path", l: "Internal / external" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
  {
    accent: "bg-cyan-600",
    badges: ["In delivery", "SAP Web GUI"],
    roles: ["rpa", "sap"],
    name: "BG Field Replacement Bot",
    desc: "Mass field maintenance on Bank Guarantee records. A read-before-write decision gate per field makes re-runs idempotent, and per-row filtering replaced an all-or-nothing guard that discarded an entire batch when one field was unsupported. Plaintext credentials moved out of the config workbook into environment variables.",
    image: "",
    art: "sap-monitor",
    stats: [
      { v: "Idempotent", l: "Safe re-run" },
      { v: "Per-row", l: "Failure isolation" },
      { v: "Env vars", l: "Secrets removed" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
  {
    accent: "bg-emerald-600",
    badges: ["AIS", "SAP · Procurement"],
    roles: ["rpa", "sap"],
    name: "Goods Receipt (GR) Process Automation",
    desc: "Problem: Goods Receipt was keyed by hand, so exceptions surfaced late and slowed the order flow. Approach: automated the GR workflow in SAP with UiPath, with explicit exception paths instead of silent retries. Impact: manual entry removed from the critical path and exception handling made visible to the operator.",
    image: "",
    art: "sap-monitor",
    stats: [
      { v: "UiPath", l: "+ SAP S/4HANA" },
      { v: "Exception", l: "Paths made explicit" },
      { v: "Procurement", l: "Order flow" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
  {
    accent: "bg-sky-600",
    badges: ["AIS", "SAP · Sales"],
    roles: ["rpa", "sap"],
    name: "Mass Sales Order Automation",
    desc: "Problem: high-volume Sales Order creation and updates could not keep pace when entered one by one. Approach: batch SO processing in UiPath against SAP SD with the business rules encoded and validated per record. Impact: high-volume order flow handled without per-line manual keying.",
    image: "/covers/mass-sales-order.png",
    imageFit: "contain",
    art: "sap-monitor",
    stats: [
      { v: "High-volume", l: "SO create / update" },
      { v: "SAP SD", l: "UiPath + SQL" },
      { v: "Rule-driven", l: "Per-record validation" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
  {
    accent: "bg-slate-600",
    badges: ["AIS", "Reporting"],
    roles: ["rpa"],
    name: "FUE Report Automation",
    desc: "Problem: a recurring business report depended on a manual export-and-reformat step every cycle. Approach: PowerShell converts the source Excel workbooks to CSV and produces the FUE report on a schedule. Impact: the recurring report runs unattended, with the manual reformat step removed.",
    image: "",
    art: "pipeline",
    stats: [
      { v: "PowerShell", l: "Excel to CSV" },
      { v: "Scheduled", l: "Runs unattended" },
      { v: "Recurring", l: "Business report" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
  {
    accent: "bg-indigo-600",
    badges: ["In delivery", "SAP Build · Finance"],
    roles: ["rpa", "sap"],
    name: "AP Pending Input VAT Report",
    desc: "Problem: the accounting team built the AP Pending Input VAT report with a legacy Excel macro, pulling SAP data one company code at a time and running each macro step by hand. Approach: SAP Build Process Automation logs in to SAP Fiori, loops every company code listed in Config, extracts two reports, then cleans, matches, and ages the data before producing the report. Impact: adding a company is a Config change, not a bot change.",
    image: "/covers/ap-pending-vat.png",
    imageFit: "contain",
    art: "sap-monitor",
    stats: [
      { v: "9 modules", l: "AP_01–AP_09, reusable" },
      { v: "Config-driven", l: "New company, no code change" },
      { v: "2 T-codes", l: "FAGLL03H + ZAP0194_PAY" },
    ],
  },
  {
    accent: "bg-fuchsia-600",
    badges: ["In delivery", "Power Platform · Finance"],
    roles: ["rpa", "ai", "sap"],
    name: "Float Earned Report — OCR + LLM to SAP CSV",
    desc: "Problem: the bank's float-earned cheque report arrives as scanned, image-only PDFs — one per group company — and every row was keyed into SAP columns by hand. Approach: a Power Automate cloud flow runs AI Builder OCR page by page, an AI prompt (GPT-4.1 mini) turns each row into JSON, Config maps company and GL, and doubtful values are flagged by column name. Impact: 20+ files tested with zero missing rows, and every run is monitored in Process Mining.",
    image: "/covers/float-earned-process-mining.png",
    imageFit: "contain",
    art: "document-ocr",
    stats: [
      { v: "0", l: "Missing rows · 20+ files" },
      { v: "GPT-4.1 mini", l: "Row → JSON" },
      { v: "Process Mining", l: "Run monitoring" },
    ],
  },
  {
    accent: "bg-orange-500",
    badges: ["PTT Digital", "E-commerce · Blue Prism"],
    roles: ["rpa"],
    name: "Multi-Source Inventory Sync (HMAC API)",
    desc: "Problem: stock was updated by hand two to three times a day across e-commerce channels, and overselling kept happening between updates. Approach: HMAC-authenticated API sync on a 10-minute interval with data-triggered notifications. Impact: zero overselling incidents at 99.9% reliability, manual stock updates eliminated.",
    image: "/covers/inventory-sync-hmac.png",
    imageFit: "contain",
    art: "pipeline",
    stats: [
      { v: "0", l: "Oversell incidents" },
      { v: "99.9%", l: "Reliability" },
      { v: "HMAC", l: "Signed API auth" },
    ],
    links: [
      { kind: "case", href: "/portfolio#projects", label: "Case study" },
      { kind: "doc", gatedSlug: "rpa-project-ptt", label: "Project document" },
    ],
  },
  {
    accent: "bg-teal-600",
    badges: ["PTT Digital", "E-commerce · Blue Prism"],
    roles: ["rpa"],
    name: "E-commerce Data Extraction & SAP Entry",
    desc: "Problem: product and stock data had to be read off e-commerce sites and re-keyed into SAP by hand, twice over. Approach: Blue Prism automations for the web extraction and for the SAP GUI data entry, so the same records move end to end without a human retyping them. Impact: the extract-and-rekey loop runs unattended.",
    image: "/covers/ecommerce-extraction.png",
    imageFit: "contain",
    art: "sap-monitor",
    stats: [
      { v: "Blue Prism", l: "Web + SAP GUI" },
      { v: "No re-keying", l: "Extract to entry" },
      { v: "E-commerce", l: "Product / stock data" },
    ],
    links: [
      { kind: "case", href: "/portfolio#projects", label: "Case study" },
      { kind: "doc", gatedSlug: "rpa-project-ptt", label: "Project document" },
    ],
  },
  {
    accent: "bg-amber-600",
    badges: ["Ultimate Technology", "Computer Vision"],
    roles: ["ai"],
    name: "Elephant Detection & Alert System",
    desc: "Problem: elephants entering roadways near 5G Smart Pole infrastructure had to be spotted and flagged in time to warn drivers. Approach: trained and benchmarked YOLOv5s, SSD, and Faster R-CNN on a Roboflow-managed dataset to weigh accuracy against latency. Impact: a model selection backed by measured trade-offs rather than a single default.",
    image: "/covers/elephant-detection.png",
    imageFit: "contain",
    art: "vision-grid",
    stats: [
      { v: "3 models", l: "YOLOv5s / SSD / R-CNN" },
      { v: "Roboflow", l: "Dataset + augmentation" },
      { v: "5G Pole", l: "Edge deployment" },
    ],
    links: [{ kind: "doc", gatedSlug: "intern-elephant-detection", label: "Project document" }],
  },
  {
    accent: "bg-rose-600",
    badges: ["Senior Project", "Faculty Award"],
    roles: ["ai"],
    name: "Smart Pill Dispenser",
    desc: "Problem: patients on scheduled medication were adhering only 30% of the time, and missed doses went unnoticed. Approach: an IoT dispenser built end to end solo — PostgreSQL schema for schedules, patients, and dispensing history, a C# REST API as the device-to-database layer, an on-device LVGL touch UI, and stepper-motor and RTC timing. Impact: adherence rose from 30% to 95% and missed doses fell 60%.",
    image: "/covers/smart-pill-dispenser.png",
    imageFit: "contain",
    art: "iot",
    stats: [
      { v: "30% to 95%", l: "Medication adherence" },
      { v: "-60%", l: "Missed doses" },
      { v: "Solo", l: "Firmware to data layer" },
    ],
    links: [{ kind: "doc", href: "/docs/senior-project-smart-pill-dispenser.pdf", label: "Project document" }],
  },
  {
    accent: "bg-blue-600",
    badges: ["Personal project"],
    roles: ["rpa"],
    name: "Sunrise LINE Bots",
    desc: "Personal LINE bot suite built for a family cafe — async webhook, idempotent dedup, defer queue. 16 weeks of daily use: ↓83% manual effort, p95 <1.5s, zero silent failures. Patterns later reused in enterprise UiPath at AIS.",
    image: "/covers/sunrise-line-bots.png",
    imageFit: "contain",
    art: "bot",
    stats: [
      { v: "↓83%", l: "Manual effort" },
      { v: "0", l: "Silent failures" },
      { v: "<1.5s", l: "P95 response" },
    ],
    links: [{ kind: "case", href: "/portfolio#projects", label: "Case study" }],
  },
];

export const AUTOMATIONS: {
  title: string;
  tag: string;
  challenge: string;
  solution: string;
  flow: string[];
  results: { v: string; l: string }[];
  href: string;
}[] = [
  {
    title: "BG Alert Automation (SAP)",
    tag: "UiPath · SAP Web GUI · Outlook",
    challenge: "Manual periodic review of Bank Guarantees across SAP — slow to react, error-prone, no audit trail.",
    solution: "UiPath bot extracts BG records, classifies by expiry window, distributes targeted email alerts.",
    flow: ["SAP Web GUI Extract", "Classify 30d / 7d / expired", "Group + Report", "Outlook Distribution"],
    results: [
      { v: "Manual review", l: "Eliminated" },
      { v: "Full audit", l: "Email-traceable" },
    ],
    href: "/portfolio#projects",
  },
  {
    title: "Payment Advice with OCR",
    tag: "Power Automate · AI Builder · SAP",
    challenge: "Payment advice manually keyed and emailed — error-prone, slow, no audit trail.",
    solution: "Power Automate flow uses AI Builder OCR to extract payment fields, validates against SAP master data, auto-distributes advice.",
    flow: ["Inbox Trigger", "AI Builder OCR", "SAP Validation", "Outlook + Excel Log"],
    results: [
      { v: "Manual entry", l: "Reduced" },
      { v: "Auto-distributed", l: "Per beneficiary" },
    ],
    href: "/portfolio#projects",
  },
  {
    title: "Sunrise LINE Bots Suite",
    tag: "Google Apps Script · LINE API · Sheets",
    challenge: "Daily bookkeeping + stock entry took ~30 min/day with frequent missed records.",
    solution: "2-bot LINE OA suite with Reply-200-First webhook, idempotent dedup, defer queue for slip OCR.",
    flow: ["LINE Webhook (Reply-200-First)", "Idempotent Cache", "Defer Queue (OCR)", "Sheets State DB"],
    results: [
      { v: "↓83%", l: "Manual effort" },
      { v: "0 failures", l: "16+ weeks production" },
    ],
    href: "/portfolio#projects",
  },
  {
    title: "AI Code Assistant for QA",
    tag: "AI · LLM · PTT Digital",
    challenge: "Senior reviewers spent hours per release on routine QA checks.",
    solution: "AI code assistant that pre-screens PRs against QA rule-set and flags anomalies before human review.",
    flow: ["PR Diff Extract", "AI Rule Check", "Vulnerability Scan", "Review Summary"],
    results: [
      { v: "+75%", l: "QA productivity" },
      { v: "5-20%", l: "Cost / release" },
    ],
    href: "/portfolio#projects",
  },
  {
    title: "Traffic Detection CV Pipeline",
    tag: "YOLOv5 · OCR · GPS · PTT Digital",
    challenge: "Manual monitoring of industrial traffic couldn't scale across sites.",
    solution: "Vision pipeline: YOLOv5 detects vehicles, OCR reads plates, GPS matching pins each event to a site.",
    flow: ["Camera Feed", "YOLOv5 Detection", "OCR Plate Read", "GPS Site Match"],
    results: [
      { v: "92.5%", l: "Detection accuracy" },
      { v: "Automated", l: "Site monitoring" },
    ],
    href: "/portfolio#projects",
  },
  {
    title: "Multi-Source Inventory Sync",
    tag: "Blue Prism · Python · REST API",
    challenge: "Manual stock updates and oversell incidents across E-Commerce channels.",
    solution: "Scheduled, idempotent sync with HMAC signature auth, retry + DLQ pattern.",
    flow: ["DB Source-of-Truth", "Signature Gen (HMAC)", "API POST + Retry", "Error Log + Alert"],
    results: [
      { v: "Real-time", l: "Sync window" },
      { v: "Zero", l: "Oversell incidents" },
    ],
    href: "/portfolio#projects",
  },
  {
    title: "WHT Certificate Distribution",
    tag: "UiPath · SAP · Outlook COM · Purview",
    challenge: "Vendor certificates could not be emailed externally — the default Internal sensitivity label made DLP block every external recipient, and setting the label programmatically was reverted by policy.",
    solution: "Split the send path by recipient domain: internal goes through standard Outlook automation, external drives the real Outlook UI to downgrade the label to General, then sends via COM with retry. A per-row checkpoint CSV keeps remarks durable if the run is killed mid-batch.",
    flow: ["SAP Extract", "Render PDF per vendor", "Domain Split + Label Downgrade", "Send + Checkpoint CSV"],
    results: [
      { v: "Unblocked", l: "External delivery" },
      { v: "Row-level", l: "Crash recovery" },
    ],
    href: "/portfolio#projects",
  },
  {
    title: "BG Field Replacement Bot",
    tag: "UiPath · SAP Web GUI · Excel",
    challenge: "Bulk field maintenance on Bank Guarantee records was unsafe to re-run, and a single unsupported field aborted the whole batch.",
    solution: "Read-before-write decision gate per field returning an explicit verdict, per-row filtering so one bad row cannot take down the batch, and a dry-run mode plus a PowerShell preflight check before any write.",
    flow: ["Preflight + Config Validate", "Read Current Value", "Decision Gate per Field", "Write / Skip + Archive"],
    results: [
      { v: "Idempotent", l: "Safe re-run" },
      { v: "Isolated", l: "Per-row failure" },
    ],
    href: "/portfolio#projects",
  },
];

export const SKILL_GROUPS: {
  name: string;
  roles: HiringRole[];
  tags: { t: string; hi?: boolean; proof?: string }[];
}[] = [
  {
    name: "Enterprise & SAP",
    roles: ["sap"],
    tags: [
      { t: "SAP S/4HANA", hi: true, proof: "/projects" },
      { t: "SAP Web GUI", hi: true },
      { t: "SAP Build Process Automation", hi: true },
      { t: "SAP BTP" },
      { t: "SAP Document AI" },
      { t: "ERP Development" },
    ],
  },
  {
    name: "Automation & Scheduling",
    roles: ["rpa"],
    tags: [
      { t: "UiPath", hi: true, proof: "/projects" },
      { t: "Blue Prism", hi: true, proof: "/projects" },
      { t: "Power Automate Desktop & Cloud", hi: true, proof: "/approach" },
      { t: "Power Apps", hi: true },
      { t: "Workflow Orchestration", hi: true },
      { t: "Google Apps Script" },
      { t: "Excel VBA" },
      { t: "CronJob" },
      { t: "Python Scheduling" },
      { t: "Process Optimization" },
    ],
  },
  {
    name: "Reliability & Observability",
    roles: ["rpa", "ai", "sap"],
    tags: [
      { t: "Structured logging", hi: true, proof: "/approach" },
      { t: "Error path / DLQ" },
      { t: "Idempotency" },
      { t: "Retry + backoff" },
      { t: "MTTR ownership" },
      { t: "SLO thinking" },
      { t: "Solo on-call" },
    ],
  },
  {
    name: "AI & Document Intelligence",
    roles: ["ai"],
    tags: [
      { t: "Claude API", hi: true },
      { t: "OpenAI API" },
      { t: "Prompt Engineering", hi: true },
      { t: "AI Agent / Tool Use", hi: true },
      { t: "RAG" },
      { t: "MCP" },
      { t: "AI Builder OCR", hi: true, proof: "/approach" },
      { t: "Intelligent Document Processing" },
      { t: "Tesseract OCR" },
      { t: "EasyOCR" },
      { t: "Computer Vision (YOLOv5/v8, OpenCV)", proof: "/projects" },
    ],
  },
  {
    name: "Programming & Data",
    roles: ["ai", "rpa"],
    tags: [
      { t: "Python", hi: true },
      { t: "SQL", hi: true },
      { t: "PostgreSQL" },
      { t: "MySQL" },
      { t: "Pandas / FastAPI" },
      { t: "JavaScript / TypeScript" },
      { t: "C#" },
      { t: "PowerShell" },
      { t: "REST API / JSON" },
      { t: "Git" },
      { t: "Docker" },
      { t: "AWS" },
    ],
  },
];

export const SKILL_BARS = [
  { label: "Python (Pandas, FastAPI, asyncio)", pct: 85, color: "#3776ab" },
  { label: "SAP S/4HANA / ERP", pct: 88, color: "#0080a0" },
  { label: "UiPath / Blue Prism / RPA", pct: 85, color: "#fa4616" },
  { label: "Power Automate (Cloud + Desktop)", pct: 82, color: "#0066ff" },
  { label: "SQL / PostgreSQL / MySQL", pct: 80, color: "#336791" },
  { label: "LINE Messaging API / GAS", pct: 80, color: "#06c755" },
  { label: "AI APIs (Claude, OpenAI) · Prompt & Agent / Tool Use", pct: 78, color: "#8b5cf6" },
  { label: "AI Builder / Document AI / OCR", pct: 72, color: "#742774" },
  { label: "SAP BTP / SAP Build Process Automation", pct: 70, color: "#0080a0" },
];

export const TIMELINE: {
  period: string;
  role: string;
  company: string;
  active?: boolean;
  edu?: boolean;
  color: string;
  highlights: string[];
  description?: string;
  projects?: string[];
}[] = [
  {
    period: "Sep 2025 – Present",
    role: "ERP Developer & Automation Engineer",
    company: "AIS (Advanced Info Service)",
    active: true,
    color: "#1a56db",
    highlights: ["5 enterprise SAP automations", "AI Builder OCR pipeline", "UiPath + Power Automate"],
    description: "Building production-grade SAP S/4HANA automations (financial & procurement) + AI Builder OCR pipeline for document processing. Cross-stack ownership: requirement → design → RPA flow → logging + monitoring.",
    projects: ["BG Alert Automation", "Payment Advice OCR", "Market Rate (THOR/SOFR)", "Mass SO processor", "GR matching"],
  },
  {
    period: "2025 – Present",
    role: "Personal Project",
    company: "Sunrise LINE Bots — built for own use",
    active: true,
    color: "#06c755",
    highlights: ["↓83% manual effort", "0 silent failures over 16+ wks", "Reply-200-First webhook"],
    description: "2-bot LINE OA suite for family cafe bookkeeping + inventory. Production-grade: async webhook (Reply-200-First), idempotent dedup cache, defer queue for OCR slips. 16+ weeks daily use zero silent failures.",
    projects: ["Order management bot", "Stock entry bot", "OCR slip processor"],
  },
  {
    period: "Jan – Aug 2025",
    role: "Software Engineer",
    company: "PTT Digital Solutions",
    color: "#0080a0",
    highlights: [
      "AI Code Assistant for QA · +75% productivity · 5-20% cost/release",
      "Presented at PTT Digital YOU&AI Forward Together",
      "YOLOv5 traffic detection 92.5%",
      "API integration & data pipeline",
    ],
    description: "Led AI code review assistant + computer vision pipeline for traffic monitoring. Owned requirement → LLM selection → integration → production deployment.",
    projects: ["AI Code Assistant for QA", "Traffic Detection CV (YOLOv5)", "Data pipeline infrastructure"],
  },
  {
    period: "Aug – Dec 2024",
    role: "RPA Developer",
    company: "PTT Digital Solutions",
    color: "#fa4616",
    highlights: ["Blue Prism E-Commerce & ERP", "TikTok Shop API + HMAC auth"],
    description: "Built Blue Prism bots for E-Commerce inventory sync + SAP integration. Implemented HMAC signature auth, retry + DLQ pattern, structured logging.",
    projects: ["Multi-Source Inventory Sync", "TikTok Shop API automation"],
  },
  {
    period: "Jun – Jul 2023",
    role: "R&D Engineer Intern",
    company: "Ultimate Technology",
    color: "#6b7280",
    highlights: ["Elephant detection AI + 5G Smart Pole"],
    description: "Computer vision prototyping for IoT smart pole system. Built elephant detection pipeline using deep learning for wildlife monitoring.",
    projects: ["Elephant detection model", "5G Smart Pole integration"],
  },
  {
    period: "2020 – 2024",
    role: "B.Eng. Computer & Robotics Engineering",
    company: "Bangkok University",
    edu: true,
    color: "#f59e0b",
    highlights: ["First-Class Honors · GPA 3.53", "Smart Pill Dispenser (senior project)"],
    description: "Bachelor's degree in Computer & Robotics Engineering. Honors thesis: Smart Pill Dispenser (IoT + automation for medication compliance).",
    projects: ["Smart Pill Dispenser", "Robotics labs", "Systems design coursework"],
  },
];

/* Home page "Skills & Expertise" — the curated subset of the /portfolio skill groups */
export const HOME_SKILLS: {
  name: string;
  priority?: boolean;
  tags: { t: string; tool?: ToolKey }[];
  highlights: string[];
}[] = [
  {
    name: "RPA & Automation",
    priority: true,
    tags: [
      { t: "UiPath", tool: "uipath" },
      { t: "Blue Prism", tool: "blueprism" },
      { t: "Power Automate Desktop", tool: "powerautomate" },
      { t: "Power Automate Cloud", tool: "powerautomate" },
      { t: "Power Apps", tool: "powerapps" },
      { t: "SAP Build Process Automation", tool: "sapbuild" },
      { t: "AI Builder (OCR + Form)", tool: "aibuilder" },
    ],
    highlights: ["UiPath", "Blue Prism", "Power Automate Cloud", "SAP Build Process Automation", "AI Builder (OCR + Form)"],
  },
  {
    name: "Programming & Languages",
    tags: ["Python", "Pandas", "NumPy", "FastAPI", "Pydantic", "pytest", "requests / httpx", "asyncio", "Regex", "Poetry / venv", "C#", "C / C++", "JavaScript / TypeScript", ".NET", "SQL", "PowerShell"].map((t) => ({ t })),
    highlights: ["Python", "Pandas", "FastAPI"],
  },
  {
    name: "AI / ML & Computer Vision",
    tags: ["YOLOv5 / v8", "OpenCV", "Roboflow", "EasyOCR", "Deep Learning", "Model Optimization", "Jupyter Lab"].map((t) => ({ t })),
    highlights: ["YOLOv5 / v8", "OpenCV"],
  },
  {
    name: "Database & Data Analytics",
    tags: ["PostgreSQL", "MongoDB"].map((t) => ({ t })),
    highlights: ["PostgreSQL"],
  },
];

export const NAV_PAGES = [
  { label: "Home", href: "/", num: "01" },
  { label: "Projects", href: "/projects", num: "02" },
  { label: "Approach", href: "/approach", num: "03" },
  { label: "About", href: "/about-me", num: "04" },
];
