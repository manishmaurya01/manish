import { useState } from "react";
import { Calendar, MessageSquare, Plus, User } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import { kanban } from "../../data/appData";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

const priorityTone = { High: "danger", Medium: "warning", Low: "success" };

export default function Kanban() {
  const [board, setBoard] = useState(kanban);
  const [modalOpen, setModalOpen] = useState(false);
  const [dragId, setDragId] = useState(null);
  const [draft, setDraft] = useState({ title: "", tag: "Frontend", priority: "Medium", assignee: "Alex Morgan" });

  function addTask(event) {
    event.preventDefault();
    if (!draft.title.trim()) {
      showToast.warning("Task needs a title", { description: "Add a short description before creating it." });
      return;
    }
    const task = {
      id: `K-${Date.now()}`,
      title: draft.title.trim(),
      tag: draft.tag,
      priority: draft.priority,
      assignee: draft.assignee,
      due: "Dec 12",
      comments: 0,
    };
    setBoard((current) =>
      current.map((column) =>
        column.id === "todo" ? { ...column, tasks: [task, ...column.tasks] } : column,
      ),
    );
    setDraft({ title: "", tag: "Frontend", priority: "Medium", assignee: "Alex Morgan" });
    setModalOpen(false);
    showToast.success("Task created", { description: task.title });
  }

  function drop(columnId) {
    if (!dragId) return;
    setBoard((current) => {
      let moved = null;
      const stripped = current.map((column) => ({
        ...column,
        tasks: column.tasks.filter((task) => {
          if (task.id === dragId) {
            moved = task;
            return false;
          }
          return true;
        }),
      }));
      if (!moved) return current;
      return stripped.map((column) =>
        column.id === columnId
          ? { ...column, tasks: [moved, ...column.tasks] }
          : column,
      );
    });
    const target = board.find((column) => column.id === columnId);
    showToast.info("Task moved", { description: `Moved to ${target?.title || "column"}.` });
    setDragId(null);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Applications"
        title="Kanban board"
        subtitle="Drag cards between columns to move work forward. Changes stay local to this demo."
        actions={
          <>
            <Badge tone="primary">Sprint 24</Badge>
            <button type="button" className="btn btn-sm" onClick={() => setModalOpen(true)}>
              <Plus size={15} /> Add task
            </button>
          </>
        }
      />

      <div className="kanban">
        {board.map((column) => (
          <section
            key={column.id}
            className="kanban-column"
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => drop(column.id)}
          >
            <header className="kanban-head">
              <div>
                <span className={`kanban-dot ${column.tone}`} />
                <strong>{column.title}</strong>
              </div>
              <span className="badge">{column.tasks.length}</span>
            </header>

            <div className="kanban-tasks">
              {column.tasks.map((task) => (
                <article
                  key={task.id}
                  className={cx("kanban-card", dragId === task.id && "dragging")}
                  draggable
                  onDragStart={() => setDragId(task.id)}
                  onDragEnd={() => setDragId(null)}
                >
                  <div className="row-between mb-8">
                    <span className="badge badge-violet">{task.tag}</span>
                    <Badge tone={priorityTone[task.priority]}>{task.priority}</Badge>
                  </div>
                  <h4>{task.title}</h4>
                  <div className="kanban-meta">
                    <span><Calendar size={12} /> {task.due}</span>
                    <span><MessageSquare size={12} /> {task.comments}</span>
                    <span className="kanban-assignee"><User size={12} /> {task.assignee.split(" ")[0]}</span>
                  </div>
                </article>
              ))}

              <button type="button" className="kanban-add" onClick={() => setModalOpen(true)}>
                <Plus size={14} /> Add a task
              </button>
            </div>
          </section>
        ))}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add task"
        description="New tasks land in the To do column."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" form="task-form" className="btn">Create task</button>
          </>
        }
      >
        <form id="task-form" className="stack" onSubmit={addTask}>
          <div className="field">
            <label htmlFor="task-title">Task title</label>
            <input
              id="task-title"
              className="input"
              placeholder="What needs to be done?"
              value={draft.title}
              onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
            />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="task-tag">Tag</label>
              <select id="task-tag" className="select" value={draft.tag} onChange={(event) => setDraft((current) => ({ ...current, tag: event.target.value }))}>
                {["Frontend", "Backend", "Design", "Billing", "Planning", "Marketing"].map((tag) => <option key={tag}>{tag}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="task-priority">Priority</label>
              <select id="task-priority" className="select" value={draft.priority} onChange={(event) => setDraft((current) => ({ ...current, priority: event.target.value }))}>
                {["High", "Medium", "Low"].map((priority) => <option key={priority}>{priority}</option>)}
              </select>
            </div>
            <div className="field full">
              <label htmlFor="task-assignee">Assignee</label>
              <select id="task-assignee" className="select" value={draft.assignee} onChange={(event) => setDraft((current) => ({ ...current, assignee: event.target.value }))}>
                {["Alex Morgan", "Sarah Chen", "Jamie Park", "Taylor Reyes", "Drew Cano"].map((name) => <option key={name}>{name}</option>)}
              </select>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
