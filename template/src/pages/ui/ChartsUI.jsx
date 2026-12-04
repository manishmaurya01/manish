import { Download, Maximize2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import ChartCard, { axisOptions, chartColors } from "../../components/charts/ChartCard";
import DonutCard from "../../components/charts/DonutCard";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { months, overview, ecommerce, finance } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const lineData = {
  labels: months,
  datasets: [
    { label: "This year", data: overview.revenue.current, borderColor: "#367efd", backgroundColor: "rgba(54,126,253,0.1)", fill: true, tension: 0.4, pointRadius: 0, borderWidth: 2.5 },
    { label: "Last year", data: overview.revenue.previous, borderColor: "#b8c4dd", borderDash: [5, 5], tension: 0.4, pointRadius: 0, borderWidth: 2 },
  ],
};

const barData = {
  labels: ecommerce.sales.labels,
  datasets: [
    { label: "Orders", data: ecommerce.sales.orders, backgroundColor: "#367efd", borderRadius: 5, maxBarThickness: 22 },
  ],
};

const horizontalData = {
  labels: ["Web", "Mobile", "Marketplace", "Partner", "Retail"],
  datasets: [
    { label: "Revenue", data: [42, 28, 16, 9, 5], backgroundColor: chartColors, borderRadius: 5, maxBarThickness: 18 },
  ],
};

const radarData = {
  labels: ["Speed", "Reliability", "Support", "Value", "Design", "Features"],
  datasets: [
    { label: "Nexora", data: [92, 88, 84, 90, 96, 86], borderColor: "#367efd", backgroundColor: "rgba(54,126,253,0.16)", pointBackgroundColor: "#367efd" },
    { label: "Average", data: [74, 76, 70, 72, 68, 78], borderColor: "#8b5cf6", backgroundColor: "rgba(139,92,246,0.1)", pointBackgroundColor: "#8b5cf6" },
  ],
};

export default function ChartsUI() {
  const action = (
    <div className="row gap-6">
      <button type="button" className="btn-icon sm" aria-label="Expand chart" onClick={() => showToast.info("Expand chart", { description: "Full-screen charts are demo-only." })}><Maximize2 size={14} /></button>
      <button type="button" className="btn-icon sm" aria-label="Download chart data" onClick={() => showToast.success("Data exported", { description: "A demo CSV was generated." })}><Download size={14} /></button>
    </div>
  );

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Charts"
        subtitle="Chart.js wrapper with shared colours, tooltips and axis options for every dashboard."
        actions={<Badge tone="primary">Chart.js 4</Badge>}
      />

      <div className="stack">
        <ChartCard
          title="Area chart"
          subtitle="Two series with gradient fill and dashed comparison"
          data={lineData}
          height="lg"
          showLegend
          action={action}
          options={{ scales: axisOptions({ currency: true }) }}
        />

        <div className="grid-2">
          <ChartCard title="Bar chart" subtitle="Weekly order volume" type="bar" data={barData} height="md" showLegend />
          <DonutCard
            title="Doughnut chart"
            subtitle="Revenue by channel"
            labels={["Web", "Mobile", "Marketplace", "Partner", "Retail"]}
            values={[42, 28, 16, 9, 5]}
            centerValue="$482k"
            centerLabel="Total revenue"
          />
        </div>

        <div className="grid-2">
          <ChartCard
            title="Horizontal bar"
            subtitle="Revenue by channel"
            type="bar"
            data={horizontalData}
            height="md"
            options={{ indexAxis: "y", scales: axisOptions({ currency: true, horizontal: true }) }}
          />
          <ChartCard
            title="Radar chart"
            subtitle="Relative product strengths"
            type="radar"
            data={radarData}
            height="md"
            showLegend
            action={<Badge tone="violet">Benchmark</Badge>}
          />
        </div>

        <div className="grid-2">
          <ChartCard
            title="Cash flow"
            subtitle="Inflow and outflow"
            data={{
              labels: months,
              datasets: [
                { label: "Inflow", data: finance.cashFlow.inflow, borderColor: "#20beb8", backgroundColor: "rgba(32,190,184,0.1)", fill: true, tension: 0.4, pointRadius: 0, borderWidth: 2 },
                { label: "Outflow", data: finance.cashFlow.outflow, borderColor: "#ef6461", backgroundColor: "rgba(239,100,97,0.08)", fill: true, tension: 0.4, pointRadius: 0, borderWidth: 2 },
              ],
            }}
            showLegend
          />
          <Card>
            <CardHeader title="Chart guidelines" subtitle="Keep charts readable in light and dark mode." />
            <div className="card-body">
              <ul className="chart-guidelines">
                <li><Badge tone="primary">01</Badge> Register each Chart.js module once in chartSetup.js.</li>
                <li><Badge tone="primary">02</Badge> Use CSS variables for surfaces, but explicit series colours for data.</li>
                <li><Badge tone="primary">03</Badge> Set a fixed height on the canvas wrapper to prevent layout shift.</li>
                <li><Badge tone="primary">04</Badge> Show a legend only when there is more than one dataset.</li>
              </ul>
              <Button variant="outline" size="sm" className="mt-16" onClick={() => showToast.info("Data source", { description: "Charts read from src/data/dashboardData.js." })}>
                View data source
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
