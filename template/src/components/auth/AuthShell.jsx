import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  LayoutDashboard,
  Moon,
  Palette,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const included = [
  { icon: PanelsTopLeft, label: "Five dashboards" },
  { icon: Palette, label: "Theme customizer" },
  { icon: ShieldCheck, label: "Accessible forms" },
];

export default function AuthShell({
  badge = "Welcome back",
  title,
  subtitle,
  children,
  footer,
  asideTitle = "One admin system. Every team covered.",
  asideText = "Analytics, ecommerce, CRM, finance and project dashboards share one calm design language — and a component layer you can actually extend.",
  asidePoints = [
    "Five dashboards with real Chart.js visuals",
    "Light, dark and system themes",
    "Accessible, responsive components",
  ],
}) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div className="auth-page">
      <a className="auth-skip" href="#auth-main">
        Skip to form
      </a>

      <aside className="auth-aside" aria-label="About this template">
        <div className="auth-aside-grid" aria-hidden="true" />
        <div className="auth-aside-orb" aria-hidden="true" />
        <div className="auth-aside-orb auth-aside-orb-2" aria-hidden="true" />

        <div className="auth-aside-head">
          <Link to="/" className="auth-brand" aria-label="NEXORA home">
            <span aria-hidden="true">N</span>
            <strong>NEXORA</strong>
          </Link>
          <span className="auth-aside-tag">
            <ShieldCheck size={13} aria-hidden="true" /> Demo build
          </span>
        </div>

        <div className="auth-aside-copy">
          <span className="auth-aside-badge">
            <Sparkles size={13} aria-hidden="true" /> Premium admin system
          </span>
          <h2>{asideTitle}</h2>
          <p>{asideText}</p>
          <ul aria-label="Template highlights">
            {asidePoints.map((point) => (
              <li key={point}>
                <span aria-hidden="true">
                  <Check size={12} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="auth-aside-tags" aria-label="What is included">
            {included.map(({ icon: Icon, label }) => (
              <span key={label}>
                <Icon size={14} aria-hidden="true" /> {label}
              </span>
            ))}
          </div>
        </div>

        <div className="auth-aside-preview" aria-hidden="true">
          <div className="auth-preview-bar">
            <span />
            <span />
            <span />
            <i />
          </div>
          <div className="auth-preview-body">
            <span className="auth-preview-side" />
            <div className="auth-preview-main">
              <span />
              <span />
              <span className="wide" />
            </div>
          </div>
        </div>

        <div className="auth-aside-foot">
          <ShieldCheck size={15} aria-hidden="true" /> Demo environment · no real
          authentication
        </div>
      </aside>

      <main className="auth-main" id="auth-main">
        <header className="auth-top">
          <Link to="/" className="auth-back">
            <ArrowLeft size={15} aria-hidden="true" /> Back to site
          </Link>
          <div className="auth-top-actions">
            <button
              type="button"
              className="auth-theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              aria-pressed={isDark}
            >
              {isDark ? (
                <Sun size={17} aria-hidden="true" />
              ) : (
                <Moon size={17} aria-hidden="true" />
              )}
            </button>
            <Link to="/dashboard" className="btn btn-ghost btn-sm auth-dashboard-link">
              <LayoutDashboard size={15} aria-hidden="true" /> Open dashboard
            </Link>
          </div>
        </header>

        <section className="auth-card" aria-labelledby="auth-title">
          <span className="eyebrow">{badge}</span>
          <h1 id="auth-title">{title}</h1>
          {subtitle ? <p className="auth-subtitle">{subtitle}</p> : null}
          {children}
          {footer ? <div className="auth-footer">{footer}</div> : null}
        </section>

        <footer className="auth-legal">
          <span>© 2026 NEXORA · Demo template</span>
          <span>Privacy · Terms · License</span>
        </footer>
      </main>
    </div>
  );
}
