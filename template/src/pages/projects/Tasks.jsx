import { useMemo, useState } from "react";
import { Calendar, Filter, MessageSquare, Plus, User } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { Card, CardHeader } from "../../components/ui/Card";
import ProgressBar from "../../components/ui/ProgressBar";
import { kanban } from "../../data/appData";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

const priorityTone = { High: "danger", Medium: "warning", Low: "success" };

const projectByTask = {
  "K-1": "Nexora Platform",
  "K-2": "Marketing Site",
  "K-3": "Nexora Platform",
  "K-4": "Design System",
  "K-5": "Design System",
  "K-6": "Data Warehouse",
  "K-7": "Mobile App v3",
  "K-8": "Partner Portal",
  "K-9": "Nexora Platform",
  "K-10": "Design System",
};

export default function Tasks() {
  const [focus, setFocus] = useState("All projects");
  const [board, setBoard] = useState(kanban);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ title: "", project: "Nexora Platform", priority: "Medium" });

  const allTasks = useMemo(
    () => board.flatMap((column) => column.tasks.map((task) => ({ ...task, column: column.title }))),
    [board],
  );

  const visible = useMemo(
    () =>
      focus === "All projects"
        ? board
        : board.map((column) => ({
            ...column,
            tasks: column.tasks.filter((task) => projectByTask[task.id] === focus),
          })),
    [board, focus],
  );

  function addTask(event) {
    event.preventDefault();
    if (!draft.title.trim()) {
      showToast.warning("Task needs a title");
      return;
    }
    setBoard((current) =>
      current.map((column) =>
        column.id === "todo"
          ? {
              ...column,
              tasks: [
                { id: `K-${Date.now()}`, title: draft.title.trim(), tag: "Planning", priority: draft.priority, assignee: "Sarah Chen", due: "Dec 14", comments: 0 },
                ...column.tasks,
              ],
            }
          : column,
      ),
    );
    showToast.success("Task added to backlog", { description: draft.title.trim() });
    setDraft({ title: "", project: "Nexora Platform", priority: "Medium" });
    setOpen(false);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Projects"
        title="Task board"
        subtitle="A cross-project view of what is queued, moving and ready to review."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => showToast.info("Filters", { description: "Task filters are demonstrated with the project selector below." })}>
              <Filter size={15} /> Filter
            </button>
            <Button size="sm" icon={Plus} onClick={() => setOpen(true)}>Add task</Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        {[
          ["Open tasks", allTasks.length, "primary"],
          ["In progress", allTasks.filter((task) => task.column === "In progress").length, "violet"],
          ["Awaiting review", allTasks.filter((task) => task.column === "In review").length, "amber"],
          ["Completed", allTasks.filter((task) => task.column === "Completed").length, "aqua"],
        ].map(([label, value, tone]) => (
          <div className="mini-stat card card-pad" key={label}>
            <span className={`stat-icon ${tone}`}><Calendar size={19} /></span>
            <div><strong>{value}</strong><span>{label}</span></div>
          </div>
        ))}
      </div>

      <Card className="mb-24">
        <CardHeader title="Sprint 24" subtitle="December 2026 · cross-project delivery" action={<Badge tone="primary">Week 49</Badge>} />
        <div className="card-body">
          <div className="grid-3">
            {[
              ["Sprint progress", 68, "primary"],
              ["On-time delivery", 92, "aqua"],
              ["Capacity used", 84, "amber"],
            ].map(([label, value, tone]) => (
              <div key={label}>
                <div className="row-between mb-8"><span className="text-xs fw-700">{label}</span><span className="text-xs muted">{value}%</span></div>
                <ProgressBar value={value} tone={tone} thin />
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="filter-bar mb-20">
        <div className="chips">
          {["All projects", "Nexora Platform", "Design System", "Data Warehouse", "Mobile App v3", "Marketing Site"].map((project) => (
            <button
              key={project}
              type="button"
              className={cx("chip", focus === project && "active")}
              onClick={() => setFocus(project)}
            >
              {project}
            </button>
          ))}
        </div>
        <span className="text-xs muted">{visible.reduce((sum, column) => sum + column.tasks.length, 0)} tasks</span>
      </div>

      <div className="task-board">
        {visible.map((column) => (
          <section className="task-column" key={column.id}>
            <header className="task-column-head">
              <div>
                <span className={`kanban-dot ${column.tone}`} />
                <strong>{column.title}</strong>
              </div>
              <Badge>{column.tasks.length}</Badge>
            </header>
            <div className="task-column-body">
              {column.tasks.map((task) => (
                <article className="task-card" key={task.id}>
                  <div className="row-between mb-8">
                    <span className="badge badge-violet">{task.tag}</span>
                    <Badge tone={priorityTone[task.priority]}>{task.priority}</Badge>
                  </div>
                  <h4>{task.title}</h4>
                  <span className="text-xs muted">{projectByTask[task.id] || "Nexora Platform"}</span>
                  <div className="task-card-foot">
                    <span><Calendar size={12} /> {task.due}</span>
                    <span><MessageSquare size={12} /> {task.comments}</span>
                    <span><User size={12} /> {task.assignee.split(" ")[0]}</span>
                  </div>
                </article>
              ))}
              <button type="button" className="kanban-add" onClick={() => setOpen(true)}>
                <Plus size={14} /> Add task
              </button>
            </div>
          </section>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add task"
        description="New tasks are added to the To do column for this demo."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" form="project-task-form" className="btn">Create task</button>
          </>
        }
      >
        <form id="project-task-form" className="stack" onSubmit={addTask}>
          <div className="field">
            <label htmlFor="project-task-title">Task title</label>
            <input id="project-task-title" className="input" placeholder="What needs to be done?" value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="project-task-project">Project</label>
              <select id="project-task-project" className="select" value={draft.project} onChange={(event) => setDraft((current) => ({ ...current, project: event.target.value }))}>
                {["Nexora Platform", "Design System", "Data Warehouse", "Mobile App v3", "Marketing Site"].map((project) => <option key={project}>{project}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="project-task-priority">Priority</label>
              <select id="project-task-priority" className="select" value={draft.priority} onChange={(event) => setDraft((current) => ({ ...current, priority: event.target.value }))}>
                {["High", "Medium", "Low"].map((priority) => <option key={priority}>{priority}</option>)}
              </select>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
