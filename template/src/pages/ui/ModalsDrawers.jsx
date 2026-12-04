import { useState } from "react";
import { Maximize2, PanelRight, Settings2, Trash2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Modal from "../../components/ui/Modal";
import Drawer from "../../components/ui/Drawer";
import Button from "../../components/ui/Button";
import { Card, CardHeader } from "../../components/ui/Card";
import { showToast } from "../../utils/toast";

export default function ModalsDrawers() {
  const [basic, setBasic] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [form, setForm] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [wide, setWide] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Modals & Drawers"
        subtitle="Overlay patterns for focused tasks, confirmations and contextual detail."
      />

      <div className="grid-2">
        <Card>
          <CardHeader title="Modals" subtitle="Centered dialogs for short, focused interactions." />
          <div className="card-body">
            <div className="button-row">
              <Button size="sm" onClick={() => setBasic(true)}>Basic modal</Button>
              <Button size="sm" variant="danger" icon={Trash2} onClick={() => setConfirm(true)}>Destructive</Button>
              <Button size="sm" variant="outline" icon={Settings2} onClick={() => setForm(true)}>Form modal</Button>
              <Button size="sm" variant="ghost" icon={Maximize2} onClick={() => setWide(true)}>Wide modal</Button>
            </div>
            <p className="text-xs muted mt-16">
              Modals trap focus, close on Escape and lock body scroll. The
              backdrop click closes without submitting.
            </p>
          </div>
        </Card>

        <Card>
          <CardHeader title="Drawers" subtitle="Side panels for detail without losing context." />
          <div className="card-body">
            <Button size="sm" icon={PanelRight} onClick={() => setDrawer(true)}>Open right drawer</Button>
            <p className="text-xs muted mt-16">
              Use drawers when the user needs to reference the list behind the
              panel, or when the content is taller than a modal should be.
            </p>
            <div className="divider my-16" />
            <div className="stack">
              {[
                ["Right drawer", "Default detail panel"],
                ["Left drawer", "Alternate side support"],
              ].map(([title, detail]) => (
                <div className="row-between" key={title}>
                  <div>
                    <div className="text-sm fw-700">{title}</div>
                    <div className="text-xs muted">{detail}</div>
                  </div>
                  <span className="badge badge-info">Enabled</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Modal
        open={basic}
        onClose={() => setBasic(false)}
        title="Invite your team"
        description="Send an invitation to collaborate in this workspace."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setBasic(false)}>Cancel</button>
            <button type="button" className="btn" onClick={() => { showToast.success("Invite sent"); setBasic(false); }}>Send invite</button>
          </>
        }
      >
        <p className="text-sm muted">
          Invitations expire after seven days. You can resend or revoke them at
          any time from the user management screen.
        </p>
      </Modal>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Delete workspace?"
        description="This action cannot be undone."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirm(false)}>Keep workspace</button>
            <button type="button" className="btn btn-danger" onClick={() => { showToast.error("Workspace deleted", { description: "This was a demo action — nothing was removed." }); setConfirm(false); }}>
              <Trash2 size={15} /> Delete permanently
            </button>
          </>
        }
      >
        <div className="alert alert-danger">
          <Trash2 size={16} />
          <div>
            <strong>All data will be removed</strong>
            Projects, invoices and history would be permanently deleted in a real
            implementation.
          </div>
        </div>
      </Modal>

      <Modal
        open={form}
        onClose={() => setForm(false)}
        title="Create a project"
        description="Add the basics now — you can invite the team later."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setForm(false)}>Cancel</button>
            <button type="submit" form="modal-project-form" className="btn">Create project</button>
          </>
        }
      >
        <form
          id="modal-project-form"
          className="stack"
          onSubmit={(event) => {
            event.preventDefault();
            showToast.success("Project created", { description: "The new project is ready (demo)." });
            setForm(false);
          }}
        >
          <div className="field">
            <label htmlFor="modal-project-name">Project name</label>
            <input id="modal-project-name" className="input" placeholder="e.g. Partner Portal" required />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="modal-project-owner">Owner</label>
              <select id="modal-project-owner" className="select">
                <option>Sarah Chen</option>
                <option>Alex Morgan</option>
                <option>Drew Cano</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="modal-project-due">Due date</label>
              <input id="modal-project-due" type="date" className="input" defaultValue="2027-01-15" />
            </div>
          </div>
        </form>
      </Modal>

      <Modal
        open={wide}
        onClose={() => setWide(false)}
        title="Release notes"
        description="Everything included in the December update."
        size={820}
        footer={<button type="button" className="btn" onClick={() => setWide(false)}>Close</button>}
      >
        <div className="release-list">
          {[
            ["New finance report builder", "Compose custom reports from any metric and save the layout."],
            ["Faster command palette", "Search now covers every page, action and saved view."],
            ["Accessibility pass", "Focus rings, labels and keyboard navigation were audited."],
          ].map(([title, text]) => (
            <div className="release-item" key={title}>
              <span className="release-dot" />
              <div>
                <strong>{title}</strong>
                <p className="text-xs muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Modal>

      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        title="Activity details"
        width={440}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setDrawer(false)}>Close</button>
            <button type="button" className="btn" onClick={() => { showToast.success("Marked as reviewed"); setDrawer(false); }}>Mark reviewed</button>
          </>
        }
      >
        <div className="stack">
          <div className="row-between">
            <div>
              <div className="strong">Checkout flow QA</div>
              <div className="text-xs muted">Nexora Platform · Task K-4</div>
            </div>
            <span className="badge badge-warning">In review</span>
          </div>
          <div className="order-summary">
            <div><span>Assignee</span><strong>Taylor Reyes</strong></div>
            <div><span>Priority</span><strong>High</strong></div>
            <div><span>Due</span><strong>Dec 05</strong></div>
            <div><span>Comments</span><strong>8</strong></div>
          </div>
          <div>
            <div className="text-xs fw-700 mb-8">Description</div>
            <p className="text-sm muted">
              Verify the new payment step across desktop and mobile, including
              error recovery and the empty cart state. Capture screenshots for
              the release notes.
            </p>
          </div>
          <div className="timeline">
            <div className="timeline-item success">
              <strong>QA started</strong>
              <span>Taylor moved the task into review.</span>
            </div>
            <div className="timeline-item warning">
              <strong>Two edge cases found</strong>
              <span>Discount codes are lost on refresh.</span>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
