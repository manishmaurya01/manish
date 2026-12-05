import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import Badge from "../ui/Badge";

/**
 * Reusable wallet card used across the finance module.
 * Displays balance, provider, type and last synced status.
 */
export default function WalletCard({ wallet }) {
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
  const toneClass = `tone-${tone}`;

  return (
    <div className="card card-pad" data-wallet={id}>
      <div className="row-between">
        <div>
          <div className="text-xs muted">{provider}</div>
          <div className="text-sm fw-700">{name}</div>
          <div className="text-xs muted">{type} wallet</div>
        </div>
        <Badge tone={tone}>{type}</Badge>
      </div>
      <div className="row-between mt-16">
        <div>
          <div className="text-xs muted">Available balance</div>
          <div className={`text-lg fw-700 ${toneClass}`}>
            ₹{balance.toLocaleString()}
          </div>
          <div className="row-between mt-12">
            <div className="text-xs muted flex items-center gap-4">
              <TrendIcon size={12} />
              <span className={isUp ? "text-success" : "text-error"}>
                {change}
              </span>
            </div>
            <span className="text-xs muted">Synced {lastSynced}</span>
          </div>
        </div>
        <span className="stat-icon tone-primary">
          <Wallet size={16} strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}
