import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  FolderKanban,
  ListTodo,
  Users,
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
import { projects } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const icons = [FolderKanban, ListTodo, CheckCircle2, Clock];

const performanceData = {
  labels: projects.teamPerformance.labels,
  datasets: [
    {
      label: "Assigned",
      data: projects.teamPerformance.assigned,
      backgroundColor: "rgba(54, 126, 253, 0.2)",
      borderRadius: 5,
      maxBarThickness: 22,
    },
    {
      label: "Completed",
      data: projects.teamPerformance.completed,
      backgroundColor: "var(--chart-1)",
      borderRadius: 5,
      maxBarThickness: 22,
    },
  ],
};

export default function ProjectsDashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="Project management"
        title="Delivery command centre"
        subtitle="Progress, workload and deadlines across every active project."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm">
              <CalendarDays size={15} /> Sprint 24
            </button>
            <Button
              size="sm"
              icon={Download}
              onClick={() =>
                showToast.success("Sprint report ready", { description: "Sprint 24 summary exported." })
              }
            >
              Sprint report
            </Button>
          </>
        }
      />

      <div className="grid-4 mb-16">
        {projects.stats.map((stat, index) => (
          <StatCard key={stat.label} {...stat} icon={icons[index]} />
        ))}
      </div>

      <div className="grid-2-1 mb-16">
        <Card>
          <CardHeader
            title="Project progress"
            subtitle="Active initiatives this quarter"
            action={
              <Button to="/projects" variant="ghost" size="sm" icon={ArrowUpRight}>
                All projects
              </Button>
            }
          />
          <div className="card-body">
            <div className="stack">
              {projects.progress.map((project) => (
                <div className="project-row" key={project.name}>
                  <div className="project-row-head">
                    <div className="table-cell">
                      <span className="project-badge" />
                      <div>
                        <strong className="text-sm">{project.name}</strong>
                        <div className="text-xs muted">{project.tasks} · Due {project.due}</div>
                      </div>
                    </div>
                    <span className="text-sm fw-700">{project.percent}%</span>
                  </div>
                  <ProgressBar value={project.percent} tone={project.tone} thin />
                </div>
              ))}
            </div>
          </div>
        </Card>

        <DonutCard
          title="Task distribution"
          subtitle="Status of every task in the workspace"
          labels={projects.taskStatus.labels}
          values={projects.taskStatus.values}
          colors={["var(--chart-3)", "var(--chart-1)", "var(--chart-2)", "var(--chart-4)", "var(--chart-5)"]}
          centerValue="186"
          centerLabel="Open tasks"
        />
      </div>

      <div className="grid-2 mb-16">
        <ChartCard
          title="Team throughput"
          subtitle="Assigned versus completed tasks per member"
          type="bar"
          data={performanceData}
          showLegend
          height="md"
          options={{ scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: "var(--muted)" } }, y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(120, 113, 108, 0.14)" }, ticks: { color: "var(--muted)" } } } }}
        />

        <Card>
          <CardHeader title="Upcoming deadlines" subtitle="The next five checkpoints" action={<Badge tone="warning">2 this week</Badge>} />
          <div className="card-body">
            <div className="stack">
              {projects.deadlines.map((deadline) => (
                <div className="deadline-row" key={deadline.name}>
                  <span className={`deadline-dot ${deadline.priority.toLowerCase()}`} />
                  <div className="list-main">
                    <strong>{deadline.name}</strong>
                    <small>{deadline.project}</small>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="text-xs fw-700">{deadline.date}</div>
                    <Badge tone={deadline.priority === "High" ? "danger" : deadline.priority === "Medium" ? "warning" : "success"}>
                      {deadline.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card className="mb-16">
        <CardHeader
          title="Delivery timeline"
          subtitle="Sprint 24 roadmap · December 2026"
          action={<Badge tone="primary">Week 49</Badge>}
        />
        <div className="card-body">
          <div className="gantt">
            <div className="gantt-scale">
              {["W48", "W49", "W50", "W51", "W52"].map((week) => (
                <span key={week}>{week}</span>
              ))}
            </div>
            {projects.timeline.map((item) => (
              <div className="gantt-row" key={item.name}>
                <span className="gantt-label">{item.name}</span>
                <div className="gantt-track">
                  <span
                    className={`gantt-bar ${item.tone}`}
                    style={{ left: `${item.start}%`, width: `${item.width}%` }}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid-2-1">
        <Card>
          <CardHeader title="Recent activity" subtitle="Latest updates from the delivery team" />
          <div className="card-body">
            <div className="activity-list">
              {projects.activities.map((item) => (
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
          <CardHeader title="Team workload" subtitle="Current capacity by member" action={<Users size={16} className="muted" />} />
          <div className="card-body">
            <div className="stack">
              {projects.workload.map((member) => (
                <div key={member.name}>
                  <div className="row-between mb-8">
                    <div className="table-cell">
                      <Avatar name={member.name} size="sm" />
                      <div>
                        <div className="text-sm fw-700">{member.name}</div>
                        <div className="text-xs muted">{member.role} · {member.tasks} tasks</div>
                      </div>
                    </div>
                    <span className={`text-xs fw-700 ${member.percent > 90 ? "text-danger" : ""}`}>
                      {member.percent}%
                    </span>
                  </div>
                  <ProgressBar
                    value={member.percent}
                    thin
                    tone={member.percent > 90 ? "danger" : member.percent > 75 ? "warning" : "success"}
                  />
                </div>
              ))}
            </div>
            <div className="alert alert-warning mt-20">
              <Clock size={16} />
              <div>
                <strong>Alex is at capacity</strong>
                Consider moving one task before adding more scope.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
