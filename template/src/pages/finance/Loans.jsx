import { Landmark, Banknote, Download, Clock, Plus } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { CardHeader } from "../../components/ui/Card";
import DonutCard from "../../components/charts/DonutCard";
import { LoanCard } from "../../components/finance";
import { loans } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const money = (value) => `₹${value.toLocaleString()}`;

export default function Loans() {
  const totalSanctioned = loans.reduce((sum, l) => sum + l.amount, 0);
  const totalEmi = loans.reduce((sum, l) => sum + l.emi, 0);
  const activeLoans = loans.filter((l) => l.status === "Active" || l.status === "Approved").length;
  const pendingLoans = loans.filter((l) => l.status === "Pending" || l.status === "In Review").length;

  const columns = [
    {
      key: "applicant",
      label: "Applicant",
      render: (row) => (
        <div className="table-cell">
          <div className="text-sm fw-700">{row.applicant}</div>
          <div className="text-xs muted">{row.type}</div>
        </div>
      ),
    },
    { key: "amount", label: "Amount", render: (row) => <span className="strong">{money(row.amount)}</span> },
    { key: "emi", label: "EMI", render: (row) => <span className="strong">{money(row.emi)}</span> },
    { key: "interest", label: "Interest", render: (row) => <span className="text-xs">{row.interest}</span> },
    { key: "tenure", label: "Tenure", render: (row) => <span className="text-xs">{row.tenure}</span> },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    {
      key: "stage",
      label: "Stage",
      render: (row) => <span className="text-xs muted">{row.stage}</span>,
    },
    {
      key: "action",
      label: "",
      sortable: false,
      render: () => (
        <button type="button" className="btn btn-ghost btn-sm">
          Manage
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Finance · Loans (LOS / LMS)"
        title="Loans"
        subtitle="Loan origination and management: track applications, approvals and repayments."
        actions={
          <>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => showToast.success("Loan book refreshed", { description: "All loan statuses synced (demo)." })}
            >
              <Clock size={16} strokeWidth={2} /> Refresh
            </button>
            <Button size="sm" icon={Download} onClick={() => showToast.success("Loan report exported", { description: "A demo CSV was generated." })}>Export</Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        <div className="card card-pad">
          <span className="stat-icon">
            <Landmark size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{money(totalSanctioned)}</strong>
            <span className="text-xs muted">Sanctioned amount</span>
          </div>
        </div>
        <div className="card card-pad">
          <span className="stat-icon">
            <Banknote size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{activeLoans}</strong>
            <span className="text-xs muted">Active loans</span>
          </div>
        </div>
        <div className="card card-pad">
          <span className="stat-icon">
            <Clock size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{pendingLoans}</strong>
            <span className="text-xs muted">Pending / review</span>
          </div>
        </div>
        <div className="card card-pad">
          <span className="stat-icon">
            <Banknote size={16} strokeWidth={2} />
          </span>
          <div>
            <strong>{money(totalEmi)}</strong>
            <span className="text-xs muted">Monthly EMI total</span>
          </div>
        </div>
      </div>

      <div className="grid-2-1 mb-24">
        <div className="card card-pad">
          <CardHeader
            title="Loan accounts"
            subtitle="LOS / LMS loan records"
            action={<Button size="sm" icon={Plus} onClick={() => showToast.success("Application opened", { description: "New loan application form opened (demo)." })}>New application</Button>}
          />
          <div className="card-body">
            <div className="stack">
              {loans.map((loan) => (
                <LoanCard key={loan.id} loan={loan} />
              ))}
            </div>
          </div>
        </div>

        <DonutCard
          title="Loan status mix"
          subtitle="Share of loan book by status"
          labels={["Approved / Active", "Pending", "In Review"]}
          values={[activeLoans, pendingLoans, Math.max(0, loans.length - activeLoans - pendingLoans)]}
          colors={["var(--success)", "var(--warning)", "var(--violet)"]}
          centerValue={`${Math.round((activeLoans / loans.length) * 100)}%`}
          centerLabel="Active"
        />
      </div>

      <div className="card card-pad">
        <CardHeader
          title="Loan register"
          subtitle="Full loan ledger for servicing and collections"
        />
        <div className="card-body">
          <DataTable
            columns={columns}
            rows={loans}
            searchPlaceholder="Search by applicant, type or stage…"
            searchKeys={["applicant", "type", "stage"]}
            filters={[
              {
                key: "status",
                label: "All statuses",
                options: ["Approved", "Pending", "In Review", "Active"].map((value) => ({ value, label: value })),
              },
              {
                key: "type",
                label: "All types",
                options: ["Term Loan", "Working Capital", "Equipment Loan", "Line of Credit"].map((value) => ({ value, label: value })),
              },
            ]}
            pageSize={6}
            exportFileName="nexora-loans"
          />
        </div>
      </div>
    </div>
  );
}
