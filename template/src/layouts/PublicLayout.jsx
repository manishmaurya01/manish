import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { ArrowRight, Code2, Globe, Menu, MessageCircle, X } from "lucide-react";
import { cx } from "../utils/cx";

const links = [
  { label: "Features", href: "/#features" },
  { label: "Dashboards", href: "/#dashboards" },
  { label: "Components", href: "/#components" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export default function PublicLayout() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="public-shell">
      <header className={cx("pub-nav", scrolled && "scrolled")}>
        <div className="pub-nav-inner">
          <Link to="/" className="pub-brand" aria-label="Nexora home">
            <span className="pub-brand-mark">N</span>
            <span className="pub-brand-text">
              NEXORA
              <small>Admin System</small>
            </span>
          </Link>

          <nav className="pub-links" aria-label="Primary">
            {links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pub-nav-actions">
            <Link to="/login" className="btn btn-ghost btn-sm pub-login">
              Sign in
            </Link>
            <Link to="/dashboard" className="btn btn-sm pub-cta">
              Live preview <ArrowRight size={14} />
            </Link>
            <button
              type="button"
              className="btn-icon sm pub-menu-toggle"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="pub-mobile-menu">
            {links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
            <Link to="/login">Sign in</Link>
            <Link to="/dashboard" className="btn btn-sm">
              Live preview <ArrowRight size={14} />
            </Link>
          </div>
        ) : null}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="pub-footer">
        <div className="pub-footer-grid">
          <div>
            <Link to="/" className="pub-brand">
              <span className="pub-brand-mark">N</span>
              <span className="pub-brand-text">
                NEXORA
                <small>Admin System</small>
              </span>
            </Link>
            <p className="pub-footer-blurb">
              A complete React admin system for teams who care about craft.
              Five dashboards, 64 pages and a design system that scales.
            </p>
            <div className="pub-social">
              <a href="#top" aria-label="Website">
                <Globe size={16} />
              </a>
              <a href="#top" aria-label="Source code">
                <Code2 size={16} />
              </a>
              <a href="#top" aria-label="Community">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
          <div>
            <h4>Product</h4>
            <a href="/#features">Features</a>
            <a href="/#dashboards">Dashboards</a>
            <a href="/#components">Components</a>
            <a href="/#pricing">Pricing</a>
          </div>
          <div>
            <h4>Dashboard</h4>
            <Link to="/dashboard">Overview</Link>
            <Link to="/dashboard/ecommerce">Ecommerce</Link>
            <Link to="/dashboard/crm">CRM</Link>
            <Link to="/dashboard/finance">Finance</Link>
          </div>
          <div>
            <h4>Resources</h4>
            <Link to="/help">Documentation</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/settings">Settings</Link>
            <Link to="/404">404 page</Link>
          </div>
        </div>
        <div className="pub-footer-bottom">
          <span>© 2026 NEXORA. Demo template — sample data only.</span>
          <span className="pub-footer-legal">
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a href="#top">License</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
