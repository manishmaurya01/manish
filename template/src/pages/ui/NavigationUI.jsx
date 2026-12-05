import { useState } from "react";
import { ChevronRight, Home, MoreHorizontal } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Pagination from "../../components/ui/Pagination";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

const TOTAL_ROWS = 247;
const COMPACT_ROWS = 48;

export default function NavigationUI() {
  const [page, setPage] = useState(9);
  const [pageSize, setPageSize] = useState(10);
  const [smallPage, setSmallPage] = useState(2);
  const [stepper, setStepper] = useState(2);

  const totalPages = Math.max(1, Math.ceil(TOTAL_ROWS / pageSize));

  function changePageSize(nextSize) {
    setPageSize(nextSize);
    setPage(1);
  }

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Breadcrumbs & Pagination"
        subtitle="Orientation and navigation primitives for long lists and deep hierarchies."
      />

      <div className="stack">
        <Card>
          <CardHeader title="Breadcrumbs" subtitle="Show the path, not the whole sitemap." />
          <div className="card-body">
            <nav className="breadcrumbs" aria-label="Breadcrumb example">
              <a href="#top"><Home size={13} /> Home</a>
              <ChevronRight size={12} />
              <a href="#top">Ecommerce</a>
              <ChevronRight size={12} />
              <a href="#top">Products</a>
              <ChevronRight size={12} />
              <span aria-current="page">Orbit Wireless Headphones</span>
            </nav>
            <div className="divider my-16" />
            <nav className="breadcrumbs pills" aria-label="Pill breadcrumb example">
              <a href="#top">Dashboard</a>
              <ChevronRight size={12} />
              <a href="#top">Finance</a>
              <ChevronRight size={12} />
              <span aria-current="page">Reports</span>
            </nav>
            <div className="divider my-16" />
            <nav className="breadcrumbs" aria-label="Truncated breadcrumb example">
              <a href="#top">Home</a>
              <ChevronRight size={12} />
              <span className="crumb-more"><MoreHorizontal size={13} /></span>
              <ChevronRight size={12} />
              <a href="#top">Projects</a>
              <ChevronRight size={12} />
              <span aria-current="page">Sprint 24</span>
            </nav>
          </div>
        </Card>

        <div className="grid-2">
          <Card>
            <CardHeader title="Full pagination" subtitle="With page gaps for large result sets." action={<Badge tone="neutral">Page {page} of {totalPages}</Badge>} />
            <div className="card-body">
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={setPage}
                pageSize={pageSize}
                totalRows={TOTAL_ROWS}
                onPageSizeChange={changePageSize}
                pageSizeOptions={[10, 20, 50, 100]}
                showSummary
                showPageSize
              />
              <div className="divider my-16" />
              <p className="text-xs muted">
                A 247-row result set with more than seven pages. The middle
                collapses into ellipses, duplicate page numbers never appear,
                and changing the page size resets you to page 1. First and last
                quick links appear for large sets.
              </p>
            </div>
          </Card>

          <Card>
            <CardHeader title="Compact pagination" subtitle="For short lists and drawers." action={<Badge tone="neutral">Page {smallPage} of 5</Badge>} />
            <div className="card-body">
              <Pagination
                page={smallPage}
                totalPages={5}
                onChange={setSmallPage}
                pageSize={10}
                totalRows={COMPACT_ROWS}
                showSummary
                compact
              />
              <div className="divider my-16" />
              <p className="text-xs muted">
                Compact mode keeps only the previous/next controls and a live
                page indicator — useful inside drawers or narrow panels.
              </p>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader title="Stepper" subtitle="Orientation for multi-step flows." action={<Badge tone="primary">Step {stepper} of 4</Badge>} />
          <div className="card-body">
            <div className="stepper">
              {["Details", "Company", "Billing", "Review"].map((label, index) => {
                const step = index + 1;
                return (
                  <button
                    key={label}
                    type="button"
                    className={`stepper-item ${step < stepper ? "done" : ""} ${step === stepper ? "active" : ""}`}
                    onClick={() => setStepper(step)}
                  >
                    <span className="stepper-dot">{step < stepper ? "✓" : step}</span>
                    <span>{label}</span>
                    {index < 3 ? <span className="stepper-line" /> : null}
                  </button>
                );
              })}
            </div>
            <div className="divider my-20" />
            <div className="stepper-content">
              <h3>
                {["Your details", "Company profile", "Billing information", "Review and publish"][stepper - 1]}
              </h3>
              <p className="text-sm muted">
                Steps are clickable in this demo so you can inspect every state.
                In production, gate forward navigation behind validation.
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Vertical navigation" subtitle="Section-level navigation inside a page." />
          <div className="card-body">
            <div className="side-nav">
              {[
                ["Workspace", true],
                ["Members", false],
                ["Billing", false],
                ["Integrations", false],
                ["Security", false],
              ].map(([label, active]) => (
                <button key={label} type="button" className={`side-nav-item ${active ? "active" : ""}`}>
                  <span>{label}</span>
                  <ChevronRight size={14} />
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
