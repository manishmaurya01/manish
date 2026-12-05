import { Landmark, Banknote, Clock } from "lucide-react";
import Badge from "../ui/Badge";

/**
 * Reusable loan card used by the loans (LOS / LMS) section.
 */
export default function LoanCard({ loan }) {
  const {
    id,
    applicant,
    type,
    amount,
    status,
    stage,
    interest,
    tenure,
    emi,
  } = loan;

  const statusToneMap = {
    Approved: "success",
    Active: "success",
    Pending: "warning",
    "In Review": "info",
  };

  const getNextAction = (s) => {
    if (s === "Pending") return "Complete underwriting";
    if (s === "In Review") return "Verify documents";
    return "Track repayment";
  };

  return (
    <div className="card card-pad" data-loan={id}>
      <div className="row-between mb-16">
        <div className="flex items-center gap-10">
          <span className="stat-icon tone-primary">
            <Landmark size={16} strokeWidth={2} />
          </span>
          <div>
            <div className="text-sm fw-700">{applicant}</div>
            <div className="text-xs muted">{type}</div>
          </div>
        </div>
        <Badge tone={statusToneMap[status] || "neutral"}>
          {status}
        </Badge>
      </div>

      <div className="grid-4 mb-16">
        <div>
          <div className="text-xs muted">Sanctioned amount</div>
          <div className="text-lg fw-700">₹{amount.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-xs muted">Interest rate</div>
          <div className="text-lg fw-700">{interest}</div>
        </div>
        <div>
          <div className="text-xs muted">Tenure</div>
          <div className="text-lg fw-700">{tenure}</div>
        </div>
        <div>
          <div className="text-xs muted">EMI</div>
          <div className="text-lg fw-700">₹{emi.toLocaleString()}</div>
        </div>
      </div>

      <div className="row-between mb-16">
        <span className="text-xs muted">Stage</span>
        <span className="text-sm fw-700">{stage}</span>
      </div>
      <div className="row-between mb-16">
        <span className="text-xs muted">Next action</span>
        <span className="text-sm fw-700">{getNextAction(status)}</span>
      </div>

      <div className="mt-16 row-between">
        <div className="text-xs muted flex items-center gap-4">
          <Clock size={14} />
          <span>Loan management system</span>
        </div>
        <span className="stat-icon tone-primary">
          <Banknote size={14} strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}
