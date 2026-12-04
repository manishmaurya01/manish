import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Info,
  Mail,
  Paperclip,
  Phone,
  Search,
  Send,
  Smile,
  Video,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import { chatContacts, chatMessages } from "../../data/appData";
import { cx } from "../../utils/cx";

export default function Chat() {
  const [activeId, setActiveId] = useState(1);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState(chatMessages);
  const active = chatContacts.find((contact) => contact.id === activeId);

  const filtered = chatContacts.filter((contact) =>
    contact.name.toLowerCase().includes(query.toLowerCase()),
  );

  function send(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        from: "me",
        text: draft.trim(),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setDraft("");
  }

  return (
    <div>
      <PageHeader
        eyebrow="Applications"
        title="Team chat"
        subtitle="A focused conversation view with presence, threads and attachments."
        actions={<Badge tone="success" dot>3 teammates online</Badge>}
      />

      <div className="chat-app card">
        <aside className="chat-side">
          <div className="chat-side-head">
            <div className="search-box">
              <Search size={14} />
              <input
                className="input"
                placeholder="Search conversations"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search conversations"
              />
            </div>
          </div>
          <div className="chat-contact-list">
            {filtered.map((contact) => (
              <button
                key={contact.id}
                type="button"
                className={cx("chat-contact", contact.id === activeId && "active")}
                onClick={() => setActiveId(contact.id)}
              >
                <Avatar name={contact.name} status={contact.status} />
                <div className="chat-contact-body">
                  <div className="row-between">
                    <strong>{contact.name}</strong>
                    {contact.unread ? <span className="chat-unread">{contact.unread}</span> : null}
                  </div>
                  <small>{contact.last}</small>
                </div>
              </button>
            ))}
          </div>
        </aside>

        <section className="chat-panel">
          <header className="chat-panel-head">
            <div className="table-cell">
              <Avatar name={active.name} status={active.status} />
              <div>
                <strong className="text-sm">{active.name}</strong>
                <div className="text-xs muted">{active.role} · {active.status}</div>
              </div>
            </div>
            <div className="chat-panel-actions">
              <button type="button" className="btn-icon sm" aria-label="Start voice call"><Phone size={15} /></button>
              <button type="button" className="btn-icon sm" aria-label="Start video call"><Video size={15} /></button>
              <button type="button" className="btn-icon sm" aria-label="Conversation details"><Info size={15} /></button>
            </div>
          </header>

          <div className="chat-log">
            <div className="chat-day">Today</div>
            {messages.map((message) => (
              <div key={message.id} className={cx("chat-message", message.from === "me" && "me")}>
                {message.from !== "me" ? <Avatar name={active.name} size="sm" /> : null}
                <div>
                  <div className="chat-bubble">{message.text}</div>
                  <span className="chat-time">{message.time}</span>
                </div>
              </div>
            ))}
          </div>

          <form className="chat-composer" onSubmit={send}>
            <button type="button" className="btn-icon sm" aria-label="Attach a file"><Paperclip size={16} /></button>
            <input
              className="input"
              placeholder={`Message ${active.name.split(" ")[0]}…`}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              aria-label="Message"
            />
            <button type="button" className="btn-icon sm" aria-label="Add emoji"><Smile size={16} /></button>
            <button type="submit" className="btn btn-sm" aria-label="Send message">
              <Send size={15} /> Send
            </button>
          </form>
        </section>
      </div>

      <div className="chat-shortcuts">
        <Link to="/apps/email"><Mail size={14} /> Open inbox</Link>
        <span className="muted text-xs">Press Enter to send · demo conversation</span>
      </div>
    </div>
  );
}
