import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cx } from "../../utils/cx";

const toneColors = {
  primary: "#367efd",
  violet: "#8b5cf6",
  aqua: "#20beb8",
  amber: "#e79b21",
  coral: "#ef6461",
};

function Sparkline({ points = [], color }) {
  if (!points.length) return null;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const spread = max - min || 1;
  const width = 84;
  const height = 34;
  const coords = points.map((value, index) => {
    const x = (index / (points.length - 1)) * width;
    const y = height - ((value - min) / spread) * (height - 4) - 2;
    return `${x},${y}`;
  });
  const line = `M${coords.join(" L")}`;
  const area = `${line} L${width},${height} L0,${height} Z`;
  const id = `spark-${color?.replace("#", "")}`;

  return (
    <svg
      className="stat-spark"
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path
        d={line}
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  tone = "primary",
  change,
  trend = "up",
  hint = "vs last month",
  spark,
  className,
}) {
  const color = toneColors[tone] || toneColors.primary;
  return (
    <div className={cx("stat-card", className)}>
      <div className="stat-top">
        <div>
          <div className="stat-label">{label}</div>
          <div className="stat-value">{value}</div>
        </div>
        {Icon ? (
          <span className={`stat-icon ${tone}`}>
            <Icon size={20} strokeWidth={2} />
          </span>
        ) : null}
      </div>
      <div className="stat-bottom">
        {change ? (
          <span className={cx("trend", trend)}>
            {trend === "up" ? (
              <ArrowUpRight size={13} />
            ) : (
              <ArrowDownRight size={13} />
            )}
            {change}
          </span>
        ) : null}
        <span>{hint}</span>
      </div>
      {spark ? <Sparkline points={spark} color={color} /> : null}
    </div>
  );
}
