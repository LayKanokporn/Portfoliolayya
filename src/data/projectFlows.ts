import type { ToolKey } from "@/components/ToolLogo";

export type FlowStep = { label: string; tool: ToolKey; note?: string };

export type ProjectFlow = {
  /** The problem as it was before the automation. */
  asIs: string;
  /** How the process runs now. */
  toBe: string;
  steps: FlowStep[];
  /** Main platform(s), shown as logo chips on the card and in the modal header. */
  builtWith: { tool: ToolKey; label?: string }[];
  /** Exception branch; `at` is the 1-based step it leaves the main line from. */
  error?: { at: number; steps: FlowStep[] };
};

/**
 * Keyed by the PROJECTS card name — the modal looks flows up by `p.name`,
 * so a renamed card must be renamed here too (the page logs a warning if not).
 */
export const PROJECT_FLOWS: Record<string, ProjectFlow> = {
  // ── RPA projects: full flow + error branch ─────────────────────────
  "BG Alert Automation": {
    builtWith: [{ tool: "uipath" }],
    asIs: "Bank Guarantee expiries were reviewed by hand on a periodic basis — slow to react, error-prone, and with no audit trail of who was warned when.",
    toBe: "A UiPath bot pulls every BG record from SAP daily, classifies each by expiry window, and routes a targeted alert to the right stakeholder group, logged end to end.",
    steps: [
      { label: "Daily trigger", tool: "schedule", note: "Orchestrator schedule" },
      { label: "Extract BG records", tool: "sap", note: "SAP Web GUI" },
      { label: "Classify expiry", tool: "uipath", note: "30d / 7d / expired" },
      { label: "Group by owner", tool: "excel", note: "Report per group" },
      { label: "Send alerts", tool: "outlook", note: "Targeted distribution" },
      { label: "Audit log", tool: "log", note: "INFO / WARN / ERROR" },
    ],
    error: { at: 2, steps: [
      { label: "ERROR log + trace", tool: "error" },
      { label: "Notify operator", tool: "mail" },
    ] },
  },
  "Payment Advice Automation": {
    builtWith: [{ tool: "powerautomate", label: "Power Automate Cloud" }, { tool: "aibuilder" }],
    asIs: "Payment advice was keyed in by hand and emailed out manually — error-prone, slow, and with no audit trail.",
    toBe: "AI Builder OCR extracts the fields, a confidence gate and SAP master-data check decide what is safe, and validated advice is distributed automatically with a SOX-grade trail.",
    steps: [
      { label: "Advice arrives", tool: "mail", note: "Inbox trigger" },
      { label: "Flow starts", tool: "powerautomate", note: "Cloud flow" },
      { label: "Extract fields", tool: "aibuilder", note: "AI Builder OCR" },
      { label: "Confidence gate", tool: "filter", note: "≥ 85% to pass" },
      { label: "Validate vs SAP", tool: "sap", note: "Master data" },
      { label: "Distribute advice", tool: "outlook", note: "To vendor" },
      { label: "Audit trail", tool: "excel", note: "Per-advice log" },
    ],
    error: { at: 4, steps: [
      { label: "Below threshold / mismatch", tool: "error" },
      { label: "Finance review queue", tool: "user" },
    ] },
  },
  "WHT Certificate Distribution": {
    builtWith: [{ tool: "uipath" }],
    asIs: "External vendors never received their certificates: the default Internal sensitivity label made DLP block every outside recipient, and setting the label by API was reverted by policy.",
    toBe: "The send path splits by recipient domain. External mail drives the real Outlook UI to downgrade the label to General before sending, and a row-level checkpoint keeps progress if a run dies mid-batch.",
    steps: [
      { label: "Pull WHT data", tool: "sap", note: "SAP extract" },
      { label: "Render per vendor", tool: "uipath", note: "PDF certificate" },
      { label: "Split by domain", tool: "filter", note: "Internal / external" },
      { label: "Downgrade label", tool: "outlook", note: "Internal → General" },
      { label: "Send + retry", tool: "mail", note: "COM send" },
      { label: "Checkpoint row", tool: "csv", note: "Durable remarks" },
    ],
    error: { at: 5, steps: [
      { label: "Send failed", tool: "error" },
      { label: "Resume from checkpoint", tool: "retry" },
    ] },
  },
  "BG Field Replacement Bot": {
    builtWith: [{ tool: "uipath" }],
    asIs: "One unsupported field aborted the entire batch, and re-running the bot risked overwriting values that were already correct — there was no way to know what a re-run would touch.",
    toBe: "A preflight check runs before any write, then a read-before-write gate gives each field an explicit verdict, so re-runs are idempotent and one bad row drops only that row.",
    steps: [
      { label: "Preflight check", tool: "powershell", note: "Config + env" },
      { label: "Load mass update", tool: "excel", note: "Field mapping" },
      { label: "Read current value", tool: "sap", note: "SAP Web GUI" },
      { label: "Decision gate", tool: "filter", note: "Write / match / skip" },
      { label: "Write field", tool: "uipath", note: "Only when needed" },
      { label: "Archive result", tool: "folder", note: "Per-row status" },
    ],
    error: { at: 4, steps: [
      { label: "Unsupported field", tool: "error" },
      { label: "Skip row, keep batch", tool: "log" },
    ] },
  },
  "Goods Receipt (GR) Process Automation": {
    builtWith: [{ tool: "uipath" }],
    asIs: "Goods Receipt was keyed into SAP by hand, so exceptions surfaced late and held up the order flow.",
    toBe: "UiPath posts GR in SAP from the prepared input, with explicit exception paths so any record that cannot post is reported instead of silently retried.",
    steps: [
      { label: "GR input file", tool: "excel", note: "Prepared by user" },
      { label: "Read + validate", tool: "uipath", note: "Per record" },
      { label: "Post GR", tool: "sap", note: "SAP S/4HANA" },
      { label: "Capture result", tool: "log", note: "Document no." },
      { label: "Report to user", tool: "outlook", note: "Summary mail" },
    ],
    error: { at: 3, steps: [
      { label: "Posting exception", tool: "error" },
      { label: "Exception report", tool: "mail" },
    ] },
  },
  "Mass Sales Order Automation": {
    builtWith: [{ tool: "uipath" }, { tool: "powerautomate", label: "Power Automate Cloud" }],
    asIs: "High-volume Sales Order creation and updates were entered one by one, and could not keep pace with the order flow.",
    toBe: "The file is pulled from SharePoint or dropped locally, read and transformed, test-run in SAP before the real execute, and the created SO numbers are mailed back — every failure routed to its own folder and mail.",
    steps: [
      { label: "Input file", tool: "sharepoint", note: "Or local 1_Input" },
      { label: "Pull flow", tool: "powerautomate", note: "SharePoint → local" },
      { label: "Read + transform", tool: "excel", note: "Incl. hidden rows" },
      { label: "Login gate", tool: "user", note: "User / pass / OTP" },
      { label: "Test run", tool: "sap", note: "Upload, dry run" },
      { label: "Execute", tool: "uipath", note: "Real posting" },
      { label: "Mail SO numbers", tool: "outlook", note: "Success report" },
    ],
    error: { at: 5, steps: [
      { label: "Error report", tool: "error", note: "Test run / export" },
      { label: "Move to 3_Failed", tool: "folder" },
      { label: "Error mail", tool: "mail" },
    ] },
  },
  "AP Pending Input VAT Report": {
    builtWith: [{ tool: "sapbuild", label: "SAP Build Process Automation" }],
    asIs: "Users pulled SAP data one company code at a time, then ran a legacy Excel macro by hand through several steps — slow each cycle and exposed to manual error.",
    toBe: "The bot logs in to SAP Fiori, loops every company code listed in Config, extracts FAGLL03H and ZAP0194_PAY, then cleans, matches by posting date and document number, and computes payment status and aging — with ReportDate read from Config.",
    steps: [
      { label: "Read Config", tool: "excel", note: "Company codes, ReportDate" },
      { label: "Login SAP Fiori", tool: "sapbuild", note: "Chrome" },
      { label: "Loop company codes", tool: "loop", note: "From Config" },
      { label: "Extract reports", tool: "sap", note: "FAGLL03H + ZAP0194_PAY" },
      { label: "Clean + split", tool: "excel", note: "Data / DataMigration / X" },
      { label: "Match + age", tool: "filter", note: "Status, aging bucket" },
      { label: "Output report", tool: "folder", note: "Per ReportDate" },
    ],
    error: { at: 5, steps: [
      { label: "No sheet X", tool: "error" },
      { label: "Skip, keep running", tool: "log", note: "Try-Catch + log" },
    ] },
  },
  "Float Earned Report — OCR + LLM to SAP CSV": {
    builtWith: [
      { tool: "powerautomate", label: "Power Automate Cloud" },
      { tool: "aibuilder" },
      { tool: "llm", label: "GPT-4.1 mini" },
    ],
    asIs: "The bank's cheque report came as scanned PDFs with no text layer, one file per group company, and Finance read every row and keyed it into SAP columns by hand.",
    toBe: "The flow OCRs each page, an AI prompt turns every row into JSON, Config maps company and GL, and any doubtful value is flagged by column name. It never sums amounts itself — the reviewer reconciles against the document's TOTAL FOR. Every run is monitored in Power Automate Process Mining.",
    steps: [
      { label: "PDF arrives", tool: "sharepoint", note: "SharePoint trigger" },
      { label: "OCR per page", tool: "aibuilder", note: "AI Builder" },
      { label: "Rows → JSON", tool: "llm", note: "GPT-4.1 mini prompt" },
      { label: "Map company + GL", tool: "excel", note: "Config.xlsx" },
      { label: "Flag doubtful", tool: "filter", note: "Flag = column name" },
      { label: "CSV + log", tool: "csv", note: "SharePoint /OUTPUT" },
      { label: "Summary email", tool: "outlook", note: "[OK] / [Incomplete]" },
    ],
    error: { at: 2, steps: [
      { label: "Page unreadable", tool: "error" },
      { label: "Subject [Incomplete]", tool: "mail", note: "Never a silent gap" },
    ] },
  },
  "FUE Report Automation": {
    builtWith: [{ tool: "powershell" }],
    asIs: "A recurring business report needed a manual export-and-reformat step every cycle.",
    toBe: "A scheduled PowerShell job converts the source Excel workbooks to CSV and produces the FUE report unattended.",
    steps: [
      { label: "Scheduled run", tool: "schedule", note: "Task scheduler" },
      { label: "Source workbooks", tool: "excel", note: "Excel input" },
      { label: "Convert to CSV", tool: "powershell", note: "PowerShell" },
      { label: "Build FUE report", tool: "csv", note: "Recurring output" },
      { label: "Deliver report", tool: "folder", note: "Shared location" },
    ],
  },
  "Multi-Source Inventory Sync (HMAC API)": {
    builtWith: [{ tool: "blueprism" }],
    asIs: "Stock was updated by hand two to three times a day across e-commerce channels, and overselling kept happening between updates.",
    toBe: "A scheduled sync signs each request with HMAC and pushes stock every 10 minutes, with retry and alerting — zero overselling at 99.9% reliability.",
    steps: [
      { label: "Every 10 minutes", tool: "schedule", note: "Scheduled" },
      { label: "Source of truth", tool: "db", note: "Stock database" },
      { label: "Bot run", tool: "blueprism", note: "Blue Prism" },
      { label: "Sign request", tool: "hmac", note: "HMAC signature" },
      { label: "Push stock", tool: "tiktok", note: "Shop API" },
      { label: "Log result", tool: "log", note: "Per SKU" },
    ],
    error: { at: 5, steps: [
      { label: "Retry with backoff", tool: "retry" },
      { label: "Alert on failure", tool: "alert" },
    ] },
  },
  "E-commerce Data Extraction & SAP Entry": {
    builtWith: [{ tool: "blueprism" }],
    asIs: "Product and stock data were read off e-commerce sites and then retyped into SAP by hand — the same data keyed twice.",
    toBe: "Blue Prism extracts the data from the web and keys it into SAP GUI, so records move end to end without anyone retyping them.",
    steps: [
      { label: "E-commerce sites", tool: "web", note: "Product / stock" },
      { label: "Extract data", tool: "blueprism", note: "Web automation" },
      { label: "Stage records", tool: "excel", note: "Structured" },
      { label: "Key into SAP", tool: "sap", note: "SAP GUI" },
      { label: "Confirm entry", tool: "check", note: "Per record" },
    ],
    error: { at: 4, steps: [
      { label: "Entry rejected", tool: "error" },
      { label: "Log for follow-up", tool: "log" },
    ] },
  },
  "Sunrise LINE Bots": {
    builtWith: [{ tool: "gas" }, { tool: "line" }],
    asIs: "Cafe bookkeeping and stock entry took about 30 minutes a day, and records were frequently missed.",
    toBe: "Two LINE bots take orders, stock and slips in chat, reply within p95 < 1.5s, and write to Sheets — about 5 minutes a day, with zero silent failures over 16+ weeks.",
    steps: [
      { label: "Staff message", tool: "line", note: "LINE OA" },
      { label: "Webhook", tool: "gas", note: "Reply-200-First" },
      { label: "Dedup check", tool: "filter", note: "Idempotent cache" },
      { label: "Defer queue", tool: "schedule", note: "Slip OCR" },
      { label: "Write state", tool: "sheets", note: "Orders / stock" },
      { label: "Flex reply", tool: "line", note: "Status + report" },
    ],
    error: { at: 4, steps: [
      { label: "ERROR log", tool: "error" },
      { label: "Operator alert", tool: "alert" },
    ] },
  },

  // ── Non-RPA projects: shorter flow ─────────────────────────────────
  "AI Code Assistant for QA": {
    builtWith: [{ tool: "llm" }],
    asIs: "Senior reviewers spent hours per release on routine QA checks, which bottlenecked the release cycle.",
    toBe: "An LLM pre-screens every PR and surfaces only anomalies for human review — +75% QA productivity, 5–20% lower cost per release.",
    steps: [
      { label: "PR opened", tool: "pr" },
      { label: "Extract diff", tool: "api" },
      { label: "AI rule check", tool: "llm", note: "Lint + convention" },
      { label: "Vulnerability scan", tool: "shield" },
      { label: "Review summary", tool: "check" },
    ],
    error: { at: 3, steps: [{ label: "Anomaly → senior reviewer", tool: "user" }] },
  },
  "Market Rate Maintenance (THOR & SOFR)": {
    builtWith: [{ tool: "sap", label: "SAP S/4HANA" }],
    asIs: "Reference rates were identified by date — fragile, and hard to maintain as new benchmark rates were introduced.",
    toBe: "OB83 classifies rates by reference field instead, supporting THOR and SOFR cleanly and extending to future rates for IBOR-transition compliance.",
    steps: [
      { label: "New reference rate", tool: "web", note: "THOR / SOFR" },
      { label: "Classify by field", tool: "filter", note: "Redesigned model" },
      { label: "Maintain in OB83", tool: "sap", note: "SAP S/4HANA" },
      { label: "Compliant rate", tool: "check", note: "IBOR transition" },
    ],
  },
  "Traffic Detection — YOLOv5 + OCR + GPS": {
    builtWith: [{ tool: "yolo" }, { tool: "python" }],
    asIs: "Traffic violations were verified by hand, with a 40% false-positive rate.",
    toBe: "A vision pipeline detects vehicles, reads plates, and pins each event to a site — 92.5% field accuracy.",
    steps: [
      { label: "Camera feed", tool: "camera" },
      { label: "Detect vehicles", tool: "yolo", note: "YOLOv5" },
      { label: "Read plate", tool: "opencv", note: "OCR" },
      { label: "Match site", tool: "gps", note: "GPS" },
      { label: "Event record", tool: "db" },
    ],
  },
  "Elephant Detection & Alert System": {
    builtWith: [{ tool: "python" }, { tool: "roboflow" }],
    asIs: "Elephants approaching roads near 5G Smart Pole sites had to be spotted in time to warn drivers.",
    toBe: "Three detectors were trained and benchmarked on a managed dataset, so the model choice rests on measured accuracy against latency.",
    steps: [
      { label: "Pole camera", tool: "camera", note: "5G Smart Pole" },
      { label: "Dataset", tool: "roboflow", note: "Label + augment" },
      { label: "Train 3 models", tool: "python", note: "YOLOv5s / SSD / R-CNN" },
      { label: "Benchmark", tool: "filter", note: "Accuracy vs latency" },
      { label: "Alert", tool: "alert" },
    ],
  },
  "Smart Pill Dispenser": {
    builtWith: [{ tool: "esp32" }, { tool: "postgres" }],
    asIs: "Patients on scheduled medication adhered only 30% of the time, and missed doses went unnoticed.",
    toBe: "The dispenser releases each dose on time and reports every event to a caregiver dashboard — adherence 30% → 95%, missed doses down 60%.",
    steps: [
      { label: "Dose time", tool: "schedule", note: "RTC timing" },
      { label: "Dispense", tool: "motor", note: "Stepper motor" },
      { label: "Device", tool: "esp32", note: "LVGL touch UI" },
      { label: "Send event", tool: "api", note: "HTTP JSON" },
      { label: "Store history", tool: "postgres", note: "PostgreSQL" },
      { label: "Caregiver view", tool: "dashboard" },
    ],
    error: { at: 2, steps: [{ label: "Missed dose flagged", tool: "alert" }] },
  },
};
