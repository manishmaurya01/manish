import { useMemo, useState } from "react";
import { Check, ListChecks, Plus, Trash2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import Tabs from "../../components/ui/Tabs";
import { todos as seed } from "../../data/appData";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

const filters = [
  { id: "all", label: "All tasks" },
  { id: "active", label: "Active" },
  { id: "done", label: "Completed" },
];

export default function Todo() {
  const [todos, setTodos] = useState(seed);
  const [filter, setFilter] = useState("all");
  const [draft, setDraft] = useState("");

  const visible = useMemo(() => {
    if (filter === "active") return todos.filter((todo) => !todo.done);
    if (filter === "done") return todos.filter((todo) => todo.done);
    return todos;
  }, [todos, filter]);

  const done = todos.filter((todo) => todo.done).length;
  const percent = todos.length ? (done / todos.length) * 100 : 0;

  function add(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    setTodos((current) => [
      { id: Date.now(), text: draft.trim(), done: false, priority: "Medium", due: "Today" },
      ...current,
    ]);
    setDraft("");
    showToast.success("Task added", { description: draft.trim() });
  }

  function toggle(id) {
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
    );
  }

  function remove(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }

  return (
    <div>
      <PageHeader
        eyebrow="Applications"
        title="To-do list"
        subtitle="Capture, prioritise and finish the small things before they pile up."
        actions={<Badge tone="success">{done} of {todos.length} complete</Badge>}
      />

      <div className="todo-layout">
        <Card>
          <CardHeader
            title="My tasks"
            subtitle={`${todos.length - done} remaining today`}
            action={<Badge tone="primary">{Math.round(percent)}%</Badge>}
          />
          <div className="card-body">
            <ProgressBar value={percent} tone="success" label="Daily progress" />

            <form className="todo-form" onSubmit={add}>
              <div className="input-icon-wrap">
                <ListChecks size={16} />
                <input
                  className="input"
                  placeholder="Add a new task…"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  aria-label="New task"
                />
              </div>
              <button type="submit" className="btn">
                <Plus size={15} /> Add
              </button>
            </form>

            <Tabs tabs={filters} active={filter} onChange={setFilter} className="mb-16" />

            <div className="todo-list">
              {visible.map((todo) => (
                <div className={cx("todo-item", todo.done && "done")} key={todo.id}>
                  <button
                    type="button"
                    className="todo-check"
                    onClick={() => toggle(todo.id)}
                    aria-label={todo.done ? `Mark ${todo.text} incomplete` : `Complete ${todo.text}`}
                    aria-pressed={todo.done}
                  >
                    {todo.done ? <Check size={13} /> : null}
                  </button>
                  <div className="todo-body">
                    <span>{todo.text}</span>
                    <small>{todo.due} · {todo.priority} priority</small>
                  </div>
                  <Badge tone={todo.priority === "High" ? "danger" : todo.priority === "Medium" ? "warning" : "success"}>
                    {todo.priority}
                  </Badge>
                  <button type="button" className="btn-icon sm" onClick={() => remove(todo.id)} aria-label={`Delete ${todo.text}`}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              {visible.length === 0 ? (
                <p className="table-empty">Nothing here. Add a task or switch filters.</p>
              ) : null}
            </div>

            {done > 0 ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm mt-16"
                onClick={() => {
                  setTodos((current) => current.filter((todo) => !todo.done));
                  showToast.info("Completed tasks cleared");
                }}
              >
                Clear completed ({done})
              </button>
            ) : null}
          </div>
        </Card>

        <div className="stack">
          <Card>
            <CardHeader title="Today at a glance" subtitle="Your workload summary" />
            <div className="card-body">
              <div className="todo-summary">
                <div>
                  <strong>{todos.filter((todo) => !todo.done && todo.priority === "High").length}</strong>
                  <span>High priority</span>
                </div>
                <div>
                  <strong>{todos.filter((todo) => !todo.done).length}</strong>
                  <span>Open tasks</span>
                </div>
                <div>
                  <strong>{done}</strong>
                  <span>Completed</span>
                </div>
              </div>
              <div className="alert alert-info mt-16">
                <ListChecks size={16} />
                <div>
                  <strong>Small wins compound</strong>
                  You cleared {done} tasks this session. Keep the streak going.
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Suggested next" subtitle="Based on due dates" />
            <div className="card-body">
              <div className="stack">
                {todos.filter((todo) => !todo.done).slice(0, 4).map((todo) => (
                  <div className="list-row" key={todo.id}>
                    <span className="todo-suggestion-dot" />
                    <div className="list-main">
                      <strong>{todo.text}</strong>
                      <small>Due {todo.due}</small>
                    </div>
                    <button type="button" className="btn btn-soft btn-sm" onClick={() => toggle(todo.id)}>
                      Done
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
