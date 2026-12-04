# Theming guide

NEXORA uses plain CSS custom properties. There is no Tailwind config and no
runtime CSS-in-JS layer.

## Tokens

`src/styles/variables.css` is the single source of truth:

- brand: `--primary`, `--violet`, `--aqua`, `--amber`, `--coral`
- surfaces: `--bg`, `--surface`, `--surface-2`, `--surface-3`, `--elevated`
- text: `--text`, `--text-2`, `--muted`
- lines: `--border`, `--border-strong`
- status: `--success`, `--warning`, `--danger`, `--info`
- shape: `--radius-xs` … `--radius-pill`
- elevation: `--shadow-xs` … `--shadow-lg`, `--shadow-primary`
- layout: `--sidebar-w`, `--sidebar-w-collapsed`, `--topbar-h`, `--content-max`

Dark mode overrides the same variables inside `[data-theme="dark"]`. Because
components reference variables instead of literal colours, a single override
updates the whole UI.

## Theme context

`src/context/ThemeContext.jsx` owns:

```js
{
  mode: "light" | "dark" | "system",
  primary: "#367efd",
  sidebarCollapsed: boolean,
  sidebarPosition: "left" | "right",
  width: "fluid" | "boxed",
  fontSize: "small" | "medium" | "large",
}
```

Use it in a component:

```jsx
import { useTheme, ACCENTS } from "./context/ThemeContext";

const { settings, resolvedTheme, updateSettings, resetTheme, toggleTheme } =
  useTheme();

updateSettings({ mode: "dark" });
updateSettings({ primary: ACCENTS[1].value });
```

The provider writes `data-theme`, `data-font-size` and `--primary` to
`document.documentElement`, then persists the settings object to localStorage
under `nexora-theme`. Invalid or missing stored values fall back to defaults.

## Customizer

`src/components/layout/ThemeCustomizer.jsx` renders the drawer opened from the
topbar or with `⌘/Ctrl + J`. It only calls `updateSettings` / `resetTheme`, so
you can add a control without touching layout code.

## Sidebar and width

`AdminLayout` exposes the current settings as data attributes on the shell:

```css
.admin-shell[data-collapsed="true"] { --sidebar-w: var(--sidebar-w-collapsed); }
.admin-shell[data-sidebar="right"] { /* sidebar moves to the right */ }
.admin-shell[data-width="boxed"] .admin-content { max-width: var(--content-max); }
```

Mobile uses a drawer overlay; the breakpoint rules live in
`src/styles/admin.css`.

## Adding an accent

1. Add the colour to `ACCENTS` in `ThemeContext.jsx`.
2. If it needs a soft variant, add a matching `--*-soft` token in
   `variables.css` (existing accents use `color-mix`).
3. Check contrast in both light and dark mode.

Charts use explicit series colours from `chartColors` in `ChartCard.jsx`; update
that array if you want the charts to follow a new brand palette.
