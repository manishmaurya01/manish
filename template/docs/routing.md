# Routing guide

Routing is defined in `src/App.jsx` with React Router v7 (BrowserRouter API).

## Areas

| Area | Layout | Example paths |
| --- | --- | --- |
| Public site | `PublicLayout` | `/` |
| Authentication | standalone | `/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`, `/lock-screen` |
| Error screens | standalone | `/404`, `/500` |
| Admin | `AdminLayout` | `/dashboard`, `/apps/chat`, `/users`, `/ecommerce/products`, `/finance/invoices`, `/projects`, `/ui/buttons`, `/profile` |

`AdminLayout` is repeated per section so each group can have its own index
route. All admin sections share the same shell, breadcrumbs and page transition.

`/transactions` redirects to `/finance/transactions` for bookmarks from the
original starter. Anything unmatched renders the 404 screen.

## Navigation as data

`src/data/navigation.js` exports:

- `navigationGroups` — sidebar groups and links
- `searchIndex` — flattened links used by the command palette
- `pageTitles` — title and breadcrumb labels
- `getBreadcrumbs(pathname)` — builds the breadcrumb trail

Adding a page:

1. Create the component under the matching folder in `src/pages/`.
2. Add a `<Route>` in `src/App.jsx`.
3. Add the link and title in `src/data/navigation.js`.
4. Add page-specific CSS in `src/styles/pages.css` if needed.

## Command palette

`CommandPalette.jsx` uses `searchIndex` and `useTransition` to filter results.
It opens with `⌘/Ctrl + K`; `⌘/Ctrl + J` toggles the theme customizer. Both
shortcuts are registered in `AdminLayout`.

## Breadcrumbs and scroll

`AdminLayout` derives breadcrumbs from the current pathname, resets scroll on
navigation and keys the `.page-enter` wrapper by `location.pathname` so each
page gets the entry animation. The animation is disabled by the shared
`prefers-reduced-motion` rule.

## Deployment note

These are pretty URLs using `BrowserRouter`. Your host must rewrite unknown
paths to `index.html` (a Vercel `vercel.json` rewrite or the equivalent on your
platform). Without that rewrite, deep links such as `/finance/invoices` will
404 on a hard refresh.
