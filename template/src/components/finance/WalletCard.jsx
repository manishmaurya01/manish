import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import Badge from "../ui/Badge";

/**
 * Reusable wallet card used across the finance module.
 * Displays balance, provider, type and last synced status.
 */
export default function WalletCard({ wallet, compact = false }) {
  const {
    id,
    name,
    provider,
    type,
    balance,
    change,
    tone = "primary",
    lastSynced,
  } = wallet;
  const isUp = !change.startsWith("-");
  const TrendIcon = isUp ? TrendingUp : TrendingDown;

  return (
    <div
      className={`card ${compact ? "card-pad" : "mini-stat card card-pad"}`}
      data-wallet={id}
    >
      <div className="row-between">
        <div>
          <div className="text-xs muted">{provider}</div>
          <div className="text-sm fw-700">{name}</div>
          <div className="text-xs muted">{type} wallet</div>
        </div>
        <Badge tone={tone}>{type}</Badge>
      </div>
      <div className="row-between mt-12">
        <div>
          <div className="text-xs muted">Available balance</div>
          <div
            className="text-lg fw-700"
            style={{ color: `var(--${tone})` }}
          >
            ₹{balance.toLocaleString()}
          </div>
          <div className="row-between mt-8">
            <div className="text-xs muted flex items-center gap-4">
              <TrendIcon size={12} />
              <span className={isUp ? "text-success" : "text-danger"}>
                {change}
              </span>
            </div>
            <span className="text-xs muted">Synced {lastSynced}</span>
          </div>
        </div>
        <span className={`stat-icon ${tone}`}>
          <Wallet size={22} strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}
