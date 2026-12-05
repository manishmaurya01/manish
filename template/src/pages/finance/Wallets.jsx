import { Wallet, Banknote, Download, Send, TrendingUp } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { CardHeader } from "../../components/ui/Card";
import DonutCard from "../../components/charts/DonutCard";
import {
  WalletCard,
  BankAccountCard,
} from "../../components/finance";
import { wallets, bankAccounts, upiPayments } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const money = (value) => `₹${value.toLocaleString()}`;

export default function Wallets() {
  const totalBalance = wallets.reduce((sum, w) => sum + w.balance, 0);
  const totalBank = bankAccounts.reduce((sum, a) => sum + a.balance, 0);
  const upiVolume = upiPayments
    .filter((p) => p.status === "Completed")
    .reduce((sum, p) => sum + p.amount, 0);

  const upiColumns = [
    {
      key: "customer",
      label: "Customer",
      render: (row) => (
        <div className="table-cell">
          <div className="text-sm fw-700">{row.customer}</div>
          <div className="text-xs muted">{row.vpa} · {row.method}</div>
        </div>
      ),
    },
    { key: "date", label: "Date", render: (row) => <span className="text-xs muted">{row.date}</span> },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    { key: "amount", label: "Amount", render: (row) => <span className="strong">{money(row.amount)}</span> },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Finance · Wallets"
        title="Wallets & accounts"
        subtitle="Business wallets, bank accounts and UPI payment rails in one place."
        actions={
          <>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => showToast.success("Wallets reconciled", { description: "All wallet balances matched (demo)." })}
            >
              <Send size={15} /> Reconcile
            </button>
            <Button size="sm" icon={Download} onClick={() => showToast.success("Statement exported", { description: "A demo CSV was generated." })}>Export</Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        <div className="mini-stat card card-pad">
          <span className="stat-icon primary">
            <Wallet size={19} />
          </span>
          <div>
            <strong>{money(totalBalance)}</strong>
            <span>Wallet balance</span>
          </div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon aqua">
            <Banknote size={19} />
          </span>
          <div>
            <strong>{money(totalBank)}</strong>
            <span>Bank balances</span>
          </div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon violet">
            <Send size={19} />
          </span>
          <div>
            <strong>{money(upiVolume)}</strong>
            <span>UPI volume (completed)</span>
          </div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon primary">
            <TrendingUp size={19} />
          </span>
          <div>
            <strong>{wallets.length + bankAccounts.length}</strong>
            <span>Connected accounts</span>
          </div>
        </div>
      </div>

      <div className="grid-2-1 mb-24">
        <div className="card card-pad">
          <CardHeader
            title="Wallets"
            subtitle="Nexora Pay and partner wallets"
            action={<Button to="/finance/upi" variant="ghost" size="sm" icon={Send}>UPI payments</Button>}
          />
          <div className="card-body">
            <div className="stack">
              {wallets.map((wallet) => (
                <WalletCard key={wallet.id} wallet={wallet} />
              ))}
            </div>
          </div>
        </div>

        <DonutCard
          title="UPI methods"
          subtitle="Share of completed UPI volume"
          labels={["GPay", "PhonePe", "Paytm"]}
          values={[42, 38, 20]}
          colors={["#367efd", "#8b5cf6", "#20beb8"]}
          centerValue={money(upiVolume)}
          centerLabel="This week"
        />
      </div>

      <div className="card card-pad">
        <CardHeader
          title="Bank accounts"
          subtitle="Connected banking accounts"
          action={<Badge tone="success" dot>Synced</Badge>}
        />
        <div className="card-body">
          <div className="stack">
            {bankAccounts.map((account) => (
              <BankAccountCard key={account.id} account={account} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid-2 mt-24">
        <div className="card card-pad">
          <CardHeader title="Recent UPI payments" subtitle="GPay · PhonePe · Paytm" />
          <div className="card-body">
            <div className="stack">
              {upiPayments.slice(0, 6).map((payment) => (
                <div key={payment.id} className="list-row">
                  <span className={`stat-icon ${payment.tone} sm`}>
                    <Send size={13} strokeWidth={2} />
                  </span>
                  <div className="list-main" style={{ minWidth: 0 }}>
                    <strong>{payment.customer}</strong>
                    <small>{payment.vpa} · {payment.method}</small>
                  </div>
                  <span className="text-xs muted">{payment.date}</span>
                  <Badge tone={statusTone(payment.status)} dot>{payment.status}</Badge>
                  <strong className="text-sm">{money(payment.amount)}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card card-pad">
          <CardHeader title="UPI transaction history" subtitle="Search and filter" />
          <div className="card-body">
            <DataTable
              columns={upiColumns}
              rows={upiPayments}
              searchPlaceholder="Search by customer, VPA or method…"
              searchKeys={["customer", "vpa", "method"]}
              filters={[
                {
                  key: "status",
                  label: "All statuses",
                  options: ["Completed", "Pending", "Failed"].map((value) => ({ value, label: value })),
                },
                {
                  key: "method",
                  label: "All methods",
                  options: ["GPay", "PhonePe", "Paytm"].map((value) => ({ value, label: value })),
                },
              ]}
              pageSize={6}
              exportFileName="nexora-upi-payments"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
