import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  Command,
  FolderKanban,
  Gauge,
  LayoutDashboard,
  LineChart,
  Moon,
  Palette,
  PanelLeft,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UsersRound,
  Wallet,
  Zap,
} from "lucide-react";
import { faqs } from "../../data/appData";
import { cx } from "../../utils/cx";

const logoWords = ["ACME", "Northwind", "LUMEN", "Orbit", "BrightPath", "MONOGRAM"];

const heroStats = [
  { value: "5", label: "Dashboards" },
  { value: "64", label: "Pages" },
  { value: "20+", label: "Components" },
  { value: "0", label: "Backends" },
];

const features = [
  {
    icon: LayoutDashboard,
    title: "Five focused dashboards",
    text: "Analytics, ecommerce, CRM, finance and project management — each with its own data model, charts and widgets.",
    tone: "primary",
  },
  {
    icon: Palette,
    title: "Live theme customizer",
    text: "Light, dark and system modes, six accents, sidebar layouts, fluid or boxed widths and three type scales.",
    tone: "violet",
  },
  {
    icon: BarChart3,
    title: "Real Chart.js charts",
    text: "Line, bar, doughnut and radar charts with shared theming, tooltips and responsive sizing.",
    tone: "aqua",
  },
  {
    icon: Command,
    title: "Command menu",
    text: "A keyboard-first search across every screen. Press ⌘K anywhere in the admin to jump straight to a page.",
    tone: "amber",
  },
  {
    icon: ShieldCheck,
    title: "Accessible by default",
    text: "Semantic markup, visible focus states, labelled controls, keyboard navigation and reduced-motion support.",
    tone: "coral",
  },
  {
    icon: Zap,
    title: "Lean by construction",
    text: "Vite, small reusable modules and no heavyweight state library in the bundle.",
    tone: "primary",
  },
];

const dashboardTours = [
  {
    id: "analytics",
    label: "Analytics",
    icon: Gauge,
    title: "Command your whole business from one screen.",
    text: "Revenue trends, user growth, traffic sources, transactions, top products and geographic breakdowns — arranged in a calm, scannable grid.",
    points: ["Revenue vs previous year", "Traffic source doughnut", "Live activity feed"],
    accent: "#367efd",
  },
  {
    id: "ecommerce",
    label: "Ecommerce",
    icon: ShoppingBag,
    title: "Know exactly what is selling and what is stuck.",
    text: "Track sales, orders and customers with inventory alerts, product leaderboards and channel performance at a glance.",
    points: ["Weekly sales velocity", "Category mix", "Low stock alerts"],
    accent: "#8b5cf6",
  },
  {
    id: "crm",
    label: "CRM",
    icon: UsersRound,
    title: "Turn pipeline noise into a clear next action.",
    text: "See every stage of the funnel, rep performance against quota, acquisition vs churn and the follow-ups that need you today.",
    points: ["Pipeline stages", "Rep quota progress", "Deal status mix"],
    accent: "#20beb8",
  },
  {
    id: "finance",
    label: "Finance",
    icon: Wallet,
    title: "A financial picture that actually reconciles.",
    text: "Cash flow, income and expenses, budgets, savings goals and pending payments, all in one legible workspace.",
    points: ["Cash flow in/out", "Expense categories", "Budget utilisation"],
    accent: "#e79b21",
  },
  {
    id: "projects",
    label: "Projects",
    icon: FolderKanban,
    title: "Keep delivery visible without another status meeting.",
    text: "Project progress, task distribution, team workload and upcoming deadlines make blockers obvious early.",
    points: ["Project progress", "Workload balance", "Deadline calendar"],
    accent: "#ef6461",
  },
];

const components = [
  { name: "Data tables", detail: "Sort, filter, select, export, print" },
  { name: "Forms + Zod", detail: "React Hook Form validation" },
  { name: "Modals & drawers", detail: "Portals with Escape dismiss" },
  { name: "Toasts", detail: "6 variants + promises" },
  { name: "Charts", detail: "Chart.js, themed" },
  { name: "Kanban", detail: "Drag-ready structure" },
  { name: "Calendar", detail: "Month view + events" },
  { name: "Command menu", detail: "⌘K navigation" },
];

const steps = [
  {
    number: "01",
    title: "Install and run",
    text: "Clone the repository, install dependencies and start Vite. The demo data loads instantly.",
  },
  {
    number: "02",
    title: "Connect your data",
    text: "Replace the sample modules in src/data with your API calls. Every page composes from shared primitives.",
  },
  {
    number: "03",
    title: "Brand it",
    text: "Change one set of CSS tokens, drop in your logo and ship the customizer configuration your users expect.",
  },
];

const principles = [
  {
    title: "One system, not sixty screenshots",
    text: "Every page is built from the same layout shell, tokens and primitives. Change an accent once and charts, forms and navigation all follow.",
    tone: 1,
  },
  {
    title: "Demo data you can actually replace",
    text: "Charts, tables and lists read from plain JavaScript modules in src/data. Swap those modules for your API without rewriting a page.",
    tone: 2,
  },
  {
    title: "No hidden runtime to fight",
    text: "React, React Router, Chart.js and CSS variables — nothing generated, no locked-in theme layer, no server to configure.",
    tone: 3,
  },
];

const plans = [
  {
    name: "Starter",
    price: "$0",
    cadence: "forever",
    text: "For exploring the template and building a personal project.",
    features: ["Full source code", "All five dashboards", "Component library", "Community support"],
    cta: "Start free",
    to: "/dashboard",
    featured: false,
  },
  {
    name: "Professional",
    price: "$79",
    cadence: "one-time",
    text: "For product teams shipping a real internal tool or SaaS admin.",
    features: [
      "Everything in Starter",
      "Commercial license",
      "Landing page template",
      "Theme + chart guides",
      "12 months of updates",
    ],
    cta: "Preview the template",
    to: "/dashboard",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "$199",
    cadence: "one-time",
    text: "For agencies and larger teams that need room to customise.",
    features: [
      "Everything in Professional",
      "Unlimited end products",
      "Priority support",
      "Migration assistance",
      "Custom component requests",
    ],
    cta: "Talk to us",
    to: "/help",
    featured: false,
  },
];

function MiniChart({ accent = "#367efd" }) {
  return (
    <svg viewBox="0 0 240 76" className="mini-chart" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`mini-${accent.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 58 L24 50 L48 54 L72 38 L96 44 L120 28 L144 34 L168 20 L192 26 L216 12 L240 18 L240 76 L0 76 Z"
        fill={`url(#mini-${accent.replace("#", "")})`}
      />
      <path
        d="M0 58 L24 50 L48 54 L72 38 L96 44 L120 28 L144 34 L168 20 L192 26 L216 12 L240 18"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeroPreview() {
  return (
    <div className="hero-preview" aria-hidden="true">
      <div className="hp-glow" />
      <div className="hp-window">
        <div className="hp-topbar">
          <div className="hp-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="hp-search">
            <Search size={12} /> Search pages, actions…
          </div>
          <div className="hp-avatar">MM</div>
        </div>
        <div className="hp-body">
          <aside className="hp-sidebar">
            <div className="hp-brand">
              <span>N</span> NEXORA
            </div>
            {[
              ["Overview", true],
              ["Ecommerce", false],
              ["CRM", false],
              ["Finance", false],
              ["Projects", false],
            ].map(([label, active]) => (
              <div key={label} className={cx("hp-nav", active && "active")}>
                <i />
                {label}
              </div>
            ))}
            <div className="hp-nav-divider" />
            <div className="hp-nav">
              <i />
              Chat
            </div>
            <div className="hp-nav">
              <i />
              Calendar
            </div>
            <div className="hp-nav">
              <i />
              Settings
            </div>
          </aside>
          <div className="hp-main">
            <div className="hp-heading">
              <div>
                <strong>Good morning, Manish</strong>
                <small>Here is what is happening today.</small>
              </div>
              <span className="hp-pill">Last 30 days</span>
            </div>
            <div className="hp-stats">
              {[
                ["Revenue", "$248.6k", "#367efd", "+12.4%"],
                ["Users", "18,492", "#8b5cf6", "+8.1%"],
                ["Orders", "6,284", "#20beb8", "+5.7%"],
              ].map(([label, value, color, change]) => (
                <div className="hp-stat" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                  <em style={{ color }}>{change}</em>
                </div>
              ))}
            </div>
            <div className="hp-grid">
              <div className="hp-card wide">
                <div className="hp-card-head">
                  <span>Revenue overview</span>
                  <i />
                </div>
                <MiniChart />
              </div>
              <div className="hp-card">
                <div className="hp-card-head">
                  <span>Traffic</span>
                </div>
                <div className="hp-donut">
                  <div className="hp-donut-ring" />
                </div>
                <div className="hp-legend">
                  <span>
                    <i style={{ background: "#367efd" }} /> Organic
                  </span>
                  <span>
                    <i style={{ background: "#8b5cf6" }} /> Direct
                  </span>
                </div>
              </div>
            </div>
            <div className="hp-table">
              <div className="hp-card-head">
                <span>Recent transactions</span>
                <i />
              </div>
              {[0, 1, 2].map((row) => (
                <div className="hp-row" key={row}>
                  <span className="hp-row-avatar" />
                  <span className="hp-row-line" style={{ width: `${38 - row * 6}%` }} />
                  <span className="hp-row-pill" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Landing() {
  const [activeTour, setActiveTour] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const tour = dashboardTours[activeTour];

  return (
    <div className="landing" id="top">
      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="hero-orb orb-a" />
        <div className="hero-orb orb-b" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-badge">
              <Sparkles size={13} /> New · NEXORA 2.0 admin system
            </span>
            <h1>
              The admin system your
              <span className="gradient-text"> product deserves.</span>
            </h1>
            <p>
              Five polished dashboards, 64 responsive pages and a themeable
              component library — built with React, Vite and Chart.js. No
              TypeScript. No backend required.
            </p>
            <div className="hero-actions">
              <Link to="/dashboard" className="btn btn-lg">
                Explore the dashboard <ArrowRight size={17} />
              </Link>
              <a href="#dashboards" className="btn btn-outline btn-lg hero-secondary">
                See all five dashboards
              </a>
            </div>
            <div className="hero-trust">
              <div className="avatars">
                {["01", "02", "03", "04"].map((initials, index) => (
                  <span
                    key={initials}
                    className="avatar avatar-sm"
                    style={{
                      background: ["#367efd", "#8b5cf6", "#20beb8", "#e79b21"][index],
                      color: "#fff",
                    }}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <div>
                <div className="stars">
                  <Check size={13} />
                  <strong>All screens included</strong>
                </div>
                <span>Demo data loads instantly — no backend setup</span>
              </div>
            </div>
          </div>
          <HeroPreview />
        </div>

        <div className="container hero-stats">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="logo-strip">
        <div className="container">
          <span>Powering dashboards at</span>
          <div className="logo-row">
            {logoWords.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="section" id="features">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Why NEXORA</span>
            <h2>Everything an internal tool needs, already considered.</h2>
            <p>
              Not a pile of screenshots. A coherent system of layout, data and
              component decisions you can extend without fighting it.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="feature-card" key={feature.title}>
                  <span className={`feature-icon ${feature.tone}`}>
                    <Icon size={20} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= DASHBOARDS ================= */}
      <section className="section section-tinted" id="dashboards">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Five dashboards</span>
            <h2>One shell. Five very different jobs.</h2>
            <p>
              Each dashboard uses the same design language but its own metrics,
              charts and priorities — because finance does not need a kanban
              board.
            </p>
          </div>

          <div className="tour">
            <div className="tour-tabs" role="tablist" aria-label="Dashboards">
              {dashboardTours.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTour === index}
                    className={cx("tour-tab", activeTour === index && "active")}
                    onClick={() => setActiveTour(index)}
                  >
                    <Icon size={16} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="tour-panel" style={{ "--tour-accent": tour.accent }}>
              <div className="tour-copy">
                <span className="tour-kicker">{tour.label} dashboard</span>
                <h3>{tour.title}</h3>
                <p>{tour.text}</p>
                <ul className="tour-points">
                  {tour.points.map((point) => (
                    <li key={point}>
                      <Check size={14} /> {point}
                    </li>
                  ))}
                </ul>
                <Link to={tour.id === "analytics" ? "/dashboard" : `/dashboard/${tour.id}`} className="btn">
                  Open {tour.label} <ArrowUpRight size={15} />
                </Link>
              </div>
              <div className="tour-visual" aria-hidden="true">
                <div className="tv-window">
                  <div className="tv-head">
                    <div>
                      <strong>{tour.label} overview</strong>
                      <small>Last 30 days · demo data</small>
                    </div>
                    <span className="tv-pill">Live</span>
                  </div>
                  <div className="tv-kpis">
                    {[0, 1, 2].map((item) => (
                      <div key={item}>
                        <span />
                        <strong>
                          {["$84.2k", "2,418", "98.4%"][(item + activeTour) % 3]}
                        </strong>
                        <em>+{6 + item * 3}.{item}%</em>
                      </div>
                    ))}
                  </div>
                  <div className="tv-chart">
                    <MiniChart accent={tour.accent} />
                  </div>
                  <div className="tv-bars">
                    {[62, 84, 48, 92, 70, 58, 88].map((height, index) => (
                      <span
                        key={index}
                        style={{
                          height: `${height}%`,
                          background:
                            index === 3
                              ? tour.accent
                              : `color-mix(in srgb, ${tour.accent} 28%, transparent)`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMPONENTS ================= */}
      <section className="section" id="components">
        <div className="container">
          <div className="components-layout">
            <div className="components-copy">
              <span className="section-eyebrow">Component library</span>
              <h2>Primitives that hold up under real product pressure.</h2>
              <p>
                Every screen composes from the same small set of documented
                components. Change a token once and the whole system follows —
                including charts and the dark palette.
              </p>
              <Link to="/ui/buttons" className="btn btn-outline">
                Browse UI elements <ArrowRight size={15} />
              </Link>
            </div>
            <div className="component-grid">
              {components.map((component, index) => (
                <div className="component-tile" key={component.name}>
                  <span className="component-index">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{component.name}</strong>
                    <small>{component.detail}</small>
                  </div>
                  <ArrowUpRight size={15} />
                </div>
              ))}
            </div>
          </div>

          <div className="bento">
            <div className="bento-card customizer">
              <div className="bento-head">
                <Palette size={17} />
                <span>Theme customizer</span>
              </div>
              <div className="bento-swatches">
                {["#367efd", "#8b5cf6", "#20beb8", "#3d9df6", "#e79b21", "#e85d5a"].map(
                  (color) => (
                    <span key={color} style={{ background: color }} />
                  ),
                )}
              </div>
              <div className="bento-toggle">
                <span className="bento-toggle-item active">
                  <Moon size={13} /> Dark
                </span>
                <span className="bento-toggle-item">Light</span>
                <span className="bento-toggle-item">System</span>
              </div>
              <div className="bento-mini">
                <div className="bento-mini-side">
                  <PanelLeft size={12} />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="bento-mini-body">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            <div className="bento-card bento-command">
              <div className="bento-head">
                <Command size={17} />
                <span>Command menu</span>
              </div>
              <div className="cmd-mock">
                <div className="cmd-mock-input">
                  <Search size={14} /> Search pages…
                  <kbd>⌘K</kbd>
                </div>
                <div className="cmd-mock-row active">
                  <span>Ecommerce dashboard</span>
                  <small>Dashboard</small>
                </div>
                <div className="cmd-mock-row">
                  <span>Invoices</span>
                  <small>Finance</small>
                </div>
                <div className="cmd-mock-row">
                  <span>Users</span>
                  <small>Management</small>
                </div>
              </div>
            </div>

            <div className="bento-card bento-toast">
              <div className="bento-head">
                <Zap size={17} />
                <span>Toasts</span>
              </div>
              <div className="mock-toast success">
                <Check size={14} /> Payment received
              </div>
              <div className="mock-toast info">Invoice exported</div>
              <div className="mock-toast warning">Low stock alert</div>
            </div>

            <div className="bento-card bento-activity">
              <div className="bento-head">
                <LineChart size={17} />
                <span>Live activity</span>
              </div>
              <div className="mock-activity">
                <span className="mock-avatar">SC</span>
                <div>
                  <strong>Sarah completed 6 tasks</strong>
                  <small>Design System · 18m ago</small>
                </div>
              </div>
              <div className="mock-activity">
                <span className="mock-avatar violet">AM</span>
                <div>
                  <strong>Alex merged the chart refactor</strong>
                  <small>Nexora Platform · 42m ago</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="section section-dark">
        <div className="container">
          <div className="build-grid">
            <div>
              <span className="section-eyebrow light">How it works</span>
              <h2>From clone to custom admin in an afternoon.</h2>
              <p className="build-lead">
                NEXORA keeps the stack boring on purpose: React, Vite, React
                Router and plain CSS variables. If you know React, you already
                know how to extend it.
              </p>
              <div className="build-stack">
                <span>React 19</span>
                <span>Vite</span>
                <span>React Router</span>
                <span>Chart.js</span>
                <span>Lucide</span>
                <span>Hook Form + Zod</span>
              </div>
            </div>
            <ol className="steps">
              {steps.map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ================= DESIGN PRINCIPLES ================= */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Design principles</span>
            <h2>Built for the people who ship the admin.</h2>
          </div>
          <div className="testimonial-grid">
            {principles.map((item) => (
              <article className="testimonial" key={item.title}>
                <span className={`feature-icon ${["primary", "violet", "aqua"][item.tone - 1]}`}>
                  <Check size={19} />
                </span>
                <h3 style={{ margin: "18px 0 10px", fontSize: "1rem" }}>{item.title}</h3>
                <p style={{ fontSize: "0.8125rem", lineHeight: 1.7 }}>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="section section-tinted" id="pricing">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Pricing</span>
            <h2>Simple plans for every stage.</h2>
            <p>
              Demo pricing shown for presentation purposes. Final licensing
              terms are a placeholder pending legal review.
            </p>
          </div>
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={cx("price-card", plan.featured && "featured")} key={plan.name}>
                {plan.featured ? <span className="price-badge">Most popular</span> : null}
                <h3>{plan.name}</h3>
                <p className="price-text">{plan.text}</p>
                <div className="price-amount">
                  <strong>{plan.price}</strong>
                  <span>{plan.cadence}</span>
                </div>
                <Link to={plan.to} className={cx("btn w-full", !plan.featured && "btn-outline")}>
                  {plan.cta}
                </Link>
                <ul className="price-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={14} /> {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section" id="faq">
        <div className="container faq-layout">
          <div className="faq-copy">
            <span className="section-eyebrow">Questions</span>
            <h2>Answers before you commit.</h2>
            <p>
              Everything below is implemented in this template — no roadmap
              promises. Still curious? Explore the dashboard directly.
            </p>
            <Link to="/dashboard" className="btn btn-outline">
              Open the admin <ArrowRight size={15} />
            </Link>
          </div>
          <div className="faq-list">
            {faqs.slice(0, 6).map((faq, index) => (
              <div className={cx("faq-item", openFaq === index && "open")} key={faq.q}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  {faq.q}
                  <ChevronDown size={17} />
                </button>
                {openFaq === index ? <p className="faq-answer">{faq.a}</p> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="final-cta">
        <div className="container">
          <div className="final-cta-card">
            <div className="final-cta-orb" />
            <span className="hero-badge">
              <Sparkles size={13} /> Ready when you are
            </span>
            <h2>Open the dashboard. Click around. Break nothing.</h2>
            <p>
              The full admin experience is live with realistic demo data.
              Theme it, resize it, search it — then take the parts you need.
            </p>
            <div className="hero-actions">
              <Link to="/dashboard" className="btn btn-lg btn-white">
                Launch the admin <ArrowRight size={17} />
              </Link>
              <Link to="/login" className="btn btn-lg final-cta-ghost">
                View sign in
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
