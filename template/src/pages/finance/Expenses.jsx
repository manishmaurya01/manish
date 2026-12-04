import { useMemo, useState } from "react";
import { Check, Download, Receipt, ShieldCheck, X } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Avatar from "../../components/ui/Avatar";
import Badge, { statusTone } from "../../components/ui/Badge";
import { Card, CardHeader } from "../../components/ui/Card";
import { expenses as seed } from "../../data/appData";
import { showToast } from "../../utils/toast";

const money = (value) => `$${value.toLocaleString()}`;

export default function Expenses() {
  const [rows, setRows] = useState(seed);

  const totals = useMemo(
    () => ({
      total: rows.reduce((sum, row) => sum + row.amount, 0),
      pending: rows.filter((row) => row.status === "Pending").reduce((sum, row) => sum + row.amount, 0),
      approved: rows.filter((row) => row.status === "Approved").length,
    }),
    [rows],
  );

  function decide(row, status) {
    setRows((current) => current.map((item) => (item.id === row.id ? { ...item, status } : item)));
    showToast.success(`Expense ${status.toLowerCase()}`, { description: `${row.name} · ${money(row.amount)}` });
  }

  const columns = [
    {
      key: "name",
      label: "Expense",
      render: (row) => (
        <div className="table-cell">
          <span className={`product-thumb sm tone-${row.tone}`}><Receipt size={15} /></span>
          <div>
            <div className="strong">{row.name}</div>
            <div className="text-xs muted">{row.id} · {row.category}</div>
          </div>
        </div>
      ),
    },
    {
      key: "submittedBy",
      label: "Submitted by",
      render: (row) => (
        <div className="table-cell">
          <Avatar name={row.submittedBy} size="sm" />
          <span className="text-sm">{row.submittedBy}</span>
        </div>
      ),
    },
    { key: "date", label: "Date", render: (row) => <span className="text-xs muted">{row.date}</span> },
    { key: "amount", label: "Amount", render: (row) => <span className="strong">{money(row.amount)}</span> },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    {
      key: "actions",
      label: "",
      sortable: false,
      render: (row) =>
        row.status === "Pending" ? (
          <div className="table-actions">
            <button type="button" className="btn-icon sm" aria-label={`Approve ${row.name}`} onClick={() => decide(row, "Approved")}>
              <Check size={14} />
            </button>
            <button type="button" className="btn-icon sm" aria-label={`Reject ${row.name}`} onClick={() => decide(row, "Rejected")}>
              <X size={14} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => showToast.info("Receipt", { description: `${row.id} · ${money(row.amount)} (demo).` })}
          >
            Receipt
          </button>
        ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Finance"
        title="Expenses"
        subtitle="Review spend, approve requests and keep every receipt accounted for."
        actions={
          <button type="button" className="btn btn-outline btn-sm" onClick={() => showToast.success("Expense report exported", { description: "A demo CSV was generated." })}>
            <Download size={15} /> Export report
          </button>
        }
      />

      <div className="grid-4 mb-24">
        {[
          { label: "Total spend", value: money(totals.total), tone: "primary" },
          { label: "Awaiting approval", value: money(totals.pending), tone: "amber" },
          { label: "Approved", value: totals.approved, tone: "aqua" },
          { label: "Pending review", value: rows.filter((row) => row.status === "Pending").length, tone: "violet" },
        ].map((stat) => (
          <div className="mini-stat card card-pad" key={stat.label}>
            <span className={`stat-icon ${stat.tone}`}><Receipt size={19} /></span>
            <div><strong>{stat.value}</strong><span>{stat.label}</span></div>
          </div>
        ))}
      </div>

      <div className="grid-2-1 mb-24">
        <div className="card card-pad">
          <DataTable
            columns={columns}
            rows={rows}
            searchPlaceholder="Search expenses by name, category or submitter…"
            searchKeys={["name", "category", "submittedBy", "id"]}
            filters={[
              {
                key: "status",
                label: "All statuses",
                options: ["Approved", "Pending", "Rejected"].map((value) => ({ value, label: value })),
              },
              {
                key: "category",
                label: "All categories",
                options: ["Software", "Payroll", "Tax", "Operations", "Travel", "Marketing"].map((value) => ({ value, label: value })),
              },
            ]}
            pageSize={7}
            exportFileName="nexora-expenses"
          />
        </div>

        <div className="stack">
          <Card>
            <CardHeader title="Spend by category" subtitle="Share of total expenses" />
            <div className="card-body">
              <div className="stack">
                {[
                  ["Payroll", 63, "primary"],
                  ["Software", 16, "violet"],
                  ["Marketing", 8, "aqua"],
                  ["Operations", 7, "amber"],
                  ["Other", 6, "coral"],
                ].map(([label, percent, tone]) => (
                  <div key={label}>
                    <div className="row-between mb-8">
                      <span className="text-xs fw-700">{label}</span>
                      <span className="text-xs muted">{percent}%</span>
                    </div>
                    <div className={`progress thin ${tone}`}><span style={{ width: `${percent}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Approval policy" subtitle="Who signs off on what" />
            <div className="card-body">
              <div className="stack">
                {[
                  ["Up to $500", "Team lead"],
                  ["$500 – $5,000", "Finance manager"],
                  ["Above $5,000", "Workspace owner"],
                ].map(([range, owner]) => (
                  <div className="row-between" key={range}>
                    <span className="text-xs muted">{range}</span>
                    <strong className="text-xs">{owner}</strong>
                  </div>
                ))}
              </div>
              <div className="alert alert-info mt-16">
                <ShieldCheck size={16} />
                <div>
                  <strong>Audit trail enabled</strong>
                  Every approval is recorded with a timestamp.
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader title="Recent approvals" subtitle="Latest decisions across the team" action={<Badge tone="success">Auto-synced</Badge>} />
        <div className="card-body">
          <div className="timeline">
            {rows.filter((row) => row.status !== "Pending").slice(0, 5).map((row) => (
              <div className={`timeline-item ${row.status === "Approved" ? "success" : "warning"}`} key={row.id}>
                <strong>{row.name} · {money(row.amount)}</strong>
                <span>{row.status} by Finance · {row.date}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
