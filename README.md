# Gropto Foundation Digital Platform

> **Official Website, Centralized Admin Panel & Integrated CRM**  
> Built strictly in accordance with **PRD Final v2.0 (4 November 2026)**  
> Domain: [https://groptofoundation.org/](https://groptofoundation.org/)  
> Brand Primary Color: `#EB5425` (Gropto Orange)

---

## 🌟 Key Features & Implementation Highlights

### 1. Trust-First Public Website (PRD Section 4 & 7)
- **14-Section Home Page** adhering to pattern references and refined for Gropto Foundation:
  - Trust Strip with verifiable credibility indicators (hidden/disabled until verified)
  - Sticky header with location switcher, bilingual toggle (EN/HI), and sticky `#EB5425` **Donate** CTA
  - Hero section with floating stat chips ("100% Server Verified", "3.8 Lakh+ Nutri-Meals")
  - 4 Verifiable Impact Counters with evidence sources and reporting periods
  - Focus Area Programme cards carousel / grid
  - Live Campaigns with progress bars calculated strictly from verified donations
  - Continuous institutional partner logo marquee (pauses on hover, reduced-motion friendly)
  - Leadership team showcase
  - "Volunteer / Fellowship" and "Celebrate with Us / Sponsor a Meal" get-involved banners
  - Admin-curated testimonials with source tags
  - Curated on-ground social cards (no fragile scraping)
  - Dark charcoal footer with legal links, grievance desk, and floating WhatsApp trigger
- **Dynamic CMS City Chapters** (`/locations/[slug]`):
  - Pre-configured for Delhi NCR (HQ), Mumbai, Bengaluru, Lucknow, and Jaipur.
  - Adding a new city requires zero code changes.

### 2. Campaigns, Donations & Financial Integrity (PRD Section 9)
- **3-Step Mobile-First Donation Flow** (`/donate`):
  - Step 1: Select cause/campaign & amount presets (₹500, ₹1000, ₹2500, ₹5000) or custom
  - Step 2: Donor details (Name, Email, Phone, PAN, Address, Citizen consent)
  - Step 3: Server-side encrypted checkout & instant verifiable e-receipt
- **Zero Client Calculation Trust:**  
  $$\text{Raised Amount} = \sum(\text{Verified Successful Donations}) - \sum(\text{Approved Refunds})$$
- **Maker/Checker Offline Donations:** Manual gifts (cheque, wire, cash) require admin proof and sign-off.
- **Refund Management:** Strict refund lifecycle with mandatory reason capture and audit logging.

### 3. Tamper-Proof Certificate Verification (PRD Section 10)
- **Non-Sequential Tokens:** Cryptographically unique public tokens (e.g., `GRP-CRT-8842-9901`).
- **Public Verification Endpoint:** (`/verify` & `/verify/[token]`) displays recipient name, role, programme, verified hours, and status (`ISSUED` vs. `REVOKED` with notice).

### 4. Integrated CRM & Lead Pipeline (PRD Section 13)
- **Unified Contact 360°:** Auto-links donors, volunteers, CSR partners, and general inquiries.
- **Kanban Lead Pipeline:** Stages: `NEW` → `ASSIGNED` → `CONTACTED` → `QUALIFIED` → `PROPOSAL` → `CONVERTED` (and `CLOSED_LOST`).
- **Activity & Task Tracking:** Automatic logging of donation events, volunteer signups, and follow-ups.

### 5. Centralized Admin Panel with 5 Role Profiles (PRD Section 15)

| Role Profile | Default Test Email | Default Password | Permitted Functional Scope |
|---|---|---|---|
| **Super Admin** | `admin@groptofoundation.org` | `GroptoAdmin@2026` | Full platform access, users, settings, audit trail, integrations. |
| **Operations Admin** | `operations@groptofoundation.org` | `GroptoAdmin@2026` | Programmes, projects, events, attendance, impact indicators. |
| **Content & Web Manager** | `content@groptofoundation.org` | `GroptoAdmin@2026` | Pages, blog, gallery, media, SEO (zero payment/refund access). |
| **Fundraising & Finance** | `finance@groptofoundation.org` | `GroptoAdmin@2026` | Campaigns, offline gifts, reconciliation, refunds, CSV exports. |
| **CRM, Volunteer & CSR** | `crm@groptofoundation.org` | `GroptoAdmin@2026` | Inquiries, contacts, Kanban pipeline, volunteer certificates. |

---

## 🛠️ Technology Stack

- **Framework:** Next.js 14+ (App Router, Server Components & Route Handlers)
- **Styling:** Tailwind CSS with Gropto Orange (`#EB5425`), Lucide Icons
- **Database & ORM:** Prisma ORM with SQLite (`dev.db`) — seamlessly portable to PostgreSQL
- **Security:** Argon2/bcrypt password hashing, JWT sessions, HTTP-only cookies, parameterized database queries, immutable audit logs
- **Interactions:** Canvas-confetti for celebrations, QR token generator

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database & Seed Initial Data
```bash
npx prisma db push
node scripts/seed.mjs
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Run Production Build
```bash
npm run build
npm run start
```

### 5. Run Verification Suite
```bash
node scripts/test-server.mjs
```

---

## 📂 Project Structure

```
├── prisma/
│   └── schema.prisma        # 18 relational models (Users, Donations, Campaigns, CRM, Certificates)
├── scripts/
│   ├── seed.mjs             # Comprehensive seed script (5 admin users, programmes, verified donations)
│   └── test-server.mjs      # Server verification suite
├── src/
│   ├── app/
│   │   ├── (public)/        # Home, About, Programmes, Campaigns, Donate, Celebrate, Locations, Impact, Volunteer, Verify, CSR, Contact, Legal
│   │   ├── admin/           # Dashboard, Donations, Campaigns, CRM, Volunteers, Certificates, CMS, Users, Audit, Settings
│   │   └── api/             # Auth, Donations, Certificates, Forms, and Admin REST endpoints
│   ├── components/          # Navbar, Footer, TrustStrip, FloatingWidgets, AdminSidebar
│   └── lib/                 # Prisma singleton, Auth/JWT helpers, Audit logger, Utilities
└── package.json
```

---
*Gropto Foundation Platform — Built with radical transparency.*

