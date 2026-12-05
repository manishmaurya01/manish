import { CreditCard, Wallet, Lock, Plus } from "lucide-react";
import Badge from "../ui/Badge";

/**
 * Reusable credit/debit card widget.
 */
export default function CardWidget({ card, onRemove, onAddPayment }) {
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
  const toneClass = `tone-${tone}`;

  const handleRemove = (e) => {
    e.stopPropagation();
    if (onRemove) onRemove(id);
  };

  const handleAddPayment = (e) => {
    e.stopPropagation();
    if (onAddPayment) onAddPayment(id);
  };

  return (
    <div className="card card-pad" data-card={id}>
      <div className="row-between mb-16">
        <div className="flex items-center gap-10">
          <span className="stat-icon tone-primary">
            <CreditCard size={16} strokeWidth={2} />
          </span>
          <div>
            <div className="text-sm fw-700">{name}</div>
            <div className="text-xs muted flex items-center gap-6">
              <Badge tone={tone}>{network}</Badge>
              <span>{type} card</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <Badge tone={isActive ? "success" : "error"}>
            {isActive ? "Active" : "Blocked"}
          </Badge>
          {onRemove ? (
            <button
              type="button"
              className="btn-icon sm"
              onClick={handleRemove}
              aria-label="Remove card"
            >
              <Lock size={14} strokeWidth={2} />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs muted">Card number</div>
            <div className="mono text-lg fw-700">
              •••• •••• •••• {last4}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs muted">Holder</div>
            <div className="text-sm fw-700 truncate">{holder}</div>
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
        <div className="progress thin mb-16">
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
          <strong className={`text-sm fw-700 ${toneClass}`}>
            ₹{available.toLocaleString()}
          </strong>
        </div>
      </div>

      <div className="mt-16 row-between">
        <div className="text-xs muted flex items-center gap-4">
          <Wallet size={14} />
          <span>Available to spend</span>
        </div>
        {onAddPayment ? (
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={handleAddPayment}
          >
            <Plus size={14} /> Add payment
          </button>
        ) : null}
      </div>
    </div>
  );
}
