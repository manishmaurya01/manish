import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bold,
  Italic,
  Link as LinkIcon,
  Paperclip,
  Send,
  Underline,
  X,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { showToast } from "../../utils/toast";

export default function ComposeEmail() {
  const navigate = useNavigate();
  const [attachments, setAttachments] = useState(["brief.pdf"]);
  const [drag, setDrag] = useState(false);

  function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.to.value.includes("@")) {
      showToast.error("Recipient required", { description: "Enter a valid email address." });
      return;
    }
    showToast.success("Message sent", {
      description: `Your email to ${form.to.value} is on its way (demo).`,
    });
    navigate("/apps/email");
  }

  return (
    <div>
      <PageHeader
        eyebrow="Applications"
        title="Compose message"
        subtitle="A rich compose surface with attachments and clear send states."
        actions={
          <Link to="/apps/email" className="btn btn-outline btn-sm">
            <ArrowLeft size={15} /> Back to inbox
          </Link>
        }
      />

      <form className="card compose-card" onSubmit={send}>
        <div className="compose-head">
          <div className="row-between">
            <h2>New message</h2>
            <button type="button" className="btn-icon sm" onClick={() => navigate("/apps/email")} aria-label="Discard">
              <X size={15} />
            </button>
          </div>
          <div className="compose-field">
            <label htmlFor="to">To</label>
            <input id="to" name="to" className="input" placeholder="recipient@company.com" defaultValue="olivia@acme.com" />
          </div>
          <div className="compose-field">
            <label htmlFor="cc">Cc</label>
            <input id="cc" className="input" placeholder="Optional recipients" />
          </div>
          <div className="compose-field">
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" className="input" placeholder="What is this about?" defaultValue="Q1 partnership proposal" />
          </div>
        </div>

        <div className="compose-toolbar">
          <div className="compose-tools">
            <button type="button" className="btn-icon sm" aria-label="Bold"><Bold size={15} /></button>
            <button type="button" className="btn-icon sm" aria-label="Italic"><Italic size={15} /></button>
            <button type="button" className="btn-icon sm" aria-label="Underline"><Underline size={15} /></button>
            <button type="button" className="btn-icon sm" aria-label="Insert link"><LinkIcon size={15} /></button>
          </div>
          <span className="text-xs muted">Plain text demo editor</span>
        </div>

        <textarea
          className="textarea compose-body"
          placeholder="Write your message…"
          defaultValue={"Hi Olivia,\n\nThanks for the call yesterday. Attaching the revised scope and commercial terms for Q1.\n\nLet me know if anything needs clarifying.\n\nBest,\nManish"}
        />

        <div
          className={`dropzone compose-drop ${drag ? "drag" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDrag(false);
            const name = event.dataTransfer.files[0]?.name || "attachment.pdf";
            setAttachments((current) => [...current, name]);
            showToast.info("File attached", { description: name });
          }}
        >
          <Paperclip size={20} />
          <div>
            <strong className="text-sm">Drop files here</strong>
            <p className="text-xs muted">or click to browse · up to 25 MB per file</p>
          </div>
          <label className="btn btn-outline btn-sm">
            Browse
            <input
              type="file"
              hidden
              onChange={(event) => {
                const name = event.target.files[0]?.name;
                if (name) {
                  setAttachments((current) => [...current, name]);
                  showToast.info("File attached", { description: name });
                }
              }}
            />
          </label>
        </div>

        {attachments.length ? (
          <div className="compose-attachments">
            {attachments.map((file) => (
              <span className="compose-chip" key={file}>
                <Paperclip size={12} /> {file}
                <button type="button" onClick={() => setAttachments((current) => current.filter((item) => item !== file))} aria-label={`Remove ${file}`}>
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        ) : null}

        <div className="compose-foot">
          <div className="row">
            <button type="submit" className="btn"><Send size={15} /> Send message</button>
            <button type="button" className="btn btn-outline" onClick={() => showToast.success("Draft saved", { description: "Your message was saved to drafts." })}>
              Save draft
            </button>
          </div>
          <span className="text-xs muted">Draft autosaved locally</span>
        </div>
      </form>
    </div>
  );
}
