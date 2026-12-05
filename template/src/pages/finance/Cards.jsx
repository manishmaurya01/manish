import { CreditCard, Wallet, Download, RefreshCw } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { CardHeader } from "../../components/ui/Card";
import DonutCard from "../../components/charts/DonutCard";
import { CardWidget } from "../../components/finance";
import { cards } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const money = (value) => `₹${value.toLocaleString()}`;

export default function Cards() {
  const totalLimit = cards.reduce((sum, c) => sum + c.limit, 0);
  const totalSpent = cards.reduce((sum, c) => sum + c.spent, 0);
  const totalAvailable = cards.reduce((sum, c) => sum + c.available, 0);
  const activeCards = cards.filter((c) => c.status === "Active").length;

  const columns = [
    {
      key: "name",
      label: "Card",
      render: (row) => (
        <div className="table-cell">
          <div className="text-sm fw-700">{row.name}</div>
          <div className="text-xs muted">•••• {row.last4} · {row.type}</div>
        </div>
      ),
    },
    { key: "holder", label: "Holder", render: (row) => <span className="text-sm fw-700">{row.holder}</span> },
    { key: "limit", label: "Limit", render: (row) => <span className="strong">{money(row.limit)}</span> },
    { key: "spent", label: "Spent", render: (row) => <span className="strong">{money(row.spent)}</span> },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    {
      key: "action",
      label: "",
      sortable: false,
      render: () => (
        <button type="button" className="btn btn-ghost btn-sm">
          Freeze
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Finance · Cards"
        title="Corporate cards"
        subtitle="Issue, freeze and track corporate, virtual and prepaid cards."
        actions={
          <>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => showToast.success("Cards refreshed", { description: "All card balances synced (demo)." })}
            >
              <RefreshCw size={15} /> Refresh
            </button>
            <Button size="sm" icon={Download} onClick={() => showToast.success("Card report exported", { description: "A demo CSV was generated." })}>Export</Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        <div className="mini-stat card card-pad">
          <span className="stat-icon primary">
            <CreditCard size={19} />
          </span>
          <div>
            <strong>{cards.length}</strong>
            <span>Cards issued</span>
          </div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon aqua">
            <Wallet size={19} />
          </span>
          <div>
            <strong>{money(totalLimit)}</strong>
            <span>Total limit</span>
          </div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon violet">
            <Wallet size={19} />
          </span>
          <div>
            <strong>{money(totalSpent)}</strong>
            <span>Total spent</span>
          </div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon success">
            <CreditCard size={19} />
          </span>
          <div>
            <strong>{activeCards}</strong>
            <span>Active cards</span>
          </div>
        </div>
      </div>

      <div className="grid-2-1 mb-24">
        <div className="card card-pad">
          <CardHeader
            title="Cards"
            subtitle={`${activeCards} of ${cards.length} cards active`}
          />
          <div className="card-body">
            <div className="stack">
              {cards.map((card) => (
                <CardWidget key={card.id} card={card} />
              ))}
            </div>
          </div>
        </div>

        <DonutCard
          title="Card utilisation"
          subtitle="Spent against total limit"
          labels={["Utilised", "Available"]}
          values={[totalSpent, totalAvailable]}
          colors={["#8b5cf6", "#20beb8"]}
          centerValue={`${Math.round((totalSpent / totalLimit) * 100)}%`}
          centerLabel="Utilised"
        />
      </div>

      <div className="card card-pad">
        <CardHeader
          title="Card transactions"
          subtitle="Recent card spends"
          action={<Badge tone="info">All cards</Badge>}
        />
        <div className="card-body">
          <DataTable
            columns={columns}
            rows={cards}
            searchPlaceholder="Search cards by holder, name or last 4…"
            searchKeys={["name", "holder", "last4", "type"]}
            filters={[
              {
                key: "type",
                label: "All types",
                options: ["Corporate", "Business", "Virtual", "Prepaid"].map((value) => ({ value, label: value })),
              },
              {
                key: "status",
                label: "All statuses",
                options: ["Active", "Blocked"].map((value) => ({ value, label: value })),
              },
            ]}
            pageSize={6}
            exportFileName="nexora-cards"
          />
        </div>
      </div>
    </div>
  );
}
