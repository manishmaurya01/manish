import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Download,
  Landmark,
  PiggyBank,
  Receipt,
  Wallet,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import ChartCard from "../../components/charts/ChartCard";
import DonutCard from "../../components/charts/DonutCard";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge, { statusTone } from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import Button from "../../components/ui/Button";
import { finance } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const icons = [Wallet, ArrowUpRight, ArrowDownLeft, PiggyBank];

const cashFlowData = {
  labels: finance.cashFlow.labels,
  datasets: [
    {
      label: "Inflow",
      data: finance.cashFlow.inflow,
      borderColor: "#20beb8",
      backgroundColor: (context) => {
        const { chart } = context;
        const { ctx, chartArea } = chart;
        if (!chartArea) return "rgba(32,190,184,0.08)";
        const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
        gradient.addColorStop(0, "rgba(32,190,184,0.26)");
        gradient.addColorStop(1, "rgba(32,190,184,0)");
        return gradient;
      },
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 4,
      borderWidth: 2.5,
    },
    {
      label: "Outflow",
      data: finance.cashFlow.outflow,
      borderColor: "#ef6461",
      backgroundColor: "rgba(239,100,97,0.06)",
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 4,
      borderWidth: 2,
    },
  ],
};

const incomeExpenseData = {
  labels: finance.incomeExpense.labels,
  datasets: [
    {
      label: "Income",
      data: finance.incomeExpense.income,
      backgroundColor: "#367efd",
      borderRadius: 5,
      maxBarThickness: 22,
    },
    {
      label: "Expenses",
      data: finance.incomeExpense.expenses,
      backgroundColor: "rgba(239,100,97,0.55)",
      borderRadius: 5,
      maxBarThickness: 22,
    },
  ],
};

const money = (value) => `$${value.toLocaleString()}`;

export default function FinanceDashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="Finance"
        title="Financial overview"
        subtitle="Cash position, income, expenses and budget health at a glance."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm">
              <CalendarDays size={15} /> FY 2026
            </button>
            <Button
              size="sm"
              icon={Download}
              onClick={() =>
                showToast.success("Statement ready", { description: "Your finance statement was exported." })
              }
            >
              Export statement
            </Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        {finance.stats.map((stat, index) => (
          <StatCard key={stat.label} {...stat} icon={icons[index]} />
        ))}
      </div>

      <div className="grid-2-1 mb-24">
        <ChartCard
          title="Cash flow"
          subtitle="Monthly inflow and outflow across the year"
          data={cashFlowData}
          showLegend
          height="lg"
          action={<Badge tone="success" dot>Positive</Badge>}
          options={{ scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: "#8791a8" } }, y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(135,145,168,0.14)" }, ticks: { color: "#8791a8", callback: (v) => `$${v}k` } } } }}
        />

        <DonutCard
          title="Expense breakdown"
          subtitle="Share of total operating expenses"
          labels={finance.expenseCategories.labels}
          values={finance.expenseCategories.values}
          colors={["#367efd", "#8b5cf6", "#20beb8", "#f5a623", "#ef6461"]}
          centerValue="$64.3k"
          centerLabel="This month"
          height={220}
        />
      </div>

      <div className="grid-2 mb-24">
        <ChartCard
          title="Income vs expenses"
          subtitle="Last six months"
          type="bar"
          data={incomeExpenseData}
          showLegend
          height="md"
          options={{ scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: "#8791a8" } }, y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(135,145,168,0.14)" }, ticks: { color: "#8791a8", callback: (v) => `$${v}k` } } } }}
        />

        <ChartCard
          title="Profit trend"
          subtitle="Actual profit against forecast"
          data={{
            labels: finance.trend.labels,
            datasets: [
              {
                label: "Profit",
                data: finance.trend.profit,
                borderColor: "#367efd",
                tension: 0.4,
                pointRadius: 0,
                fill: false,
                borderWidth: 2.5,
              },
              {
                label: "Forecast",
                data: finance.trend.forecast,
                borderColor: "#8b5cf6",
                borderDash: [5, 4],
                tension: 0.4,
                pointRadius: 0,
                fill: false,
                borderWidth: 2,
              },
            ],
          }}
          showLegend
          height="md"
          options={{ scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: "#8791a8" } }, y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(135,145,168,0.14)" }, ticks: { color: "#8791a8", callback: (v) => `$${v}k` } } } }}
        />
      </div>

      <div className="grid-2-1 mb-24">
        <Card>
          <CardHeader
            title="Recent transactions"
            subtitle="Latest movement across all accounts"
            action={
              <Button to="/finance/transactions" variant="ghost" size="sm" icon={ArrowUpRight}>
                All transactions
              </Button>
            }
          />
          <div className="card-body">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th style={{ textAlign: "right" }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {finance.transactions.slice(0, 6).map((transaction) => (
                    <tr key={transaction.id}>
                      <td>
                        <div className="table-cell">
                          <span className={`tx-icon ${transaction.type === "Income" ? "income" : "expense"}`}>
                            {transaction.type === "Income" ? <ArrowDownLeft size={15} /> : <ArrowUpRight size={15} />}
                          </span>
                          <div>
                            <div className="strong">{transaction.name}</div>
                            <div className="text-xs muted">{transaction.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-xs">{transaction.category}</td>
                      <td className="text-xs">{transaction.date}</td>
                      <td>
                        <Badge tone={statusTone(transaction.status)} dot>{transaction.status}</Badge>
                      </td>
                      <td style={{ textAlign: "right" }} className={transaction.type === "Income" ? "amount-pos" : "amount-neg"}>
                        {transaction.type === "Income" ? "+" : "−"}${transaction.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        <div className="stack">
          <Card>
            <CardHeader title="Upcoming payments" subtitle="Scheduled outflows" action={<Badge tone="warning">4 due</Badge>} />
            <div className="card-body">
              <div className="stack">
                {finance.pending.map((payment) => (
                  <div className="row-between" key={payment.name}>
                    <div>
                      <div className="text-sm fw-700">{payment.name}</div>
                      <div className="text-xs muted">{payment.due}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="text-sm fw-700">{payment.amount}</div>
                      <Badge tone={statusTone(payment.status)}>{payment.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Savings goals" subtitle="Progress toward targets" />
            <div className="card-body">
              <div className="stack">
                {finance.goals.map((goal) => (
                  <div key={goal.name}>
                    <div className="row-between mb-8">
                      <span className="text-xs fw-700">{goal.name}</span>
                      <span className="text-xs muted">
                        {money(goal.saved)} / {money(goal.target)}
                      </span>
                    </div>
                    <ProgressBar value={(goal.saved / goal.target) * 100} tone={goal.tone} thin />
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader
          title="Budget utilisation"
          subtitle="Spend against monthly allocation"
          action={
            <Button to="/finance/reports" variant="ghost" size="sm" icon={Receipt}>
              Reports
            </Button>
          }
        />
        <div className="card-body">
          <div className="budget-grid">
            {finance.budgets.map((budget) => {
              const percent = (budget.spent / budget.budget) * 100;
              return (
                <div className="budget-card" key={budget.name}>
                  <div className="row-between mb-8">
                    <span className="text-sm fw-700">{budget.name}</span>
                    <Badge tone={percent > 90 ? "danger" : percent > 75 ? "warning" : "success"}>
                      {Math.round(percent)}%
                    </Badge>
                  </div>
                  <div className="text-xs muted mb-8">
                    {money(budget.spent)} of {money(budget.budget)}
                  </div>
                  <ProgressBar value={percent} tone={percent > 90 ? "danger" : percent > 75 ? "warning" : "success"} thin />
                </div>
              );
            })}
          </div>
          <div className="alert alert-info mt-20">
            <Landmark size={16} />
            <div>
              <strong>All accounts reconciled</strong>
              Last sync completed 12 minutes ago. No unmatched entries.
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
