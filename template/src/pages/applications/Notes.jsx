import { useState } from "react";
import { NotebookPen, Plus, Search, Trash2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import { notes as seed } from "../../data/appData";
import { showToast } from "../../utils/toast";

export default function Notes() {
  const [notes, setNotes] = useState(seed);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ title: "", body: "", category: "Planning" });

  const list = notes.filter((note) =>
    `${note.title} ${note.body} ${note.category}`.toLowerCase().includes(query.toLowerCase()),
  );

  function addNote(event) {
    event.preventDefault();
    if (!draft.title.trim()) {
      showToast.warning("Title required", { description: "Give the note a short title." });
      return;
    }
    setNotes((current) => [
      {
        id: Date.now(),
        title: draft.title.trim(),
        body: draft.body.trim() || "No details yet.",
        category: draft.category,
        date: "Dec 04, 2026",
        color: ["primary", "violet", "aqua", "amber", "coral"][current.length % 5],
      },
      ...current,
    ]);
    setDraft({ title: "", body: "", category: "Planning" });
    setOpen(false);
    showToast.success("Note created", { description: draft.title });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Applications"
        title="Notes"
        subtitle="A scratchpad for decisions, meeting notes and half-formed ideas."
        actions={
          <button type="button" className="btn btn-sm" onClick={() => setOpen(true)}>
            <Plus size={15} /> New note
          </button>
        }
      />

      <div className="row-between mb-20 flex-wrap">
        <div className="search-box">
          <Search size={15} />
          <input
            className="input"
            placeholder="Search notes"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search notes"
          />
        </div>
        <Badge tone="primary">{list.length} notes</Badge>
      </div>

      <div className="notes-grid">
        {list.map((note) => (
          <Card className="note-card" key={note.id}>
            <div className="note-top">
              <span className={`note-dot ${note.color}`} />
              <Badge>{note.category}</Badge>
              <button
                type="button"
                className="btn-icon sm ml-auto"
                onClick={() => {
                  setNotes((current) => current.filter((item) => item.id !== note.id));
                  showToast.info("Note deleted");
                }}
                aria-label={`Delete ${note.title}`}
              >
                <Trash2 size={14} />
              </button>
            </div>
            <h3>{note.title}</h3>
            <p>{note.body}</p>
            <div className="note-foot">
              <span className="text-xs muted">{note.date}</span>
              <NotebookPen size={14} className="muted" />
            </div>
          </Card>
        ))}
        <button type="button" className="note-add" onClick={() => setOpen(true)}>
          <span><Plus size={20} /></span>
          Add a new note
        </button>
      </div>

      {list.length === 0 ? <p className="table-empty">No notes match “{query}”.</p> : null}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="New note"
        description="Notes are stored in local state for this session."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" form="note-form" className="btn">Create note</button>
          </>
        }
      >
        <form id="note-form" className="stack" onSubmit={addNote}>
          <div className="field">
            <label htmlFor="note-title">Title</label>
            <input id="note-title" className="input" value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} placeholder="What is this note about?" />
          </div>
          <div className="field">
            <label htmlFor="note-body">Details</label>
            <textarea id="note-body" className="textarea" value={draft.body} onChange={(event) => setDraft((current) => ({ ...current, body: event.target.value }))} placeholder="Write the details…" />
          </div>
          <div className="field">
            <label htmlFor="note-category">Category</label>
            <select id="note-category" className="select" value={draft.category} onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}>
              {["Planning", "Design", "Engineering", "Sales", "Marketing", "People"].map((category) => <option key={category}>{category}</option>)}
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
}
