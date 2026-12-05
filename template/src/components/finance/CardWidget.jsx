import { CreditCard, Wallet, Lock } from "lucide-react";
import Badge from "../ui/Badge";

/**
 * Reusable credit/debit card widget.
 */
export default function CardWidget({ card, compact = false, onRemove, onAddPayment }) {
  const {
    id,
    name,
    last4,
    holder,
    type,
    network,
    limit,
    spent,
    available,
    status,
    tone = "primary",
  } = card;
  const usedPercent = limit ? Math.round((spent / limit) * 100) : 0;
  const isActive = status === "Active";

  const handleRemove = (e) => {
    e.stopPropagation();
    if (onRemove) onRemove(id);
  };

  const handleAddPayment = (e) => {
    e.stopPropagation();
    if (onAddPayment) onAddPayment(id);
  };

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
            <div className="text-xs muted flex items-center gap-4">
              <Badge tone={tone}>{network}</Badge>
              <span>{type} card</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Badge tone={isActive ? "success" : "danger"}>
            {isActive ? "Active" : "Blocked"}
          </Badge>
          {onRemove ? (
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleRemove} title="Remove card">
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "26px", height: "26px", borderRadius: "6px", background: "var(--surface-3)" }}>
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </span>
            </button>
          ) : null}
        </div>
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
        <div className="flex items-center gap-6">
          <span className={`stat-icon ${isActive ? "success" : "danger"}`}>
            <Lock size={13} strokeWidth={2} />
          </span>
          {onAddPayment ? (
            <button type="button" className="btn btn-soft btn-sm" onClick={handleAddPayment}>
              <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                Add payment
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
