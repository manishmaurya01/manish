import { Send, CheckCircle2, AlertCircle, Download, RefreshCw } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { CardHeader } from "../../components/ui/Card";
import DonutCard from "../../components/charts/DonutCard";
import { UpiTransactionRow } from "../../components/finance";
import { upiPayments } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const money = (value) => `₹${value.toLocaleString()}`;

export default function UpiPayments() {
  const totalVolume = upiPayments.reduce((sum, p) => sum + p.amount, 0);
  const completed = upiPayments.filter((p) => p.status === "Completed");
  const completedVolume = completed.reduce((sum, p) => sum + p.amount, 0);
  const successRate = upiPayments.length ? Math.round((completed.length / upiPayments.length) * 100) : 0;
  const failed = upiPayments.filter((p) => p.status === "Failed").length;

  const methodVolume = {
    GPay: upiPayments.filter((p) => p.method === "GPay" && p.status === "Completed").reduce((sum, p) => sum + p.amount, 0),
    PhonePe: upiPayments.filter((p) => p.method === "PhonePe" && p.status === "Completed").reduce((sum, p) => sum + p.amount, 0),
    Paytm: upiPayments.filter((p) => p.method === "Paytm" && p.status === "Completed").reduce((sum, p) => sum + p.amount, 0),
  };

  return (
    <div>
      <PageHeader
        eyebrow="Finance · UPI Payments"
        title="UPI payments"
        subtitle="GPay, PhonePe and Paytm transactions — collect, track and reconcile UPI payments."
        actions={
          <>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => showToast.success("UPI reconciled", { description: "All UPI payments matched (demo)." })}
            >
              <RefreshCw size={16} strokeWidth={2} /> Reconcile
            </button>
            <Button size="sm" icon={Download} onClick={() => showToast.success("UPI report exported", { description: "A demo CSV was generated." })}>Export</Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        <div className="card card-pad">
          <span className="stat-icon">
            <Send size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{money(totalVolume)}</strong>
            <span className="text-xs muted">Total UPI volume</span>
          </div>
        </div>
        <div className="card card-pad">
          <span className="stat-icon">
            <CheckCircle2 size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{money(completedVolume)}</strong>
            <span className="text-xs muted">Completed volume</span>
          </div>
        </div>
        <div className="card card-pad">
          <span className="stat-icon">
            <CheckCircle2 size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{successRate}%</strong>
            <span className="text-xs muted">Success rate</span>
          </div>
        </div>
        <div className="card card-pad">
          <span className="stat-icon">
            <AlertCircle size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{failed}</strong>
            <span className="text-xs muted">Failed payments</span>
          </div>
        </div>
      </div>

      <div className="grid-2-1 mb-24">
        <div className="card card-pad">
          <CardHeader
            title="Recent UPI payments"
            subtitle="GPay · PhonePe · Paytm"
          />
          <div className="card-body">
            <div className="stack">
              {upiPayments.map((payment) => (
                <UpiTransactionRow key={payment.id} payment={payment} />
              ))}
            </div>
          </div>
        </div>

        <DonutCard
          title="Volume by UPI app"
          subtitle="Completed volume share"
          labels={Object.keys(methodVolume)}
          values={Object.values(methodVolume)}
          colors={["var(--primary)", "var(--success)", "var(--info)"]}
          centerValue={money(completedVolume)}
          centerLabel="Completed"
        />
      </div>

      <div className="card card-pad">
        <CardHeader title="UPI transaction log" subtitle="Search, filter and export UPI payments" />
        <div className="card-body">
          <DataTable
            columns={[
              {
                key: "customer",
                label: "Customer",
                render: (row) => (
                  <div className="table-cell min-w-0">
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
            ]}
            rows={upiPayments}
            searchPlaceholder="Search by customer, VPA or UPI app…"
            searchKeys={["customer", "vpa", "method"]}
            filters={[
              {
                key: "status",
                label: "All statuses",
                options: ["Completed", "Pending", "Failed"].map((value) => ({ value, label: value })),
              },
              {
                key: "method",
                label: "All UPI apps",
                options: ["GPay", "PhonePe", "Paytm"].map((value) => ({ value, label: value })),
              },
            ]}
            pageSize={6}
            exportFileName="nexora-upi-payments"
          />
        </div>
      </div>
    </div>
  );
}
