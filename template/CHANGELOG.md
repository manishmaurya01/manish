# Changelog

All notable changes to NEXORA are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) conventions.

## [1.0.0] - 2026-12-04

### Added

- Public marketing landing page with its own layout at `/`.
- Five dashboards: Overview, Ecommerce, CRM, Finance and Project Management.
- Applications: chat, email inbox and compose, calendar, kanban, to-do, file
  manager, contacts, notes and support tickets.
- Management sections for users, ecommerce, finance and projects.
- UI library with 13 demos covering buttons, badges, toasts, cards, overlays,
  tabs, progress, navigation, forms, wizards, tables, charts and advanced UI.
- Utility pages: profile, settings, notifications, help center, pricing, FAQ,
  blank page and full-screen 404/500 states.
- Six authentication screens with React Hook Form and Zod validation.
- Theme system with light/dark/system modes, six accents, sidebar controls,
  boxed/fluid width, three font sizes and localStorage persistence.
- Global toast store with success, error, warning, info, loading, promise and
  update APIs, stacking and four viewport positions.
- Command palette (`⌘/Ctrl + K`) and theme customizer shortcut (`⌘/Ctrl + J`).
- Documentation for theming, routing, charts and demo data.

### Changed

- Replaced the original starter app and branding with the NEXORA shell and
  route tree while preserving the legacy source folders for reference.
- Centralized stylesheet entry through `src/index.css` and design tokens
  through `src/styles/variables.css`.

### Notes

- All data is local demo data; no backend, auth provider or payment service is
  connected.
- License and pricing text are placeholders pending legal review.
