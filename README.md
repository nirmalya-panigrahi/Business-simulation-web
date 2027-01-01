# Quarterly Tycoon

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-222222?logo=github&logoColor=white)

An advanced, turn-based business simulation game and financial modeling engine built as a client-side React + TypeScript application. Manage pricing, R&D, production capacity, workforce morale, supply chain hedging, ESG, and capital structure across quarterly rounds to maximize stock valuation.

---

## Features

- **Object-Oriented Simulation Engine (`src/gameEngine.ts`)**: Models competing companies (`Company`, `Market`, `MacroEnvironment`, and `GameEngine`) with discrete quarterly turn resolution.
- **Progressive Disclosure by Round**:
  - **Round 1 — The Basics**: Demand, production, and core financials (static macro baseline).
  - **Round 2 — Macro & Capital**: Dynamic inflation, interest rate fluctuations, debt actions, and emergency loan mechanics.
  - **Round 3 — Internal Optimization**: HR, employee morale, productivity, and Lean/TQM initiatives.
  - **Round 4+ — Global Enterprise**: ESG/carbon tax impacts, raw material procurement (spot vs. forward contracts), and global expansion.
- **C-Suite Role Inputs & Auto-Pilot**: Grouped decisions for CMO (marketing/pricing/R&D), COO (production/capacity/wages/TQM), and CFO (debt/equity/dividends) with automation toggles (`auto_staff`, `auto_procure`, `auto_refinance`).
- **Diagnostic Reporting**: Plain-English alerts (Red / Yellow / Green) flagging under-utilization, labor crises, emergency loans, and uncompetitive pricing alongside JSON report inspection.
- **Dual Visual Themes**: Switch instantly between the paper-like **Sketch / Drafting Ledger** theme and the classic dark **Cyber Terminal** theme (persisted in `localStorage` under `tycoon-theme`).
- **Interactive Sandbox & Config**: Inspect and tune `GameConfig` parameters live and export simulation output as JSON.

---

## Architecture

```mermaid
flowchart TD
    UI[App.tsx<br/>Tab Router & Theme Switcher]
    UI --> D[DashboardView<br/>Headlines, Charts & Diagnostics]
    UI --> R[RdView<br/>R&D Specs & Product Strategy]
    UI --> O[OperationsView<br/>Capacity, TQM & Procurement]
    UI --> H[HrView<br/>Wages, Morale & Staffing]
    UI --> F[FinanceView<br/>Statements, Debt & Dividends]

    UI -->|CompanyDecisions + GameConfig| GE[GameEngine<br/>src/gameEngine.ts]
    GE --> ME[MacroEnvironment<br/>Inflation, Rates & Market Events]
    GE --> MK[Market<br/>Demand, Share & Competition]
    GE --> CO[Company<br/>Operations, HR, ESG & GAAP Reports]
    GE -->|FinancialReport + DiagnosticReport| UI
    UI -->|tycoon-theme| LS[(localStorage)]
```

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # Automated GitHub Pages workflow
├── public/
│   └── favicon.svg                # Vector app icon
├── src/
│   ├── assets/images/             # Paper-sketch illustrations (ES-imported)
│   ├── components/
│   │   ├── DashboardView.tsx      # Quarterly Observer, KPIs & SVG trend curves
│   │   ├── RdView.tsx             # R&D & product positioning controls
│   │   ├── OperationsView.tsx     # Production, capacity & Lean/TQM controls
│   │   ├── HrView.tsx             # Workforce, wages & morale controls
│   │   └── FinanceView.tsx        # Capital structure, debt & financial statements
│   ├── App.tsx                    # Main shell, tab bar, modals & theme toggle
│   ├── gameEngine.ts              # Core simulation engine & test run helper
│   ├── index.css                  # Tailwind CSS v4 styles & theme utilities
│   ├── main.tsx                   # React root mount
│   └── vite-env.d.ts              # Vite client & asset module types
├── .env.example                   # Environment template (no secrets committed)
├── index.html                     # HTML entry point with favicon & OG metadata
├── package.json                   # Scripts and dependencies
└── vite.config.ts                 # Dynamic GitHub Pages base path config
```

---

## Local Development

### Prerequisites

- **Node.js** 22 (matches the CI workflow)
- **npm**

### Setup & Commands

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. (Optional) Copy environment template if needed for your hosting setup
cp .env.example .env.local

# 3. Start the local dev server (http://localhost:3000)
npm run dev

# 4. Type-check
npm run lint

# 5. Build for production (outputs to dist/)
npm run build

# 6. Preview the production build locally
npm run preview
```

> **Note on Environment Hygiene:** Never place private keys or secrets in `VITE_*` variables. `.env*` files are ignored by `.gitignore`, while `.env.example` stays tracked as a safe template.

---

## GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml` to build and deploy `dist/` to GitHub Pages on every push to `main` (or via manual `workflow_dispatch`).

### Base Path Configuration

`vite.config.ts` sets `base` automatically for production builds:

- **In GitHub Actions**: Uses `process.env.GITHUB_REPOSITORY` so `base` always matches your exact GitHub repository folder name (`/<repo-name>/`).
- **Local `npm run build`**: Falls back to `'/quarterly-tycoon/'`.
- **Local `npm run dev`**: Uses `'/'`.

If you host under a custom domain or a different subfolder locally, override `base` directly in `vite.config.ts`.

### One-Time Repository Setup

1. Push this project to your GitHub repository on the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Trigger a push to `main` (or run **Deploy to GitHub Pages** manually from the **Actions** tab).
