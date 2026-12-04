import { cx } from "../../utils/cx";

export default function ProgressBar({
  value = 0,
  tone = "primary",
  thin = false,
  className,
  label,
}) {
  return (
    <div>
      {label ? (
        <div className="row-between mb-8">
          <span className="text-xs muted">{label}</span>
          <span className="text-xs fw-700">{Math.round(value)}%</span>
        </div>
      ) : null}
      <div
        className={cx(
          "progress",
          tone !== "primary" && tone,
          thin && "thin",
          className,
        )}
        role="progressbar"
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
    </div>
  );
}
