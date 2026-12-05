import {
  ArrowUpRight,
  CalendarDays,
  Download,
  Handshake,
  Target,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import ChartCard from "../../components/charts/ChartCard";
import DonutCard from "../../components/charts/DonutCard";
import { Card, CardHeader } from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import Button from "../../components/ui/Button";
import { crm } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const icons = [UsersRound, Handshake, Target, TrendingUp];

const performanceData = {
  labels: crm.salesPerformance.labels,
  datasets: [
    {
      label: "Actual revenue",
      data: crm.salesPerformance.team,
      borderColor: "var(--chart-1)",
      backgroundColor: (context) => {
        const { chart } = context;
        const { ctx, chartArea } = chart;
        if (!chartArea) return "rgba(54, 126, 253, 0.08)";
        const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
        gradient.addColorStop(0, "rgba(54, 126, 253, 0.26)");
        gradient.addColorStop(1, "rgba(54, 126, 253, 0)");
        return gradient;
      },
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 4,
      borderWidth: 2.5,
    },
    {
      label: "Target",
      data: crm.salesPerformance.target,
      borderColor: "var(--chart-2)",
      borderDash: [5, 4],
      pointRadius: 0,
      tension: 0.4,
      borderWidth: 2,
    },
  ],
};

const acquisitionData = {
  labels: crm.acquisition.labels,
  datasets: [
    {
      label: "New customers",
      data: crm.acquisition.newCustomers,
      backgroundColor: "var(--chart-3)",
      borderRadius: 5,
      maxBarThickness: 24,
    },
    {
      label: "Churned",
      data: crm.acquisition.churned,
      backgroundColor: "var(--chart-5)",
      borderRadius: 5,
      maxBarThickness: 24,
    },
  ],
};

export default function CrmDashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="Customer relationship"
        title="Revenue pipeline"
        subtitle="Leads, deals and follow-ups across the sales organisation."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm">
              <CalendarDays size={15} /> This quarter
            </button>
            <Button
              size="sm"
              icon={Download}
              onClick={() =>
                showToast.success("Pipeline exported", { description: "This quarter's deals were exported." })
              }
            >
              Export pipeline
            </Button>
          </>
        }
      />

      <div className="grid-4 mb-16">
        {crm.stats.map((stat, index) => (
          <StatCard key={stat.label} {...stat} icon={icons[index]} />
        ))}
      </div>

      <div className="grid-2-1 mb-16">
        <ChartCard
          title="Sales performance"
          subtitle="Team revenue against quarterly target"
          data={performanceData}
          showLegend
          height="lg"
          action={<Badge tone="success" dot>On track</Badge>}
          options={{ scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: "var(--muted)" } }, y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(120, 113, 108, 0.14)" }, ticks: { color: "var(--muted)", callback: (v) => `$${v}k` } } } }}
        />

        <Card>
          <CardHeader title="Pipeline stages" subtitle="Deal value by stage" action={<Badge tone="primary">Live</Badge>} />
          <div className="card-body">
            <div className="funnel">
              {crm.pipeline.map((stage, index) => (
                <div className="funnel-stage" key={stage.stage}>
                  <div className="funnel-head">
                    <span>{stage.stage}</span>
                    <strong>{stage.value} deals</strong>
                  </div>
                  <div
                    className={`funnel-bar ${stage.tone}`}
                    style={{ width: `${stage.percent}%`, opacity: 1 - index * 0.12 }}
                  />
                </div>
              ))}
            </div>
            <div className="divider my-16" />
            <div className="row-between">
              <div>
                <div className="text-xs muted">Weighted pipeline</div>
                <div className="text-lg fw-700">$1.84M</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="text-xs muted">Win rate</div>
                <div className="text-lg fw-700">32.4%</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid-2 mb-16">
        <ChartCard
          title="Customer acquisition"
          subtitle="New versus churned customers"
          type="bar"
          data={acquisitionData}
          showLegend
          height="md"
          options={{ scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: "var(--muted)" } }, y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(120, 113, 108, 0.14)" }, ticks: { color: "var(--muted)" } } } }}
        />

        <DonutCard
          title="Deal status"
          subtitle="Distribution of all open and closed deals"
          labels={crm.dealStatus.map((item) => item.label)}
          values={crm.dealStatus.map((item) => item.value)}
          colors={["var(--chart-3)", "var(--chart-1)", "var(--chart-2)", "var(--chart-5)"]}
          centerValue="682"
          centerLabel="Total deals"
        />
      </div>

      <div className="grid-2-1 mb-16">
        <Card>
          <CardHeader
            title="Follow-ups due"
            subtitle="Next conversations that need an owner"
            action={
              <Button to="/apps/calendar" variant="ghost" size="sm" icon={ArrowUpRight}>
                Calendar
              </Button>
            }
          />
          <div className="card-body">
            <div className="stack">
              {crm.followUps.map((followUp) => (
                <div className="follow-up" key={`${followUp.name}-${followUp.date}`}>
                  <Avatar name={followUp.name} size="md" />
                  <div className="list-main">
                    <strong>{followUp.name}</strong>
                    <small>{followUp.company} · {followUp.type}</small>
                  </div>
                  <Badge tone="primary">{followUp.date}</Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Rep leaderboard" subtitle="Quota attainment this quarter" />
          <div className="card-body">
            <div className="stack">
              {crm.reps.map((rep) => (
                <div key={rep.name}>
                  <div className="row-between mb-8">
                    <div className="table-cell">
                      <Avatar name={rep.name} size="sm" />
                      <div>
                        <div className="text-sm fw-700">{rep.name}</div>
                        <div className="text-xs muted">{rep.deals} deals · {rep.revenue}</div>
                      </div>
                    </div>
                    <span className="text-xs fw-700">{rep.quota}%</span>
                  </div>
                  <ProgressBar value={rep.quota} thin tone={rep.quota > 85 ? "success" : "primary"} />
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid-2-1">
        <Card>
          <CardHeader title="Recent activity" subtitle="What the team is doing right now" />
          <div className="card-body">
            <div className="activity-list">
              {crm.activities.map((item) => (
                <div className="activity-item" key={item.title}>
                  <div className={`activity-dot ${item.tone}`} />
                  <div className="activity-body">
                    <p><strong>{item.title}</strong></p>
                    <span>{item.detail} · {item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Lead sources" subtitle="Where new pipeline originates" />
          <div className="card-body">
            <div className="source-list">
              {crm.sources.labels.map((label, index) => (
                <div key={label}>
                  <div className="row-between mb-8">
                    <span className="text-xs fw-600">{label}</span>
                    <strong className="text-xs">{crm.sources.values[index]}%</strong>
                  </div>
                  <ProgressBar
                    value={crm.sources.values[index]}
                    thin
                    tone={["primary", "violet", "aqua", "warning", "danger"][index]}
                  />
                </div>
              ))}
            </div>
            <div className="alert alert-success mt-20">
              <TrendingUp size={16} />
              <div>
                <strong>Referrals convert best</strong>
                Referral leads close 1.8× faster than outbound.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
