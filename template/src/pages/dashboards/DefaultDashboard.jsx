import {
  ArrowUpRight,
  CalendarDays,
  Download,
  DollarSign,
  ShoppingCart,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import ChartCard, { axisOptions } from "../../components/charts/ChartCard";
import DonutCard from "../../components/charts/DonutCard";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge, { statusTone } from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
import ProgressBar from "../../components/ui/ProgressBar";
import Button from "../../components/ui/Button";
import { overview } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const icons = [DollarSign, Users, ShoppingCart, Target];
const revenueData = {
  labels: overview.revenue.labels,
  datasets: [
    {
      label: "This year",
      data: overview.revenue.current,
      borderColor: "var(--chart-1)",
      backgroundColor: (context) => {
        const { chart } = context;
        const { ctx, chartArea } = chart;
        if (!chartArea) return "rgba(54, 126, 253, 0.08)";
        const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
        gradient.addColorStop(0, "rgba(54, 126, 253, 0.24)");
        gradient.addColorStop(1, "rgba(54, 126, 253, 0)");
        return gradient;
      },
      fill: true,
      tension: 0.42,
      pointRadius: 0,
      pointHoverRadius: 4,
      borderWidth: 2.5,
    },
    {
      label: "Previous year",
      data: overview.revenue.previous,
      borderColor: "var(--chart-2)",
      borderDash: [5, 4],
      fill: false,
      tension: 0.42,
      pointRadius: 0,
      pointHoverRadius: 4,
      borderWidth: 2,
    },
  ],
};

const userGrowthData = {
  labels: overview.users.labels,
  datasets: [
    {
      label: "New users",
      data: overview.users.newUsers,
      backgroundColor: "var(--chart-1)",
      borderRadius: 6,
      maxBarThickness: 26,
    },
    {
      label: "Returning",
      data: overview.users.returning,
      backgroundColor: "var(--chart-2)",
      borderRadius: 6,
      maxBarThickness: 26,
    },
  ],
};

export default function DefaultDashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="Analytics"
        title="Good morning, Manish"
        subtitle="Here is what is happening across your business today."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm">
              <CalendarDays size={15} /> Last 30 days
            </button>
            <Button
              size="sm"
              icon={Download}
              onClick={() =>
                showToast.success("Report exported", {
                  description: "Your analytics summary is ready to download.",
                })
              }
            >
              Export
            </Button>
          </>
        }
      />

      <div className="grid-4 mb-16">
        {overview.stats.map((stat, index) => (
          <StatCard key={stat.label} {...stat} icon={icons[index]} />
        ))}
      </div>

      <div className="grid-2-1 mb-16">
        <ChartCard
          title="Revenue overview"
          subtitle="Monthly recurring revenue compared with last year"
          data={revenueData}
          options={{ scales: axisOptions({ currency: true }) }}
          showLegend
          height="lg"
          action={
            <Badge tone="success" dot>
              12.4% growth
            </Badge>
          }
        />

        <DonutCard
          title="Traffic sources"
          subtitle="Where your visitors come from"
          labels={overview.traffic.labels}
          values={overview.traffic.values}
          colors={["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-6)", "var(--chart-4)"]}
          centerValue="18.4k"
          centerLabel="Total sessions"
          action={<Badge tone="primary">Live</Badge>}
          height={230}
        />
      </div>

      <div className="grid-2-1 mb-16">
        <ChartCard
          title="User growth"
          subtitle="New vs returning users this week"
          type="bar"
          data={userGrowthData}
          showLegend
          height="md"
          options={{
            scales: {
              x: { stacked: true, grid: { display: false }, border: { display: false }, ticks: { color: "var(--muted)" } },
              y: { stacked: true, beginAtZero: true, border: { display: false }, grid: { color: "rgba(120, 113, 108, 0.14)" }, ticks: { color: "var(--muted)" } },
            },
          }}
        />

        <Card>
          <CardHeader
            title="Recent activity"
            subtitle="Latest workspace events"
            action={
              <Button to="/notifications" variant="ghost" size="sm">
                View all
              </Button>
            }
          />
          <div className="card-body">
            <div className="activity-list">
              {overview.activity.map((item) => (
                <div className="activity-item" key={item.title}>
                  <div className={`activity-dot ${item.tone}`} />
                  <div className="activity-body">
                    <p>
                      <strong>{item.title}</strong>
                    </p>
                    <span>{item.detail} · {item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid-2-1 mb-16">
        <Card>
          <CardHeader
            title="Recent transactions"
            subtitle="Latest payments across all channels"
            action={
              <Button to="/finance/transactions" variant="ghost" size="sm" icon={ArrowUpRight}>
                View all
              </Button>
            }
          />
          <div className="card-body">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Method</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th style={{ textAlign: "right" }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {overview.transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>
                        <div className="table-cell">
                          <Avatar name={transaction.name} size="sm" />
                          <div>
                            <div className="strong">{transaction.name}</div>
                            <div className="text-xs muted">{transaction.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-xs">{transaction.method}</td>
                      <td className="text-xs">{transaction.date}</td>
                      <td>
                        <Badge tone={statusTone(transaction.status)} dot>
                          {transaction.status}
                        </Badge>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <strong className="strong">${transaction.amount.toLocaleString()}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Top products" subtitle="By revenue this month" />
          <div className="card-body">
            <div className="stack">
              {overview.products.map((product, index) => (
                <div className="product-rank" key={product.name}>
                  <span className="product-rank-number">{index + 1}</span>
                  <div className="list-main">
                    <strong>{product.name}</strong>
                    <small>{product.category} · {product.sales} sales</small>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="text-sm fw-700">{product.revenue}</div>
                    <span className="trend up text-xs">{product.growth}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid-2 mb-16">
        <Card>
          <CardHeader
            title="Geographic analytics"
            subtitle="Revenue distribution by country"
            action={<Badge tone="info">Global</Badge>}
          />
          <div className="card-body">
            <div className="stack">
              {overview.geo.map((country) => (
                <div key={country.country}>
                  <div className="row-between mb-8">
                    <div className="flex items-center gap-8">
                      <span className="country-code">{country.country.slice(0, 2).toUpperCase()}</span>
                      <div>
                        <div className="text-sm fw-700">{country.country}</div>
                        <div className="text-xs muted">{country.users} users</div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="text-sm fw-700">{country.revenue}</div>
                      <div className="text-xs muted">{country.percent}%</div>
                    </div>
                  </div>
                  <ProgressBar value={country.percent} thin />
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card dark>
          <CardHeader
            title="Period comparison"
            subtitle="This month vs previous month"
            action={<Badge tone="info">+14.8%</Badge>}
          />
          <div className="card-body">
            <div className="comparison-grid">
              <div>
                <span className="comparison-label">This month</span>
                <strong className="comparison-value">$248,630</strong>
                <span className="trend up text-xs">
                  <ArrowUpRight size={13} /> 12.4%
                </span>
              </div>
              <div>
                <span className="comparison-label">Previous month</span>
                <strong className="comparison-value">$216,480</strong>
                <span className="text-xs" style={{ color: "var(--muted-2)" }}>
                  Baseline
                </span>
              </div>
            </div>
            <div className="comparison-bars">
              <div>
                <span style={{ width: "88%", background: "var(--chart-1)" }} />
              </div>
              <div>
                <span style={{ width: "72%", background: "var(--chart-2)" }} />
              </div>
            </div>
            <div className="row-between mt-16" style={{ color: "var(--muted-2)", fontSize: "0.6875rem" }}>
              <span>Revenue target</span>
              <span>92% achieved</span>
            </div>
            <div className="progress mt-8" style={{ background: "rgba(120, 113, 108, 0.12)" }}>
              <span style={{ width: "92%", background: "linear-gradient(90deg,var(--chart-3),var(--chart-2))" }} />
            </div>
            <div className="flex items-center gap-8 mt-20" style={{ color: "var(--muted-2)", fontSize: "0.75rem" }}>
              <Wallet size={15} /> Keep momentum to hit your Q4 goal.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
