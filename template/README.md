# NEXORA

A premium React admin template with five dashboards, a full page library, a
working theme customizer and a separate public marketing site.

NEXORA is a front-end starter: every screen uses local demo data and every
interaction is simulated in the browser. There is no backend, no authentication
service and no payment processing to configure.

## At a glance

| Area | What is included |
| --- | --- |
| Dashboards | Overview, Ecommerce, CRM, Finance, Project Management |
| Applications | Chat, Email, Compose, Calendar, Kanban, To-do, Files, Contacts, Notes, Tickets |
| Management | Users, User Profile, Add User, Roles & Permissions |
| Commerce | Products, Add Product, Categories, Orders, Customers, Inventory |
| Finance | Transactions, Payments, Invoices, Expenses, Reports |
| Projects | Project List, Task Board, Team Members, Project Calendar |
| UI library | 13 component and pattern demos |
| Utility | Profile, Settings, Notifications, Help Center, Pricing, FAQ, Blank |
| Auth & errors | Login, Register, Forgot, Reset, Verify, Lock Screen, 404, 500 |
| Public site | Landing page at `/` with its own layout |

In total there are **64 page components** and **20+ reusable components and
layout pieces**.

## Requirements

- Node.js 20.19+ or 22.12+ (Vite 8 requirement)
- npm 10+

## Installation

```bash
git clone <your-repository-url> nexora
cd nexora
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

- `/` — public marketing site
- `/dashboard` — admin overview (the rest of the admin lives under the sidebar)

Useful commands:

```bash
npm run dev       # start the development server
npm run build     # production build into dist/
npm run preview   # preview the production build
npm run lint      # run Oxlint
```

## Project structure

```text
src/
├── main.jsx                 # ThemeProvider, App and global ToastViewport
├── App.jsx                  # public / auth / admin route tree
├── index.css                # stylesheet entry point
├── components/
│   ├── layout/              # Sidebar, Topbar, CommandPalette, ThemeCustomizer
│   ├── ui/                  # Buttons, badges, cards, tables, overlays, toasts…
│   ├── charts/              # ChartCard, DonutCard, Chart.js registration
│   └── auth/                # Shared authentication shell
├── context/ThemeContext.jsx # theme settings + localStorage persistence
├── data/                    # navigation and demo datasets (plain JS)
├── layouts/                 # PublicLayout and AdminLayout
├── pages/                   # one folder per page group
├── styles/                  # tokens, primitives, admin shell, pages, auth, landing
└── utils/                   # cx() and the external toast store
```

Legacy capitalized folders (`src/Pages`, `src/Components`) came from the
original starter and are not imported by the current route tree. They are left
in place so nothing is lost; remove them once you no longer need the reference.

## Theming

All colours, radii, shadows and type scales live in
`src/styles/variables.css`. Light and dark values are separated by
`[data-theme="dark"]`.

The customizer (paintbrush icon in the topbar, or `⌘/Ctrl + J`) controls:

- mode: light / dark / system
- accent colour (six presets)
- sidebar collapsed and left/right position
- fluid or boxed content width
- small / medium / large font size
- reset to defaults

Settings are stored under the `nexora-theme` localStorage key and applied to
`<html>` through `data-theme`, `data-font-size` and `--primary`. See
[docs/theming.md](docs/theming.md).

## Routing

Routing uses React Router with three distinct areas:

- `PublicLayout` wraps `/`.
- Auth and error screens are standalone full-page routes.
- `AdminLayout` wraps every admin section and provides breadcrumbs, the
  command menu, mobile drawer and page transitions.

Navigation, titles and breadcrumbs are declared in `src/data/navigation.js`,
which is also the source for the `⌘/Ctrl + K` command palette. See
[docs/routing.md](docs/routing.md).

## Charts

Chart.js modules are registered once in
`src/components/charts/chartSetup.js`. Use `ChartCard` for line/bar/radar and
`DonutCard` for doughnut summaries; shared palettes and axis helpers are
exported from `ChartCard`. See [docs/charts.md](docs/charts.md).

## Data

No page talks to a server. Demo records live in:

- `src/data/dashboardData.js` — dashboard metrics and chart series
- `src/data/appData.js` — users, products, orders, tasks, notifications, FAQs…
- `src/data/navigation.js` — navigation and labels

Replace those modules with API calls (or hook them into React Query / SWR) and
the existing pages will render real data without structural changes. See
[docs/data.md](docs/data.md).

## Toasts

Import the store anywhere, including outside React components:

```jsx
import { showToast } from "./utils/toast";

showToast.success("Saved", { description: "Your changes were stored." });
showToast.error("Upload failed");
const id = showToast.loading("Uploading…");
showToast.update(id, "success", "Upload complete");
showToast.promise(saveRequest(), {
  loading: "Saving…",
  success: "Saved",
  error: "Could not save",
});
```

Positions and dismissal are handled by the single `ToastViewport` mounted in
`main.jsx`.

## Accessibility notes

Semantic landmarks, labelled controls, visible focus rings, keyboard-dismissed
overlays, `aria-*` state on tabs/accordions and a reduced-motion media query
are included. All interactions should still be checked with your own
accessibility tooling before release.

## Licensing

`LICENSE.md` is a placeholder. Pricing and plan names shown in the UI are demo
content, not legal terms. Replace them and define real redistribution rights
before selling or distributing a product built from this template.

See [CHANGELOG.md](CHANGELOG.md) for the version history.
