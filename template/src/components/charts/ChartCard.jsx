import { Chart } from "react-chartjs-2";
import { Card, CardHeader } from "../ui/Card";
import { cx } from "../../utils/cx";
import "./chartSetup";

export const chartColors = [
  "#4f6df5",
  "#7c5cff",
  "#14b8a6",
  "#fb7185",
  "#f59e0b",
  "#38bdf8",
  "#84cc16",
  "#e879f9",
];

function cssVar(name, fallback) {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

export function getChartTheme() {
  const dark = typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";
  const muted = cssVar("--muted", dark ? "#95a1bd" : "#7a87a3");
  const grid = dark ? "rgba(148, 163, 184, 0.14)" : "rgba(122, 135, 163, 0.14)";
  const tooltipBg = dark ? "#182245" : "#12183a";
  const tooltipBorder = dark ? "rgba(148,163,184,0.18)" : "rgba(255,255,255,0.08)";
  return { dark, muted, grid, tooltipBg, tooltipBorder };
}

export function tooltipStyles() {
  const theme = getChartTheme();
  return {
    backgroundColor: theme.tooltipBg,
    titleColor: "#ffffff",
    bodyColor: "#dbe4ff",
    borderColor: theme.tooltipBorder,
    borderWidth: 1,
    padding: 12,
    cornerRadius: 10,
    displayColors: true,
    boxPadding: 4,
    titleFont: { size: 11, weight: "700" },
    bodyFont: { size: 11 },
  };
}

export function axisOptions({ currency = false, horizontal = false } = {}) {
  const theme = getChartTheme();
  const valueAxis = {
    beginAtZero: true,
    border: { display: false },
    grid: { color: theme.grid, drawTicks: false },
    ticks: {
      color: theme.muted,
      padding: 8,
      maxTicksLimit: 6,
      callback: currency ? (value) => `$${value}k` : undefined,
    },
  };
  const categoryAxis = {
    border: { display: false },
    grid: { display: false },
    ticks: { color: theme.muted, padding: 6, maxRotation: 0 },
  };
  return horizontal
    ? { x: valueAxis, y: categoryAxis }
    : { x: categoryAxis, y: valueAxis };
}

export function baseOptions(type, overrides = {}) {
  const theme = getChartTheme();
  const radial = ["doughnut", "pie", "polarArea", "radar"].includes(type);
  const base = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: {
        display: false,
        labels: {
          color: theme.muted,
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 7,
          boxHeight: 7,
          padding: 16,
          font: { size: 11, weight: "600" },
        },
      },
      tooltip: tooltipStyles(),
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
