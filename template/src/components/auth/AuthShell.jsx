import { Link } from "react-router-dom";
import { ArrowLeft, Check, LayoutDashboard, ShieldCheck, Sparkles } from "lucide-react";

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
  return (
    <div className="auth-page">
      <div className="auth-aside">
        <div className="auth-aside-grid" />
        <div className="auth-aside-orb" />
        <Link to="/" className="auth-brand">
          <span>N</span>
          <strong>NEXORA</strong>
        </Link>
        <div className="auth-aside-copy">
          <span className="auth-aside-badge">
            <Sparkles size={13} /> Premium admin system
          </span>
          <h2>{asideTitle}</h2>
          <p>{asideText}</p>
          <ul>
            {asidePoints.map((point) => (
              <li key={point}>
                <span>
                  <Check size={12} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="auth-aside-foot">
          <ShieldCheck size={15} /> Demo environment · no real authentication
        </div>
      </div>

      <div className="auth-main">
        <div className="auth-top">
          <Link to="/" className="auth-back">
            <ArrowLeft size={15} /> Back to site
          </Link>
          <Link to="/dashboard" className="btn btn-ghost btn-sm">
            <LayoutDashboard size={15} /> Open dashboard
          </Link>
        </div>

        <div className="auth-card">
          <span className="eyebrow">{badge}</span>
          <h1>{title}</h1>
          {subtitle ? <p className="auth-subtitle">{subtitle}</p> : null}
          {children}
          {footer ? <div className="auth-footer">{footer}</div> : null}
        </div>

        <div className="auth-legal">
          <span>© 2026 NEXORA</span>
          <span>Privacy · Terms · License</span>
        </div>
      </div>
    </div>
  );
}
