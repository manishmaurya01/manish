import { useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Download, Plus, Wallet } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { Card, CardHeader } from "../../components/ui/Card";
import { transactions } from "../../data/appData";
import { showToast } from "../../utils/toast";

const money = (value) => `$${value.toLocaleString()}`;

export default function Transactions() {
  const [rows, setRows] = useState(transactions);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", category: "Client payment", amount: "", type: "Income", method: "Bank transfer" });

  const totals = useMemo(() => {
    const income = rows.filter((row) => row.type === "Income").reduce((sum, row) => sum + row.amount, 0);
    const expense = rows.filter((row) => row.type === "Expense").reduce((sum, row) => sum + row.amount, 0);
    return { income, expense, net: income - expense };
  }, [rows]);

  const columns = [
    {
      key: "name",
      label: "Transaction",
      render: (row) => (
        <div className="table-cell">
          <span className={`tx-icon ${row.type === "Income" ? "income" : "expense"}`}>
            {row.type === "Income" ? <ArrowDownLeft size={15} /> : <ArrowUpRight size={15} />}
          </span>
          <div>
            <div className="strong">{row.name}</div>
            <div className="text-xs muted">{row.id} · {row.method}</div>
          </div>
        </div>
      ),
    },
    { key: "category", label: "Category", render: (row) => <span className="text-xs">{row.category}</span> },
    { key: "date", label: "Date", render: (row) => <span className="text-xs muted">{row.date}</span> },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    {
      key: "amount",
      label: "Amount",
      render: (row) => (
        <span className={row.type === "Income" ? "amount-pos" : "amount-neg"}>
          {row.type === "Income" ? "+" : "−"}{money(row.amount)}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Finance"
        title="Transactions"
        subtitle="Every inflow and outflow across your connected accounts."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => showToast.success("Statement exported", { description: "A demo CSV statement was generated." })}>
              <Download size={15} /> Export
            </button>
            <Button size="sm" icon={Plus} onClick={() => setOpen(true)}>Add transaction</Button>
          </>
        }
      />

      <div className="grid-4 mb-16">
        {[
          { label: "Total income", value: money(totals.income), tone: "aqua" },
          { label: "Total expenses", value: money(totals.expense), tone: "coral" },
          { label: "Net movement", value: money(totals.net), tone: "primary" },
          { label: "Transactions", value: rows.length, tone: "violet" },
        ].map((stat) => (
          <div className="mini-stat card card-pad" key={stat.label}>
            <span className={`stat-icon ${stat.tone}`}><Wallet size={19} /></span>
            <div><strong>{stat.value}</strong><span>{stat.label}</span></div>
          </div>
        ))}
      </div>

      <div className="card card-pad">
        <DataTable
          columns={columns}
          rows={rows}
          searchPlaceholder="Search transactions by name, ID or method…"
          searchKeys={["name", "id", "method", "category"]}
          filters={[
            {
              key: "type",
              label: "All types",
              options: ["Income", "Expense"].map((value) => ({ value, label: value })),
            },
            {
              key: "status",
              label: "All statuses",
              options: ["Completed", "Pending", "Refunded"].map((value) => ({ value, label: value })),
            },
          ]}
          pageSize={8}
          exportFileName="nexora-transactions"
        />
      </div>

      <div className="grid-2 mt-16">
        <Card>
          <CardHeader title="Account balances" subtitle="Connected accounts" action={<Badge tone="success">Synced</Badge>} />
          <div className="card-body">
            <div className="stack">
              {[
                ["Operating account", "Bank of America •••• 4821", "$318,420", "primary"],
                ["Reserve account", "Mercury •••• 7740", "$124,980", "violet"],
                ["Tax reserve", "Chase •••• 1109", "$39,240", "aqua"],
              ].map(([name, detail, amount, tone]) => (
                <div className="list-row" key={name}>
                  <span className={`stat-icon ${tone} sm`}><Wallet size={15} /></span>
                  <div className="list-main">
                    <strong>{name}</strong>
                    <small>{detail}</small>
                  </div>
                  <strong className="text-sm">{amount}</strong>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <CardHeader title="Rules & automation" subtitle="How transactions are categorised" />
          <div className="card-body">
            <div className="stack">
              {[
                ["AWS", "Software · Expense", true],
                ["Stripe payout", "Client payment · Income", true],
                ["Payroll", "Payroll · Expense", false],
              ].map(([rule, effect, active]) => (
                <div className="row-between" key={rule}>
                  <div>
                    <div className="text-sm fw-700">{rule}</div>
                    <div className="text-xs muted">{effect}</div>
                  </div>
                  <Badge tone={active ? "success" : "neutral"}>{active ? "Active" : "Paused"}</Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add transaction"
        description="Record a manual income or expense entry. Stored locally for this demo."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" form="tx-form" className="btn"><Plus size={15} /> Add transaction</button>
          </>
        }
      >
        <form
          id="tx-form"
          className="stack"
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.name.trim() || !Number(draft.amount)) {
              showToast.warning("Missing details", { description: "Add a description and an amount." });
              return;
            }
            setRows((current) => [
              {
                id: `TXN-${9022 + current.length}`,
                name: draft.name.trim(),
                category: draft.category,
                amount: Number(draft.amount),
                type: draft.type,
                status: "Completed",
                date: "Dec 04, 2026",
                method: draft.method,
              },
              ...current,
            ]);
            showToast.success("Transaction added", { description: `${draft.type} of ${money(Number(draft.amount))} recorded (demo).` });
            setDraft({ name: "", category: "Client payment", amount: "", type: "Income", method: "Bank transfer" });
            setOpen(false);
          }}
        >
          <div className="field">
            <label htmlFor="tx-name">Description</label>
            <input id="tx-name" className="input" placeholder="e.g. Client payment" value={draft.name} onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))} />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="tx-type">Type</label>
              <select id="tx-type" className="select" value={draft.type} onChange={(event) => setDraft((current) => ({ ...current, type: event.target.value }))}>
                <option>Income</option>
                <option>Expense</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="tx-amount">Amount</label>
              <input id="tx-amount" type="number" className="input" placeholder="0" value={draft.amount} onChange={(event) => setDraft((current) => ({ ...current, amount: event.target.value }))} />
            </div>
            <div className="field">
              <label htmlFor="tx-category">Category</label>
              <select id="tx-category" className="select" value={draft.category} onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}>
                {["Client payment", "Software", "Payroll", "Tax", "Operations", "Marketing", "Travel"].map((value) => <option key={value}>{value}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="tx-method">Method</label>
              <select id="tx-method" className="select" value={draft.method} onChange={(event) => setDraft((current) => ({ ...current, method: event.target.value }))}>
                {["Bank transfer", "Corporate card", "Stripe", "ACH", "PayPal"].map((value) => <option key={value}>{value}</option>)}
              </select>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
