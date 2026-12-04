import { useState } from "react";
import { Mail, Phone, Plus, UserPlus } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import { contacts } from "../../data/appData";
import { showToast } from "../../utils/toast";

export default function Contacts() {
  const [rows, setRows] = useState(contacts);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", email: "", company: "", role: "" });

  const columns = [
    {
      key: "name",
      label: "Contact",
      render: (row) => (
        <div className="table-cell">
          <Avatar name={row.name} tone={row.tone} />
          <div>
            <div className="strong">{row.name}</div>
            <div className="text-xs muted">{row.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: "company",
      label: "Company",
      render: (row) => (
        <div>
          <div className="strong">{row.company}</div>
          <div className="text-xs muted">{row.role}</div>
        </div>
      ),
    },
    {
      key: "phone",
      label: "Phone",
      render: (row) => <span className="text-xs">{row.phone}</span>,
    },
    {
      key: "status",
      label: "Relationship",
      render: (row) => <Badge tone={row.status === "Customer" ? "success" : row.status === "Lead" ? "warning" : "violet"} dot>{row.status}</Badge>,
    },
  ];

  function addContact(event) {
    event.preventDefault();
    if (!draft.name.trim() || !draft.email.includes("@")) {
      showToast.error("Missing details", { description: "A name and valid email are required." });
      return;
    }
    setRows((current) => [
      {
        id: Date.now(),
        name: draft.name.trim(),
        email: draft.email.trim(),
        phone: "+1 (555) 000-0000",
        company: draft.company || "Independent",
        role: draft.role || "Contact",
        status: "Prospect",
        tone: (current.length % 6) + 1,
      },
      ...current,
    ]);
    setDraft({ name: "", email: "", company: "", role: "" });
    setOpen(false);
    showToast.success("Contact added", { description: `${draft.name} is now in your contacts.` });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Applications"
        title="Contacts"
        subtitle="A lightweight address book for customers, partners and prospects."
        actions={
          <button type="button" className="btn btn-sm" onClick={() => setOpen(true)}>
            <UserPlus size={15} /> Add contact
          </button>
        }
      />

      <div className="grid-3 mb-24">
        <div className="mini-stat card card-pad">
          <span className="stat-icon"><UserPlus size={19} /></span>
          <div>
            <strong>{rows.length}</strong>
            <span>Total contacts</span>
          </div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon aqua"><Phone size={19} /></span>
          <div>
            <strong>{rows.filter((row) => row.status === "Customer").length}</strong>
            <span>Active customers</span>
          </div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon violet"><Mail size={19} /></span>
          <div>
            <strong>{rows.filter((row) => row.status !== "Customer").length}</strong>
            <span>Leads & partners</span>
          </div>
        </div>
      </div>

      <div className="card card-pad">
        <DataTable
          columns={columns}
          rows={rows}
          searchPlaceholder="Search contacts by name, company or email…"
          filters={[
            {
              key: "status",
              label: "All relationships",
              options: [
                { value: "Customer", label: "Customer" },
                { value: "Lead", label: "Lead" },
                { value: "Partner", label: "Partner" },
                { value: "Prospect", label: "Prospect" },
              ],
            },
          ]}
          pageSize={6}
          exportFileName="nexora-contacts"
        />
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add contact"
        description="Create a new contact record. This demo stores it in local state."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" form="contact-form" className="btn"><Plus size={15} /> Add contact</button>
          </>
        }
      >
        <form id="contact-form" className="form-grid" onSubmit={addContact}>
          <div className="field full">
            <label htmlFor="contact-name">Full name</label>
            <input id="contact-name" className="input" value={draft.name} onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))} placeholder="Jane Cooper" />
          </div>
          <div className="field full">
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" type="email" className="input" value={draft.email} onChange={(event) => setDraft((current) => ({ ...current, email: event.target.value }))} placeholder="jane@company.com" />
          </div>
          <div className="field">
            <label htmlFor="contact-company">Company</label>
            <input id="contact-company" className="input" value={draft.company} onChange={(event) => setDraft((current) => ({ ...current, company: event.target.value }))} placeholder="Acme Inc." />
          </div>
          <div className="field">
            <label htmlFor="contact-role">Role</label>
            <input id="contact-role" className="input" value={draft.role} onChange={(event) => setDraft((current) => ({ ...current, role: event.target.value }))} placeholder="Product Lead" />
          </div>
        </form>
      </Modal>
    </div>
  );
}
