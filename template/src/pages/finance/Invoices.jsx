import { useState } from "react";
import { Download, FileText, Mail, Plus, Printer, Send } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { Card, CardHeader } from "../../components/ui/Card";
import { invoices } from "../../data/appData";
import { showToast } from "../../utils/toast";

const money = (value) => `$${value.toLocaleString()}`;

export default function Invoices() {
  const [active, setActive] = useState(null);

  const columns = [
    {
      key: "id",
      label: "Invoice",
      render: (row) => (
        <div>
          <div className="strong">{row.id}</div>
          <div className="text-xs muted">Issued {row.issued}</div>
        </div>
      ),
    },
    { key: "client", label: "Client", render: (row) => <span className="text-sm fw-700">{row.client}</span> },
    { key: "due", label: "Due", render: (row) => <span className="text-xs muted">{row.due}</span> },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    { key: "amount", label: "Amount", render: (row) => <span className="strong">{money(row.amount)}</span> },
    {
      key: "actions",
      label: "",
      sortable: false,
      render: (row) => (
        <div className="table-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setActive(row)}>View</button>
          <button
            type="button"
            className="btn-icon sm"
            title="Send reminder"
            aria-label={`Send reminder for ${row.id}`}
            onClick={() => showToast.success("Reminder sent", { description: `${row.client} was reminded about ${row.id} (demo).` })}
          >
            <Send size={14} />
          </button>
        </div>
      ),
    },
  ];

  const outstanding = invoices.filter((invoice) => invoice.status !== "Paid");

  return (
    <div>
      <PageHeader
        eyebrow="Finance"
        title="Invoices"
        subtitle="Issue, track and chase invoices without leaving the workspace."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => showToast.success("Invoices exported", { description: "A demo CSV was generated." })}>
              <Download size={15} /> Export
            </button>
            <Button size="sm" icon={Plus} onClick={() => showToast.info("New invoice", { description: "Invoice creation is demonstrated in the Add Product and user forms." })}>
              New invoice
            </Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        {[
          { label: "Total invoiced", value: money(invoices.reduce((sum, invoice) => sum + invoice.amount, 0)), tone: "primary" },
          { label: "Paid", value: money(invoices.filter((invoice) => invoice.status === "Paid").reduce((sum, invoice) => sum + invoice.amount, 0)), tone: "aqua" },
          { label: "Outstanding", value: money(outstanding.reduce((sum, invoice) => sum + invoice.amount, 0)), tone: "amber" },
          { label: "Overdue", value: invoices.filter((invoice) => invoice.status === "Overdue").length, tone: "coral" },
        ].map((stat) => (
          <div className="mini-stat card card-pad" key={stat.label}>
            <span className={`stat-icon ${stat.tone}`}><FileText size={19} /></span>
            <div><strong>{stat.value}</strong><span>{stat.label}</span></div>
          </div>
        ))}
      </div>

      <div className="card card-pad">
        <DataTable
          columns={columns}
          rows={invoices}
          searchPlaceholder="Search invoices by client, ID or status…"
          searchKeys={["id", "client", "status"]}
          filters={[
            {
              key: "status",
              label: "All statuses",
              options: ["Paid", "Pending", "Overdue"].map((value) => ({ value, label: value })),
            },
          ]}
          pageSize={7}
          exportFileName="nexora-invoices"
        />
      </div>

      <div className="grid-2 mt-24">
        <Card>
          <CardHeader title="Outstanding invoices" subtitle="Follow up in order of age" action={<Badge tone="warning">{outstanding.length} open</Badge>} />
          <div className="card-body">
            <div className="stack">
              {outstanding.map((invoice) => (
                <div className="list-row" key={invoice.id}>
                  <span className={`stat-icon sm ${invoice.status === "Overdue" ? "coral" : "amber"}`}><FileText size={15} /></span>
                  <div className="list-main">
                    <strong>{invoice.client}</strong>
                    <small>{invoice.id} · due {invoice.due}</small>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="text-sm fw-700">{money(invoice.amount)}</div>
                    <Badge tone={statusTone(invoice.status)}>{invoice.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <CardHeader title="Billing settings" subtitle="Defaults for new invoices" />
          <div className="card-body">
            <div className="stack">
              {[
                ["Currency", "USD ($)"],
                ["Payment terms", "Net 14"],
                ["Late fee", "1.5% per month"],
                ["Invoice prefix", "INV-"],
              ].map(([label, value]) => (
                <div className="row-between" key={label}>
                  <span className="text-xs muted">{label}</span>
                  <strong className="text-sm">{value}</strong>
                </div>
              ))}
            </div>
            <div className="alert alert-info mt-16">
              <Mail size={16} />
              <div>
                <strong>Automatic reminders</strong>
                Overdue invoices trigger a reminder every 7 days.
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={`Invoice ${active?.id || ""}`}
        description={active ? `${active.client} · issued ${active.issued}` : ""}
        size={620}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setActive(null)}>Close</button>
            <button type="button" className="btn btn-outline" onClick={() => window.print()}><Printer size={15} /> Print</button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                showToast.success("Invoice sent", { description: `${active?.id} was emailed to ${active?.client} (demo).` });
                setActive(null);
              }}
            >
              <Send size={15} /> Send invoice
            </button>
          </>
        }
      >
        {active ? (
          <div className="invoice-doc">
            <div className="invoice-doc-head">
              <div>
                <span className="invoice-logo">NEXORA</span>
                <p className="text-xs muted mt-8">Nexora Studio<br />14 Lisbon Avenue, Portugal</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <Badge tone={statusTone(active.status)}>{active.status}</Badge>
                <p className="text-xs muted mt-8">Due {active.due}</p>
              </div>
            </div>
            <div className="invoice-to">
              <span className="text-xs muted">Billed to</span>
              <strong>{active.client}</strong>
              <span className="text-xs muted">billing@{active.client.toLowerCase().replace(/\s+/g, "")}.com</span>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Description</th><th>Qty</th><th>Rate</th><th style={{ textAlign: "right" }}>Amount</th></tr>
                </thead>
                <tbody>
                  <tr><td>Product design retainer</td><td>1</td><td>{money(Math.round(active.amount * 0.6))}</td><td style={{ textAlign: "right" }}>{money(Math.round(active.amount * 0.6))}</td></tr>
                  <tr><td>Engineering implementation</td><td>1</td><td>{money(Math.round(active.amount * 0.3))}</td><td style={{ textAlign: "right" }}>{money(Math.round(active.amount * 0.3))}</td></tr>
                  <tr><td>Support & maintenance</td><td>1</td><td>{money(Math.round(active.amount * 0.1))}</td><td style={{ textAlign: "right" }}>{money(Math.round(active.amount * 0.1))}</td></tr>
                </tbody>
              </table>
            </div>
            <div className="invoice-totals">
              <div><span>Subtotal</span><strong>{money(active.amount)}</strong></div>
              <div><span>Tax (0%)</span><strong>$0</strong></div>
              <div className="grand"><span>Total due</span><strong>{money(active.amount)}</strong></div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
