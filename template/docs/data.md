# Demo data guide

NEXORA ships with static demo data so every screen works immediately after
`npm install`. No page performs a network request.

## Files

| File | Contents |
| --- | --- |
| `src/data/navigation.js` | Sidebar groups, search index, page titles, breadcrumbs |
| `src/data/dashboardData.js` | KPI series, monthly labels, finance and CRM metrics |
| `src/data/appData.js` | Users, products, categories, orders, customers, tasks, projects, tickets, chat threads, emails, notifications, FAQs, help categories |

Data is exported as plain arrays and objects. Components import only what they
need, so replacing one module does not require touching unrelated pages.

## Replacing data with an API

A page such as `src/pages/users/Users.jsx` reads from `users` in `appData.js`.
To wire it to a real endpoint:

1. Create a hook or service that fetches the records.
2. Replace the direct import with the hook result.
3. Keep the shape the page expects (for example `id`, `name`, `email`, `role`,
   `status`, `tone`) or update the `DataTable` columns together with the mapper.

`DataTable` reads `row[key]` for search, filter, sort and CSV export. Use the
column `render` function for custom cells and `csvValue` when the visible cell
contains markup or a formatted string.

## Interaction state

Forms, toasts, modals, filters and selections are held in component state. The
"Save" and "Create" actions show a toast but do not persist anything. That is
intentional: this is a UI template, not an application backend.

## Placeholder content

Names, companies, prices, testimonial-style copy, licensing text and support
addresses are sample content created for the demo. Replace them before release.
The public pricing tables are presentation-only.
