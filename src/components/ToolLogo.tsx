import React from "react";
import {
  SiSap, SiUipath, SiPython, SiLine, SiGoogleappsscript, SiGooglesheets, SiPostgresql,
  SiOpencv, SiRoboflow, SiTiktok, SiShopee, SiEspressif, SiTypescript,
} from "react-icons/si";
import {
  FiUser, FiMail, FiFolder, FiFileText, FiBell, FiClock, FiDatabase, FiGlobe, FiCpu,
  FiMapPin, FiCamera, FiLock, FiGitPullRequest, FiShield, FiSettings, FiMonitor,
  FiAlertTriangle, FiRepeat, FiFilter, FiCheckCircle, FiCode,
} from "react-icons/fi";
import { BluePrismLogo, PowerAppsLogo } from "@/components/BrandLogos";

/** Every tool/system a flow step can show. Adding a key here forces a logo below. */
export type ToolKey =
  | "sap" | "sapbuild" | "uipath" | "blueprism" | "powerautomate" | "powerapps" | "aibuilder"
  | "outlook" | "excel" | "sharepoint" | "teams" | "powershell"
  | "python" | "line" | "gas" | "sheets" | "postgres" | "opencv" | "roboflow" | "yolo"
  | "tiktok" | "shopee" | "esp32" | "typescript" | "csharp" | "llm" | "api" | "hmac"
  | "gps" | "camera" | "user" | "mail" | "folder" | "log" | "alert" | "schedule" | "db"
  | "web" | "pr" | "shield" | "motor" | "dashboard" | "error" | "retry" | "filter" | "check" | "csv" | "loop";

/**
 * Simple Icons dropped the Microsoft marks, so Office/Power tools without an
 * existing brand SVG are drawn as small lettered tiles in the product colour.
 */
function Tile({ bg, text, size = 9 }: { bg: string; text: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="5" fill={bg} />
      <text x="12" y="12" dy="0.35em" textAnchor="middle" fontSize={size} fontWeight="600" fill="#fff"
        fontFamily="Inter, system-ui, sans-serif">{text}</text>
    </svg>
  );
}

/** Grey glyphs take the theme text colour instead of a fixed hex. */
const NEUTRAL = "";

const BRAND: Record<ToolKey, { node: React.ReactNode; color: string }> = {
  sap:           { node: <SiSap />,               color: "#0a6ed1" },
  sapbuild:      { node: <SiSap />,               color: "#0a6ed1" },
  uipath:        { node: <SiUipath />,            color: "#fa4616" },
  blueprism:     { node: <BluePrismLogo className="w-full h-full" />, color: "#0f5ba7" },
  powerautomate: { node: <Tile bg="#0066ff" text="PA" />, color: "#0066ff" },
  powerapps:     { node: <PowerAppsLogo className="w-full h-full" />, color: "#742774" },
  aibuilder:     { node: <Tile bg="#742774" text="AI" />, color: "#742774" },
  outlook:       { node: <Tile bg="#0078d4" text="O" size={12} />, color: "#0078d4" },
  excel:         { node: <Tile bg="#107c41" text="X" size={12} />, color: "#107c41" },
  sharepoint:    { node: <Tile bg="#038387" text="S" size={12} />, color: "#038387" },
  teams:         { node: <Tile bg="#5059c9" text="T" size={12} />, color: "#5059c9" },
  powershell:    { node: <Tile bg="#012456" text=">_" />, color: "#012456" },
  csharp:        { node: <Tile bg="#68217a" text="C#" />, color: "#68217a" },
  yolo:          { node: <Tile bg="#0b3d91" text="YOLO" size={6.5} />, color: "#0b3d91" },
  python:        { node: <SiPython />,            color: "#3776ab" },
  line:          { node: <SiLine />,              color: "#06c755" },
  gas:           { node: <SiGoogleappsscript />,  color: "#4285f4" },
  sheets:        { node: <SiGooglesheets />,      color: "#0f9d58" },
  postgres:      { node: <SiPostgresql />,        color: "#336791" },
  opencv:        { node: <SiOpencv />,            color: "#5c3ee8" },
  roboflow:      { node: <SiRoboflow />,          color: "#6706ce" },
  tiktok:        { node: <SiTiktok />,            color: "#111827" },
  shopee:        { node: <SiShopee />,            color: "#ee4d2d" },
  esp32:         { node: <SiEspressif />,         color: "#e7352c" },
  typescript:    { node: <SiTypescript />,        color: "#3178c6" },
  llm:           { node: <FiCpu />,               color: "#7c3aed" },
  api:           { node: <FiCode />,              color: "#1a56db" },
  hmac:          { node: <FiLock />,              color: "#1a56db" },
  gps:           { node: <FiMapPin />,            color: "#0891b2" },
  camera:        { node: <FiCamera />,            color: NEUTRAL },
  user:          { node: <FiUser />,              color: NEUTRAL },
  mail:          { node: <FiMail />,              color: "#0078d4" },
  folder:        { node: <FiFolder />,            color: "#d97706" },
  log:           { node: <FiFileText />,          color: NEUTRAL },
  alert:         { node: <FiBell />,              color: "#d97706" },
  schedule:      { node: <FiClock />,             color: "#1a56db" },
  db:            { node: <FiDatabase />,          color: "#336791" },
  web:           { node: <FiGlobe />,             color: "#1a56db" },
  pr:            { node: <FiGitPullRequest />,    color: NEUTRAL },
  shield:        { node: <FiShield />,            color: "#059669" },
  motor:         { node: <FiSettings />,          color: NEUTRAL },
  dashboard:     { node: <FiMonitor />,           color: "#1a56db" },
  error:         { node: <FiAlertTriangle />,     color: "#b91c1c" },
  retry:         { node: <FiRepeat />,            color: "#b91c1c" },
  filter:        { node: <FiFilter />,            color: "#1a56db" },
  check:         { node: <FiCheckCircle />,       color: "#059669" },
  csv:           { node: <FiFileText />,          color: "#107c41" },
  loop:          { node: <FiRepeat />,            color: "#1a56db" },
};

/** Display names for the "Built with" chips. */
export const TOOL_NAME: Partial<Record<ToolKey, string>> = {
  sapbuild: "SAP Build", uipath: "UiPath", blueprism: "Blue Prism", powerautomate: "Power Automate", aibuilder: "AI Builder",
  powershell: "PowerShell", gas: "Apps Script", line: "LINE", python: "Python", sap: "SAP",
  llm: "LLM", yolo: "YOLOv5", roboflow: "Roboflow", esp32: "ESP32", postgres: "PostgreSQL",
};

export function ToolLogo({ tool, className = "" }: { tool: ToolKey; className?: string }) {
  const { node, color } = BRAND[tool];
  return (
    <span
      className={`inline-flex items-center justify-center ${color ? "" : "text-[#374151] dark:text-[#cbd5e1]"} ${className}`}
      style={color ? { color } : undefined}
      aria-hidden="true"
    >
      {node}
    </span>
  );
}

/** Logo + name chips for the platform(s) a project is built on. */
export function BuiltWithChips({
  items,
  size = "sm",
}: {
  items: { tool: ToolKey; label?: string }[];
  size?: "sm" | "md";
}) {
  const pad = size === "md" ? "px-2 py-1 text-[11px] gap-1.5" : "px-1.5 py-0.5 text-[10px] gap-1";
  const icon = size === "md" ? "w-4 h-4 text-[16px]" : "w-3.5 h-3.5 text-[14px]";
  return (
    <>
      {items.map((it) => (
        <span
          key={it.tool}
          className={`inline-flex items-center ${pad} rounded-md font-medium bg-white/95 dark:bg-[#0f172a]/95 text-[#111827] dark:text-[#f1f5f9] border border-[#e5e7eb] dark:border-[#334155] shadow-sm backdrop-blur-sm`}
        >
          <ToolLogo tool={it.tool} className={icon} />
          {it.label ?? TOOL_NAME[it.tool] ?? it.tool}
        </span>
      ))}
    </>
  );
}
