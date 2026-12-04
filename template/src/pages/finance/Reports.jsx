import { useState } from "react";
import { CalendarDays, Download, FileSpreadsheet, Printer, TrendingUp } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import ChartCard, { axisOptions } from "../../components/charts/ChartCard";
import DonutCard from "../../components/charts/DonutCard";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import { finance, months } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const revenueData = {
  labels: months,
  datasets: [
    {
      label: "Revenue",
      data: finance.cashFlow.inflow,
      borderColor: "#367efd",
      backgroundColor: "rgba(54,126,253,0.1)",
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2.5,
    },
    {
      label: "Expenses",
      data: finance.cashFlow.outflow,
      borderColor: "#ef6461",
      backgroundColor: "rgba(239,100,97,0.06)",
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
    },
  ],
};

const profitData = {
  labels: months,
  datasets: [
    {
      label: "Gross profit",
      data: finance.trend.profit,
      backgroundColor: "#367efd",
      borderRadius: 5,
      maxBarThickness: 20,
    },
    {
      label: "Forecast",
      data: finance.trend.forecast,
      backgroundColor: "rgba(139,92,246,0.4)",
      borderRadius: 5,
      maxBarThickness: 20,
    },
  ],
};

export default function Reports() {
  const [range, setRange] = useState("Year to date");

  return (
    <div>
      <PageHeader
        eyebrow="Finance"
        title="Reports"
        subtitle="Board-ready financial summaries you can filter, print and export."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setRange(range === "Year to date" ? "Last quarter" : "Year to date")}>
              <CalendarDays size={15} /> {range}
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>
              <Printer size={15} /> Print
            </button>
            <button type="button" className="btn btn-sm" onClick={() => showToast.success("Report exported", { description: "A demo financial report was downloaded." })}>
              <Download size={15} /> Export
            </button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        {[
          ["Revenue", "$482,640", "+9.8%", "primary"],
          ["Gross profit", "$318,400", "+12.4%", "aqua"],
          ["Operating expenses", "$164,240", "+4.2%", "coral"],
          ["Net margin", "34.2%", "+3.1%", "violet"],
        ].map(([label, value, change, tone]) => (
          <div className="stat-card" key={label}>
            <div className="stat-top">
              <div>
                <div className="stat-label">{label}</div>
                <div className="stat-value">{value}</div>
              </div>
              <span className={`stat-icon ${tone}`}><TrendingUp size={20} /></span>
            </div>
            <div className="stat-bottom">
              <span className="trend up">{change}</span>
              <span>vs previous period</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2 mb-24">
        <ChartCard
          title="Revenue vs expenses"
          subtitle={`${range} · monthly totals in thousands`}
          data={revenueData}
          showLegend
          height="lg"
          options={{ scales: axisOptions({ currency: true }) }}
          action={<Badge tone="success">Profitable</Badge>}
        />
        <ChartCard
          title="Gross profit"
          subtitle="Actual against forecast"
          type="bar"
          data={profitData}
          showLegend
          height="lg"
          options={{ scales: axisOptions({ currency: true }) }}
        />
      </div>

      <div className="grid-2-1 mb-24">
        <Card>
          <CardHeader title="Profit & loss summary" subtitle="Current period" action={<Badge tone="primary">USD</Badge>} />
          <div className="card-body">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Line item</th><th style={{ textAlign: "right" }}>This period</th><th style={{ textAlign: "right" }}>Previous</th><th style={{ textAlign: "right" }}>Change</th></tr>
                </thead>
                <tbody>
                  {[
                    ["Revenue", "$482,640", "$439,280", "+9.9%", "pos"],
                    ["Cost of goods", "−$164,240", "−$157,800", "+4.1%", "neg"],
                    ["Gross profit", "$318,400", "$281,480", "+13.1%", "pos"],
                    ["Payroll", "−$128,600", "−$121,400", "+5.9%", "neg"],
                    ["Software", "−$18,240", "−$15,980", "+14.1%", "neg"],
                    ["Marketing", "−$12,400", "−$14,200", "−12.7%", "pos"],
                    ["Net profit", "$159,160", "$129,900", "+22.5%", "pos"],
                  ].map(([label, current, previous, change, tone]) => (
                    <tr key={label} className={label === "Net profit" ? "row-total" : ""}>
                      <td className="strong">{label}</td>
                      <td style={{ textAlign: "right" }} className={tone === "pos" ? "amount-pos" : "amount-neg"}>{current}</td>
                      <td style={{ textAlign: "right" }} className="muted">{previous}</td>
                      <td style={{ textAlign: "right" }} className={tone === "pos" ? "amount-pos" : "amount-neg"}>{change}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        <div className="stack">
          <DonutCard
            title="Expense mix"
            subtitle="Operating spend"
            labels={finance.expenseCategories.labels}
            values={finance.expenseCategories.values}
            colors={["#367efd", "#8b5cf6", "#20beb8", "#f5a623", "#ef6461"]}
            centerValue="$164k"
            centerLabel="Total"
            height={200}
          />
          <Card>
            <CardHeader title="Targets" subtitle="Annual goals" />
            <div className="card-body">
              <div className="stack">
                {[
                  ["Revenue target", 82, "primary"],
                  ["Profit target", 76, "aqua"],
                  ["Cost reduction", 64, "violet"],
                ].map(([label, value, tone]) => (
                  <div key={label}>
                    <div className="row-between mb-8"><span className="text-xs fw-700">{label}</span><span className="text-xs muted">{value}%</span></div>
                    <ProgressBar value={value} tone={tone} thin />
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader title="Available reports" subtitle="Download pre-built financial documents" action={<FileSpreadsheet size={16} className="muted" />} />
        <div className="card-body">
          <div className="report-grid">
            {[
              ["Profit & loss", "Monthly income statement", "PDF", "primary"],
              ["Balance sheet", "Assets, liabilities and equity", "XLSX", "violet"],
              ["Cash flow", "Operating, investing, financing", "PDF", "aqua"],
              ["Tax summary", "Quarterly tax position", "CSV", "amber"],
              ["Expense report", "Approved spend by category", "CSV", "coral"],
              ["Budget variance", "Plan against actual", "XLSX", "primary"],
            ].map(([name, detail, type, tone]) => (
              <div className="report-card" key={name}>
                <span className={`stat-icon ${tone}`}><FileSpreadsheet size={18} /></span>
                <div>
                  <strong>{name}</strong>
                  <p className="text-xs muted">{detail}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => showToast.success("Download started", { description: `${name} (${type}) is being prepared (demo).` })}
                >
                  <Download size={13} /> {type}
                </button>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
