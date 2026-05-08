# 🚀 Maxsas AI Admin Dashboard

A stunning, production-grade SaaS Admin Dashboard built for the Maxsas AI platform — featuring GSAP animations, real-time analytics, and a premium dark-mode UI.

---

## ✨ Features

### Core Modules
| Module | Description |
|--------|-------------|
| **Dashboard Overview** | KPI stats, revenue charts, call volume, live activity feed, tenant overview |
| **Calls & Leads** | Sortable, searchable, paginated table with status badges and score indicators |
| **Tenant Management** | 3D-tilt tenant cards with usage progress bars and plan badges |
| **Analytics** | Area charts (revenue + call volume) with custom tooltips |
| **AI Agents** | Monitor deployed voice agents — status, accuracy, and call counts |
| **Users** | Manage platform users, roles, and tenant assignments |

### Design Highlights
- 🌑 **Deep dark theme** — `#080c18` base with glassmorphism panels
- ✨ **GSAP animations** — Page-load stagger, counter animation, 3D card tilt, sidebar spring-collapse
- 📊 **Live charts** — Recharts area chart + bar chart with gradient fills
- 🔴 **Live activity feed** — New events auto-populate every 8 seconds
- 💎 **Glassmorphism sidebar** — Collapsible with spring physics, active route indicator
- 🕐 **Real-time clock** in the topbar
- 🔔 **Notifications dropdown** with badge counter
- 📱 **Responsive** — Works on all screen sizes

---

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16 (App Router)** | Framework with server/client components |
| **TypeScript** | Full type safety |
| **Tailwind CSS v4** | Utility-first styling |
| **GSAP** | Professional-grade animations |
| **Recharts** | Chart library (area + bar charts) |
| **Lucide React** | Icon set |
| **Google Fonts** | Inter + Space Grotesk typography |

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ (tested on v22.20.0)
- npm v9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/maxsas-dashboard.git
cd maxsas-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/dashboard` automatically.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (fonts, metadata)
│   ├── globals.css             # Global CSS — design tokens, utilities
│   ├── page.tsx                # Root → redirects to /dashboard
│   └── dashboard/
│       ├── page.tsx            # 🏠 Main dashboard overview
│       ├── calls/page.tsx      # 📞 Calls & Leads table
│       ├── tenants/page.tsx    # 🏢 Tenant management
│       ├── analytics/page.tsx  # 📈 Analytics charts
│       ├── agents/page.tsx     # 🤖 AI Agents monitor
│       ├── users/page.tsx      # 👥 Users management
│       ├── notifications/page.tsx
│       ├── settings/page.tsx
│       └── help/page.tsx
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx         # Collapsible animated sidebar
│   │   ├── TopBar.tsx          # Top navigation bar
│   │   └── DashboardShell.tsx  # Layout wrapper
│   └── dashboard/
│       ├── StatsCards.tsx      # KPI stat cards with GSAP counters
│       ├── CallsTable.tsx      # Calls + Leads tabbed table
│       ├── TenantCards.tsx     # Tenant overview grid with 3D tilt
│       ├── RevenueChart.tsx    # Revenue area + call volume bar chart
│       └── ActivityFeed.tsx    # Live activity feed
└── lib/
    └── mock-data.ts            # Rich mock data (calls, leads, tenants, stats)
```

---

## 🎨 Design System

### Color Palette
```css
--bg-base:         #080c18   /* Deep navy background */
--bg-card:         #0f1a2e   /* Card surfaces */
--accent-cyan:     #00d4ff   /* Primary accent */
--accent-violet:   #7c3aed   /* Secondary accent */
--accent-emerald:  #10b981   /* Success / active */
--accent-amber:    #f59e0b   /* Warning / pending */
--accent-rose:     #f43f5e   /* Danger / failed */
```

### Typography
- **Headings**: Space Grotesk (600–700 weight)
- **Body**: Inter (400–600 weight)

---

## 🎥 Animations (GSAP)

| Animation | Trigger | Details |
|-----------|---------|---------|
| Sidebar entrance | Mount | Slides in from left, `x: -80 → 0` |
| Nav items stagger | Mount | Cascade `x: -30 → 0` with 60ms stagger |
| Sidebar collapse | Toggle | Spring-physics width `260 → 68px` |
| Stats cards | Mount | `y: 40 → 0`, `scale: 0.95 → 1`, `back.out` |
| Number counters | Mount | `0 → target` over 2s, `power2.out` |
| Tenant card tilt | Hover | `rotateX/Y ±3°`, `scale: 1.02` |
| Table rows | Load/filter | Stagger `y: 10 → 0`, `opacity: 0 → 1` |
| TopBar | Mount | Slides in from top |
| Activity items | Mount | Stagger `x: 20 → 0` |
| Live feed | Every 8s | New item slides in with highlight flash |

---

## 📸 Screenshots

### Dashboard Overview
![Dashboard Overview](./screenshots/dashboard.png)

### Calls & Leads Table
![Calls Table](./screenshots/calls.png)

### Tenant Management
![Tenants](./screenshots/tenants.png)

---

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Self-hosted
```bash
npm run build
npm start
# Runs on port 3000 by default
```

---

## 📝 Notes

- All data is **mock data** (`src/lib/mock-data.ts`) — replace with real API calls
- The live activity feed simulates real-time events on an 8-second interval
- GSAP is used with the **free tier** — no GSAP Club plugins required
- The Recharts library handles chart rendering (fully SSR-compatible with `"use client"`)

---

## 👨‍💻 Author

Built by **Ashish** for the Maxsas AI Frontend Engineering evaluation.

> *"Make the coolest one ever made."* ✅

---

## 📄 License

MIT — free to use, modify, and deploy.
