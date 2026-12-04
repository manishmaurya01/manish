import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Archive,
  ChevronLeft,
  File,
  Inbox,
  Mail,
  PenSquare,
  Reply,
  Search,
  Send,
  Star,
  Trash2,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import { emails } from "../../data/appData";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

const folders = [
  { label: "Inbox", icon: Inbox, count: 8 },
  { label: "Starred", icon: Star, count: 3 },
  { label: "Sent", icon: Send, count: 0 },
  { label: "Archive", icon: Archive, count: 0 },
  { label: "Trash", icon: Trash2, count: 0 },
];

export default function EmailInbox() {
  const [activeId, setActiveId] = useState(1);
  const [folder, setFolder] = useState("Inbox");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(emails);

  const active = selected.find((email) => email.id === activeId) || selected[0];
  const list = selected.filter((email) =>
    `${email.from} ${email.subject}`.toLowerCase().includes(query.toLowerCase()),
  );

  function toggleStar(id) {
    setSelected((current) =>
      current.map((email) => (email.id === id ? { ...email, starred: !email.starred } : email)),
    );
  }

  function remove(id) {
    setSelected((current) => current.filter((email) => email.id !== id));
    showToast.success("Moved to trash", { description: "The message was removed from your inbox." });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Applications"
        title="Email inbox"
        subtitle="Read, triage and reply without leaving the admin shell."
        actions={
          <Link to="/apps/email/compose" className="btn btn-sm">
            <PenSquare size={15} /> Compose
          </Link>
        }
      />

      <div className="email-app card">
        <aside className="email-folders">
          <Link to="/apps/email/compose" className="btn w-full mb-16">
            <PenSquare size={15} /> New message
          </Link>
          {folders.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                className={cx("email-folder", folder === item.label && "active")}
                onClick={() => setFolder(item.label)}
              >
                <Icon size={16} />
                {item.label}
                {item.count ? <span>{item.count}</span> : null}
              </button>
            );
          })}
          <div className="email-storage">
            <div className="row-between mb-8">
              <span className="text-xs fw-700">Storage</span>
              <span className="text-xs muted">2.4 / 15 GB</span>
            </div>
            <div className="progress thin"><span style={{ width: "16%" }} /></div>
          </div>
        </aside>

        <div className="email-list">
          <div className="email-list-head">
            <div className="search-box">
              <Search size={14} />
              <input
                className="input"
                placeholder="Search mail"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search mail"
              />
            </div>
            <Badge tone="primary">{list.length} messages</Badge>
          </div>
          <div className="email-items">
            {list.map((email) => (
              <button
                key={email.id}
                type="button"
                className={cx("email-item", active.id === email.id && "active", email.unread && "unread")}
                onClick={() => setActiveId(email.id)}
              >
                <Avatar name={email.from} size="sm" />
                <div className="email-item-body">
                  <div className="row-between">
                    <strong>{email.from}</strong>
                    <span className="text-xs muted">{email.time}</span>
                  </div>
                  <div className="email-subject">{email.subject}</div>
                  <div className="email-preview">{email.preview}</div>
                </div>
                {email.starred ? <Star size={13} className="email-star" fill="currentColor" /> : null}
              </button>
            ))}
          </div>
        </div>

        <section className="email-detail">
          {active ? (
            <>
              <header className="email-detail-head">
                <div>
                  <h2>{active.subject}</h2>
                  <div className="email-detail-meta">
                    <Avatar name={active.from} size="sm" />
                    <div>
                      <strong>{active.from}</strong>
                      <span>{active.email} · to me</span>
                    </div>
                    <span className="email-time">{active.time}</span>
                  </div>
                </div>
                <div className="email-detail-actions">
                  <button type="button" className="btn-icon sm" onClick={() => toggleStar(active.id)} aria-label="Star message">
                    <Star size={15} fill={active.starred ? "currentColor" : "none"} />
                  </button>
                  <button type="button" className="btn-icon sm" aria-label="Archive"><Archive size={15} /></button>
                  <button type="button" className="btn-icon sm" onClick={() => remove(active.id)} aria-label="Delete"><Trash2 size={15} /></button>
                </div>
              </header>

              <div className="email-body">
                <p>Hi Manish,</p>
                <p>{active.preview}</p>
                <p>
                  I have attached the latest scope document and a short summary
                  of the decisions from our last call. Nothing here blocks the
                  timeline, but the SSO configuration needs a second pair of
                  eyes before Friday.
                </p>
                <p>
                  Let me know if you would like to walk through it together.
                  Otherwise I will assume the current plan is approved.
                </p>
                <p>Best,<br />{active.from.split(" ")[0]}</p>
                <div className="email-attachment">
                  <span className="email-file"><File size={16} /></span>
                  <div>
                    <strong>scope-document.pdf</strong>
                    <small>1.8 MB · PDF</small>
                  </div>
                  <button type="button" className="btn btn-outline btn-sm">Download</button>
                </div>
              </div>

              <div className="email-reply">
                <div className="row-between mb-8">
                  <span className="text-xs muted">Replying to {active.from}</span>
                  <button type="button" className="btn btn-ghost btn-sm"><ChevronLeft size={14} /> Back</button>
                </div>
                <textarea className="textarea" rows={3} placeholder="Write a reply…" />
                <div className="row-between mt-12">
                  <button type="button" className="btn btn-ghost btn-sm"><Mail size={14} /> Attach</button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => showToast.success("Reply sent", { description: `Your message to ${active.from} was sent (demo).` })}
                  >
                    <Reply size={14} /> Send reply
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>No message selected</h3>
              <p>Choose a conversation from the list to read it.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
