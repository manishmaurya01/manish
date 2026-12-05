import { Chart } from "react-chartjs-2";
import { Card, CardHeader } from "../ui/Card";
import { chartColors, tooltipStyles } from "./ChartCard";
import "./chartSetup";

export default function DonutCard({
  title,
  subtitle,
  labels,
  values,
  colors = chartColors,
  centerValue,
  centerLabel,
  action,
  cutout = "72%",
  height = 240,
}) {
  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: colors,
        borderWidth: 0,
        hoverOffset: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout,
    plugins: {
      legend: { display: false },
      tooltip: tooltipStyles(),
    },
  };

  return (
    <Card>
      {title ? <CardHeader title={title} subtitle={subtitle} action={action} /> : null}
      <div className="card-body">
        <div className="donut-wrap" style={{ height }}>
          <div className="donut-canvas">
            <Chart type="doughnut" data={data} options={options} />
          </div>
          {centerValue ? (
            <div className="donut-center">
              <strong>{centerValue}</strong>
              <span>{centerLabel}</span>
            </div>
          ) : null}
        </div>
        <div className="donut-legend">
          {labels.map((label, index) => (
            <div className="donut-legend-row" key={label}>
              <span className="legend-item">
                <span className="legend-dot" style={{ background: colors[index % colors.length] }} />
                {label}
              </span>
              <strong className="text-xs">
                {typeof values[index] === "number" ? values[index] : values[index]}
              </strong>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
