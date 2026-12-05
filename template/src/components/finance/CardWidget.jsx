import { CreditCard, Wallet, Lock } from "lucide-react";
import Badge from "../ui/Badge";

/**
 * Reusable credit/debit card widget.
 */
export default function CardWidget({ card, compact = false }) {
  const {
    id,
    name,
    last4,
    holder,
    type,
    limit,
    spent,
    available,
    status,
    tone = "primary",
  } = card;
  const usedPercent = limit ? Math.round((spent / limit) * 100) : 0;
  const isActive = status === "Active";

  return (
    <div
      className={`card card-pad ${compact ? "compact-card" : ""}`}
      data-card={id}
    >
      <div className="row-between mb-10">
        <div className="flex items-center gap-8">
          <span className={`stat-icon ${tone}`}>
            <CreditCard size={16} strokeWidth={2} />
          </span>
          <div>
            <div className="text-sm fw-700">{name}</div>
            <div className="text-xs muted">{type} card</div>
          </div>
        </div>
        <Badge tone={isActive ? "success" : "danger"}>
          {isActive ? "Active" : "Blocked"}
        </Badge>
      </div>

      <div className="card-body mb-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="text-xs muted">Card number</div>
            <div className="mono text-lg fw-700">•••• •••• •••• {last4}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="text-xs muted">Holder</div>
            <div className="text-sm fw-700 truncate" style={{ maxWidth: 130 }}>
              {holder}
            </div>
          </div>
        </div>
        <div className="row-between text-xs mb-14">
          <span className="muted">Limit</span>
          <strong>₹{limit.toLocaleString()}</strong>
        </div>
        <div className="row-between text-xs mb-10">
          <span className="muted">Spent</span>
          <strong>₹{spent.toLocaleString()}</strong>
        </div>
        <div className="progress thin mb-12" style={{ height: "6px" }}>
          <span
            style={{
              width: `${Math.min(usedPercent, 100)}%`,
              backgroundColor: `var(--${tone})`,
              borderRadius: "99px",
            }}
          />
        </div>
        <div className="row-between">
          <span className="text-xs muted">Available</span>
          <strong className="text-sm fw-700">₹{available.toLocaleString()}</strong>
        </div>
      </div>

      <div className="flex items-center justify-between mt-10">
        <div className="text-xs muted flex items-center gap-4">
          <Wallet size={13} />
          <span>Available to spend</span>
        </div>
        <span className={`stat-icon ${isActive ? "success" : "danger"}`}>
          <Lock size={13} strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}
