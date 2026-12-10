import { NextResponse } from "next/server";

// Personal API — `curl portfolio-kanokporn.vercel.app/api/resume`
const RESUME = {
  meta: {
    hello: "You found the API. That's exactly the curiosity I hire for in a teammate.",
    pdf: "https://portfolio-kanokporn.vercel.app/resume.pdf",
    website: "https://portfolio-kanokporn.vercel.app",
    updated: "2026-07-03",
  },
  name: "Kanokporn Hudsree",
  nickname: "Lay",
  title: "AI Automation Specialist — RPA, SAP S/4HANA & Workflow Orchestration",
  location: "Bangkok, Thailand",
  email: "laybabaka@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/laykanokporn",
    github: "https://github.com/LayKanokporn",
  },
  summary:
    "Building production workflows with Python, SQL, and workflow orchestration. Delivers reporting, document processing, and business automation across enterprise and self-built systems — 83% ops cut, 0 silent failures over 16+ weeks in production, p95 < 1.5s. Spec-first workflow with pre-mortem analysis before every go-live.",
  experience: [
    {
      role: "ERP Developer & Automation Engineer",
      company: "AIS (Advanced Info Service)",
      period: "Sep 2025 – Present",
      highlights: [
        "7 SAP S/4HANA and RPA automation projects across Finance, Procurement, Sales — requirements through UAT to rollout, zero post-deploy silent failures",
        "Payment Advice pipeline: Outlook → AI Builder OCR (≥85% confidence gate) → SAP validation → per-beneficiary distribution, SOX-grade audit trail",
        "OB83 THOR/SOFR reference-rate redesign — IBOR-transition compliant",
      ],
      stack: ["UiPath", "SAP S/4HANA", "SAP Build", "Power Automate", "AI Builder OCR", "Power Apps", "SQL"],
    },
    {
      role: "Software Engineer",
      company: "PTT Digital Solutions",
      period: "Jan 2025 – Aug 2025",
      highlights: [
        "AI Code Assistant for QA — +75% QA productivity, 5–20% release-cycle cost reduction, presented at company-wide YOU&AI showcase",
        "YOLOv5 + OCR + GPS industrial traffic detection — 92.5% accuracy",
      ],
      stack: ["Python", "LLM Tools", "YOLOv5", "OpenCV", "EasyOCR", "REST API", "PostgreSQL"],
    },
    {
      role: "RPA Developer",
      company: "PTT Digital Solutions",
      period: "Aug 2024 – Dec 2024",
      highlights: [
        "Blue Prism automation for E-Commerce and ERP processes",
        "TikTok Shop API integration with HMAC auth — zero overselling incidents",
      ],
      stack: ["Blue Prism", "Python", "SAP GUI", "REST API"],
    },
  ],
  skills: {
    enterprise: ["SAP S/4HANA", "SAP Build Process Automation", "SAP BTP", "SAP Document AI", "OData / BAPI"],
    rpa: ["UiPath", "Blue Prism", "Power Automate", "Power Apps", "AI Builder OCR", "Google Apps Script"],
    aiAugmented: ["Problem Framing", "Pre-mortem Analysis", "Spec-first Workflow", "Prompt Engineering", "Claude API"],
    programming: ["Python", "C#", "JavaScript / TypeScript", "SQL", "PostgreSQL", "PowerShell"],
    documentIntelligence: ["AI Builder OCR", "Azure Document Intelligence", "Tesseract", "Computer Vision (YOLO, OpenCV)"],
  },
  education: {
    degree: "B.Eng. Computer & Robotics Engineering",
    school: "Bangkok University",
    period: "2020 – 2024",
    gpa: "3.53 / 4.00 — First-Class Honors · Faculty Award (Senior Project)",
  },
  certifications: [
    "SAP AI-Agentic Tour Bangkok — Joule Agent & Skill on SAP Build (Mark9 × SAP, 2026)",
    "SAP Adoption Lab: Intelligent Document Processing — AI Core + Document AI (2026)",
    "SAP Build Process Automation Workshop (2026)",
    "UiPath RPA Developer Foundation (2023)",
    "Blue Prism Developer Certification (2023)",
    "Python for Automation & Data Science — Coursera (2022)",
  ],
  hiring: {
    openTo: ["Automation Specialist", "AI Automation Engineer", "RPA Developer", "SAP / ERP Automation"],
    workStyle: "Hybrid / on-site / relocation",
    responseTime: "Within 24 hours",
    contact: "mailto:laybabaka@gmail.com",
  },
};

export async function GET() {
  return NextResponse.json(RESUME, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
