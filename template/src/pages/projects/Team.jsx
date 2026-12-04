import { useState } from "react";
import { Mail, Plus, Search, Users } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card } from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import ProgressBar from "../../components/ui/ProgressBar";
import Modal from "../../components/ui/Modal";
import { team } from "../../data/appData";
import { showToast } from "../../utils/toast";

export default function Team() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(null);

  const visible = team.filter((member) =>
    `${member.name} ${member.role} ${member.email}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <PageHeader
        eyebrow="Projects"
        title="Team members"
        subtitle="Who is on which project, how loaded they are and how to reach them."
        actions={<Button size="sm" icon={Plus} onClick={() => showToast.info("Invite member", { description: "User invitations are handled on the Users page." })}>Invite member</Button>}
      />

      <div className="grid-4 mb-24">
        {[
          ["Team size", team.length, "primary"],
          ["Active now", team.filter((member) => member.status === "Active").length, "aqua"],
          ["Avg. tasks", Math.round(team.reduce((sum, member) => sum + member.tasks, 0) / team.length), "violet"],
          ["Projects covered", new Set(team.map((member) => member.projects)).size, "amber"],
        ].map(([label, value, tone]) => (
          <div className="mini-stat card card-pad" key={label}>
            <span className={`stat-icon ${tone}`}><Users size={19} /></span>
            <div><strong>{value}</strong><span>{label}</span></div>
          </div>
        ))}
      </div>

      <div className="row-between mb-20 flex-wrap">
        <div className="search-box">
          <Search size={15} />
          <input className="input" placeholder="Search team members" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search team" />
        </div>
        <Badge tone="primary">{visible.length} members</Badge>
      </div>

      <div className="team-grid">
        {visible.map((member) => (
          <Card className="team-card" key={member.id} hover>
            <div className="team-card-head">
              <Avatar name={member.name} size="lg" tone={member.tone} status={member.status === "Active" ? "online" : undefined} />
              <Badge tone={member.status === "Active" ? "success" : member.status === "Away" ? "warning" : "neutral"} dot>{member.status}</Badge>
            </div>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
            <a href={`mailto:${member.email}`} className="text-xs muted">{member.email}</a>
            <div className="team-metrics">
              <div><strong>{member.projects}</strong><span>Projects</span></div>
              <div><strong>{member.tasks}</strong><span>Tasks</span></div>
            </div>
            <div className="row gap-6">
              <button type="button" className="btn btn-outline btn-sm w-full" onClick={() => setActive(member)}>Profile</button>
              <button type="button" className="btn-icon sm" aria-label={`Email ${member.name}`} onClick={() => showToast.info("Email", { description: `Composing to ${member.name} (demo).` })}>
                <Mail size={14} />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-24">
        <div className="card-body">
          <div className="grid-3">
            {[
              ["Design", 3, "primary"],
              ["Engineering", 4, "violet"],
              ["Product & QA", 3, "aqua"],
            ].map(([label, count, tone]) => (
              <div key={label}>
                <div className="row-between mb-8"><span className="text-xs fw-700">{label}</span><span className="text-xs muted">{count} people</span></div>
                <ProgressBar value={(count / team.length) * 100} tone={tone} thin />
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.name}
        description={active ? `${active.role} · ${active.email}` : ""}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setActive(null)}>Close</button>
            <button type="button" className="btn" onClick={() => { showToast.success("Message sent", { description: `${active?.name} will reply shortly (demo).` }); setActive(null); }}>
              <Mail size={15} /> Message
            </button>
          </>
        }
      >
        {active ? (
          <div className="stack">
            <div className="row-between">
              <Avatar name={active.name} size="xl" tone={active.tone} />
              <Badge tone={active.status === "Active" ? "success" : "warning"}>{active.status}</Badge>
            </div>
            <div className="order-summary">
              <div><span>Role</span><strong>{active.role}</strong></div>
              <div><span>Projects</span><strong>{active.projects}</strong></div>
              <div><span>Open tasks</span><strong>{active.tasks}</strong></div>
              <div><span>Status</span><strong>{active.status}</strong></div>
            </div>
            <div>
              <div className="row-between mb-8"><span className="text-xs fw-700">Current workload</span><span className="text-xs muted">{Math.min(96, active.tasks * 4)}%</span></div>
              <ProgressBar value={Math.min(96, active.tasks * 4)} tone={active.tasks > 20 ? "danger" : "primary"} thin />
            </div>
            <p className="text-sm muted">
              {active.name.split(" ")[0]} is currently contributing to {active.projects} projects and has {active.tasks} open tasks across the workspace.
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
