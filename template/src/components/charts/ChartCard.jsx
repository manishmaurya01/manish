import { Chart } from "react-chartjs-2";
import { Card, CardHeader } from "../ui/Card";
import { cx } from "../../utils/cx";
import "./chartSetup";

export const chartColors = [
  "#367efd",
  "#8b5cf6",
  "#20beb8",
  "#de81f3",
  "#f5a623",
  "#ef6461",
  "#6bcbfd",
];

export const tooltipStyles = {
  backgroundColor: "#101636",
  titleColor: "#ffffff",
  bodyColor: "#c9d3e8",
  borderColor: "rgba(255,255,255,0.08)",
  borderWidth: 1,
  padding: 11,
  cornerRadius: 9,
  displayColors: true,
  boxPadding: 4,
  titleFont: { size: 11, weight: "700" },
  bodyFont: { size: 11 },
};

export function axisOptions({ currency = false, horizontal = false } = {}) {
  const valueAxis = {
    beginAtZero: true,
    border: { display: false },
    grid: { color: "rgba(135,145,168,0.14)", drawTicks: false },
    ticks: {
      color: "#8791a8",
      padding: 8,
      maxTicksLimit: 6,
      callback: currency ? (value) => `$${value}k` : undefined,
    },
  };
  const categoryAxis = {
    border: { display: false },
    grid: { display: false },
    ticks: { color: "#8791a8", padding: 6, maxRotation: 0 },
  };
  return horizontal
    ? { x: valueAxis, y: categoryAxis }
    : { x: categoryAxis, y: valueAxis };
}

export function baseOptions(type, overrides = {}) {
  const radial = ["doughnut", "pie", "polarArea", "radar"].includes(type);
  const base = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: {
        display: false,
        labels: {
          color: "#8791a8",
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 7,
          boxHeight: 7,
          padding: 16,
          font: { size: 11, weight: "600" },
        },
      },
      tooltip: tooltipStyles,
    },
    ...(radial ? {} : { scales: axisOptions() }),
  };
  return {
    ...base,
    ...overrides,
    plugins: {
      ...base.plugins,
      ...overrides.plugins,
      legend: {
        ...base.plugins.legend,
        ...overrides.plugins?.legend,
      },
      tooltip: {
        ...base.plugins.tooltip,
        ...overrides.plugins?.tooltip,
      },
    },
    ...(overrides.scales
      ? { scales: { ...base.scales, ...overrides.scales } }
      : {}),
  };
}

export default function ChartCard({
  title,
  subtitle,
  type = "line",
  data,
  options,
  height = "md",
  action,
  footer,
  className,
  showLegend = false,
}) {
  const sizeClass = height === "sm" ? "sm" : height === "lg" ? "lg" : "";
  return (
    <Card className={cx("chart-card", className)}>
      {title || action ? (
        <CardHeader title={title} subtitle={subtitle} action={action} />
      ) : null}
      <div className="card-body">
        <div className={`chart-box ${sizeClass}`}>
          <Chart
            type={type}
            data={data}
            options={baseOptions(type, {
              ...options,
              plugins: {
                ...options?.plugins,
                legend: {
                  display: showLegend,
                  ...options?.plugins?.legend,
                },
              },
            })}
          />
        </div>
        {footer}
      </div>
    </Card>
  );
}
