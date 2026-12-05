import { CreditCard, Download, RefreshCw, Send, Wallet } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { Card, CardHeader } from "../../components/ui/Card";
import DonutCard from "../../components/charts/DonutCard";
import { payments } from "../../data/appData";
import { showToast } from "../../utils/toast";

const money = (value) => `$${value.toLocaleString()}`;

export default function Payments() {
  const columns = [
    {
      key: "id",
      label: "Payment",
      render: (row) => (
        <div>
          <div className="strong">{row.id}</div>
          <div className="text-xs muted">{row.reference} · {row.method}</div>
        </div>
      ),
    },
    {
      key: "customer",
      label: "Customer",
      render: (row) => <span className="text-sm fw-700">{row.customer}</span>,
    },
    { key: "date", label: "Date", render: (row) => <span className="text-xs muted">{row.date}</span> },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    { key: "amount", label: "Amount", render: (row) => <span className="strong">{money(row.amount)}</span> },
    {
      key: "action",
      label: "",
      sortable: false,
      render: (row) => (
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => showToast.info("Payment receipt", { description: `${row.id} · ${money(row.amount)} (demo).` })}
        >
          Receipt
        </button>
      ),
    },
  ];

  const completed = payments.filter((payment) => payment.status === "Completed");

  return (
    <div>
      <PageHeader
        eyebrow="Finance"
        title="Payments"
        subtitle="Monitor incoming payments, settlement status and payout methods."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => showToast.success("Payments reconciled", { description: "All completed payments are matched (demo)." })}>
              <RefreshCw size={15} /> Reconcile
            </button>
            <Button size="sm" icon={Download} onClick={() => showToast.success("Payouts exported", { description: "A demo CSV was generated." })}>Export</Button>
          </>
        }
      />

      <div className="grid-4 mb-16">
        {[
          { label: "Received", value: money(completed.reduce((sum, item) => sum + item.amount, 0)), icon: Wallet, tone: "aqua" },
          { label: "Payments", value: payments.length, icon: CreditCard, tone: "primary" },
          { label: "Processing", value: payments.filter((item) => item.status === "Processing").length, icon: RefreshCw, tone: "amber" },
          { label: "Failed / refunded", value: payments.filter((item) => ["Failed", "Refunded"].includes(item.status)).length, icon: Send, tone: "coral" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="mini-stat card card-pad" key={stat.label}>
              <span className={`stat-icon ${stat.tone}`}><Icon size={19} /></span>
              <div><strong>{stat.value}</strong><span>{stat.label}</span></div>
            </div>
          );
        })}
      </div>

      <div className="grid-2-1 mb-16">
        <div className="card card-pad">
          <DataTable
            columns={columns}
            rows={payments}
            searchPlaceholder="Search payments by customer, reference or ID…"
            searchKeys={["id", "reference", "customer", "method"]}
            filters={[
              {
                key: "status",
                label: "All statuses",
                options: ["Completed", "Processing", "Pending", "Failed", "Refunded"].map((value) => ({ value, label: value })),
              },
              {
                key: "method",
                label: "All methods",
                options: ["Bank transfer", "Stripe", "PayPal", "ACH", "Card"].map((value) => ({ value, label: value })),
              },
            ]}
            pageSize={6}
            exportFileName="nexora-payments"
          />
        </div>

        <DonutCard
          title="Payment methods"
          subtitle="Share of collected volume"
          labels={["Bank transfer", "Stripe", "PayPal", "ACH", "Card"]}
          values={[46, 24, 12, 11, 7]}
          colors={["#367efd", "#8b5cf6", "#20beb8", "#f5a623", "#ef6461"]}
          centerValue="$41.8k"
          centerLabel="This week"
        />
      </div>

      <div className="grid-3">
        <Card>
          <CardHeader title="Next payout" subtitle="Scheduled settlement" action={<Badge tone="primary">Dec 06</Badge>} />
          <div className="card-body">
            <div className="big-number">$18,420</div>
            <p className="text-xs muted">Operating account ·•••• 4821</p>
            <div className="divider my-16" />
            <div className="row-between"><span className="text-xs muted">Fees</span><strong className="text-sm">$84.20</strong></div>
            <div className="row-between mt-8"><span className="text-xs muted">Net payout</span><strong className="text-sm">$18,335.80</strong></div>
          </div>
        </Card>
        <Card>
          <CardHeader title="Failed payments" subtitle="Retry or contact the customer" />
          <div className="card-body">
            {payments.filter((payment) => payment.status === "Failed").map((payment) => (
              <div className="list-row" key={payment.id}>
                <span className="stat-icon coral sm"><Send size={14} /></span>
                <div className="list-main"><strong>{payment.customer}</strong><small>{payment.reference} · {money(payment.amount)}</small></div>
                <button type="button" className="btn btn-soft btn-sm" onClick={() => showToast.success("Retry queued", { description: `${payment.id} will be retried (demo).` })}>Retry</button>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Settlement health" subtitle="Last 30 days" action={<Badge tone="success">On track</Badge>} />
          <div className="card-body">
            <div className="stack">
              {[
                ["Auto-matched", "94%", 94],
                ["Manually reviewed", "4%", 4],
                ["Unresolved", "2%", 2],
              ].map(([label, value, percent]) => (
                <div key={label}>
                  <div className="row-between mb-8"><span className="text-xs fw-700">{label}</span><span className="text-xs muted">{value}</span></div>
                  <div className="progress thin"><span style={{ width: `${percent}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
