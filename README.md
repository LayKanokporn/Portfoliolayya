# Portfolio - Kanokporn (Lay) Hudsree

![Next.js](https://img.shields.io/badge/Next.js_15-000000?logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-06b6d4?logo=tailwindcss&logoColor=white) ![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

Personal portfolio of an ERP Developer and Automation Engineer: SAP S/4HANA, UiPath, Power Platform, and Python/computer-vision side projects. Every project card has a "View details" modal that shows the end-to-end flow and the tools used.

**Live:** https://portfolio-lay-ya-alpha.vercel.app/

## What is in it

| Route | Content |
|---|---|
| `/` | Home: intro, skills grouped by category, featured work |
| `/projects` | 20+ projects: SAP/RPA automation at enterprise scale, CV/IoT builds, LINE chatbots |
| `/approach` | How I deliver: an SDLC lifecycle from discovery to handover, with logging and audit trail as defaults |
| `/about-me`, `/resume` | Background, experience, downloadable resume |

Selected projects: BG Alert Automation (SAP), Payment Advice with OCR, Market Rate Maintenance (THOR and SOFR), Float Earned Report (OCR + LLM to SAP CSV), Mass Sales Order Automation, Multi-Source Inventory Sync (HMAC API), Sunrise LINE Bots Suite, Traffic Detection (YOLOv5 + OCR + GPS).

## Tech stack

- Next.js 15 (App Router, Turbopack dev) and React 19
- TypeScript, Tailwind CSS 4
- Framer Motion for animation, SweetAlert2 for dialogs
- Vercel for hosting, with Speed Insights

## Run locally

```bash
npm install
cp .env.example .env.local   # set DOC_PASSCODE
npm run dev                  # http://localhost:3000
npm run build                # production build
```

## Design notes

- **Project data is typed and centralised** in `src/data/`, so adding a project is one object, not a new page.
- **Gated documents.** Some project write-ups are shared only on request. They are served through `/api/docs/[slug]`, which checks a passcode from the `DOC_PASSCODE` environment variable and returns `401` with no file bytes otherwise. The files are not in this repository.
- **Branch flow.** Pushes to `Lay` are merged into `main` by a GitHub Action (`.github/workflows/auto-merge.yml`).

## Contact

GitHub: [@LayKanokporn](https://github.com/LayKanokporn)
