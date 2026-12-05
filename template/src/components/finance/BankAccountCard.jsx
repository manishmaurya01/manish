import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import Badge from "../ui/Badge";

/**
 * Reusable bank account card.
 */
export default function BankAccountCard({ account }) {
  const {
    id,
    name,
    bank,
    account: accountNumber,
    balance,
    change,
    tone = "primary",
  } = account;
  const isUp = !change.startsWith("-");
  const TrendIcon = isUp ? TrendingUp : TrendingDown;
  const toneClass = `tone-${tone}`;

  return (
    <div className="card card-pad" data-account={id}>
      <div className="row-between mb-16">
        <div>
          <div className="text-sm fw-700">{name}</div>
          <div className="text-xs muted">{bank} · {accountNumber}</div>
        </div>
        <Badge tone={tone}>
          {tone.charAt(0).toUpperCase() + tone.slice(1)}
        </Badge>
      </div>
      <div className="row-between">
        <div>
          <div className="text-xs muted">Available balance</div>
          <div className={`text-lg fw-700 ${toneClass}`}>
            ₹{balance.toLocaleString()}
          </div>
        </div>
        <span className="stat-icon tone-primary">
          <Wallet size={16} strokeWidth={2} />
        </span>
      </div>
      <div className="mt-16">
        <div className="text-xs muted flex items-center gap-4">
          <TrendIcon size={12} />
          <span className={isUp ? "text-success" : "text-error"}>{change}</span>
        </div>
      </div>
    </div>
  );
}
