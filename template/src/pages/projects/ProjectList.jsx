import { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  DollarSign,
  FolderKanban,
  Plus,
  Users,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card } from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import ProgressBar from "../../components/ui/ProgressBar";
import Modal from "../../components/ui/Modal";
import { projects } from "../../data/appData";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

const filters = ["All", "Active", "Planning", "On hold", "Completed"];

export default function ProjectList() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.status === filter)),
    [filter],
  );

  const stats = useMemo(
    () => [
      { label: "Total projects", value: projects.length, icon: FolderKanban, tone: "primary" },
      { label: "Active", value: projects.filter((project) => project.status === "Active").length, icon: CheckCircle2, tone: "aqua" },
      { label: "Team members", value: new Set(projects.flatMap((project) => project.team)).size, icon: Users, tone: "violet" },
      { label: "Combined budget", value: `$${Math.round(projects.reduce((sum, project) => sum + project.budget, 0) / 1000)}k`, icon: DollarSign, tone: "amber" },
    ],
    [],
  );

  return (
    <div>
      <PageHeader
        eyebrow="Projects"
        title="Project list"
        subtitle="Track every initiative, its owner, budget and delivery confidence."
        actions={
          <Button
            size="sm"
            icon={Plus}
            onClick={() => showToast.info("New project", { description: "Project creation is demo-only in this template." })}
          >
            New project
          </Button>
        }
      />

      <div className="grid-4 mb-24">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="mini-stat card card-pad" key={stat.label}>
              <span className={`stat-icon ${stat.tone}`}><Icon size={19} /></span>
              <div><strong>{stat.value}</strong><span>{stat.label}</span></div>
            </div>
          );
        })}
      </div>

      <div className="filter-bar mb-20">
        <div className="chips">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={cx("chip", filter === item && "active")}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="text-xs muted">{visible.length} projects</span>
      </div>

      <div className="project-grid">
        {visible.map((project) => (
          <Card className="project-card" key={project.id} hover>
            <div className="project-card-head">
              <span className={`project-mark tone-${project.tone}`}>{project.name.slice(0, 2).toUpperCase()}</span>
              <Badge tone={statusTone(project.status)} dot>{project.status}</Badge>
            </div>
            <span className="text-xs muted">{project.id} · {project.client}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>

            <div className="row-between mt-16 mb-8">
              <span className="text-xs muted">{project.progress}% complete</span>
              <span className="text-xs muted">Due {project.due}</span>
            </div>
            <ProgressBar value={project.progress} tone={project.progress === 100 ? "success" : "primary"} thin />

            <div className="project-card-foot">
              <div className="avatar-group">
                {project.team.slice(0, 3).map((member) => (
                  <Avatar key={member} name={member} size="sm" />
                ))}
                {project.team.length > 3 ? <span className="avatar avatar-sm">+{project.team.length - 3}</span> : null}
              </div>
              <div className="row gap-8">
                <span className="text-xs muted">${(project.budget / 1000).toFixed(0)}k</span>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setActive(project)}>Open</button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.name}
        description={active ? `${active.id} · ${active.client} · due ${active.due}` : ""}
        size={600}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setActive(null)}>Close</button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                showToast.success("Project opened", { description: `${active?.name} workspace is ready (demo).` });
                setActive(null);
              }}
            >
              Open workspace
            </button>
          </>
        }
      >
        {active ? (
          <div className="stack">
            <div className="row-between">
              <span className={`project-mark lg tone-${active.tone}`}>{active.name.slice(0, 2).toUpperCase()}</span>
              <Badge tone={statusTone(active.status)}>{active.status}</Badge>
            </div>
            <p className="text-sm muted">{active.description}</p>
            <div className="order-summary">
              <div><span>Progress</span><strong>{active.progress}%</strong></div>
              <div><span>Budget</span><strong>${active.budget.toLocaleString()}</strong></div>
              <div><span>Team</span><strong>{active.team.length} members</strong></div>
              <div><span>Due</span><strong>{active.due}</strong></div>
            </div>
            <ProgressBar value={active.progress} label="Delivery progress" tone="primary" />
            <div>
              <div className="text-xs fw-700 mb-8">Team</div>
              <div className="stack">
                {active.team.map((member) => (
                  <div className="list-row" key={member}>
                    <Avatar name={member} size="sm" />
                    <div className="list-main"><strong>{member}</strong><small>Project member</small></div>
                    <CalendarDays size={14} className="muted" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
