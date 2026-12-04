import { useState } from "react";
import { CheckCircle2, Clock, LifeBuoy, MessageSquare, Siren } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Avatar from "../../components/ui/Avatar";
import Badge, { statusTone } from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import { tickets } from "../../data/appData";
import { showToast } from "../../utils/toast";

const priorityTone = { Urgent: "danger", High: "warning", Medium: "info", Low: "success" };

export default function Tickets() {
  const [selected, setSelected] = useState(null);

  const columns = [
    {
      key: "id",
      label: "Ticket",
      render: (row) => (
        <div>
          <div className="strong">{row.id}</div>
          <div className="text-xs muted">{row.category}</div>
        </div>
      ),
    },
    {
      key: "subject",
      label: "Subject",
      render: (row) => <span className="strong">{row.subject}</span>,
    },
    {
      key: "requester",
      label: "Requester",
      render: (row) => (
        <div className="table-cell">
          <Avatar name={row.requester} size="sm" tone={row.tone} />
          {row.requester}
        </div>
      ),
    },
    {
      key: "priority",
      label: "Priority",
      render: (row) => <Badge tone={priorityTone[row.priority]} dot>{row.priority}</Badge>,
    },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)}>{row.status}</Badge>,
    },
    {
      key: "updated",
      label: "Updated",
      render: (row) => <span className="text-xs muted">{row.updated}</span>,
    },
    {
      key: "action",
      label: "",
      sortable: false,
      render: (row) => (
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelected(row)}>
          Open
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Support"
        title="Support tickets"
        subtitle="Triage requests by priority, ownership and age."
        actions={<Badge tone="warning" dot>{tickets.filter((ticket) => ticket.status === "Open").length} open</Badge>}
      />

      <div className="grid-4 mb-24">
        {[
          { label: "Open tickets", value: tickets.filter((ticket) => ticket.status === "Open").length, icon: LifeBuoy, tone: "primary" },
          { label: "In progress", value: tickets.filter((ticket) => ticket.status === "In progress").length, icon: Clock, tone: "violet" },
          { label: "Urgent", value: tickets.filter((ticket) => ticket.priority === "Urgent").length, icon: Siren, tone: "coral" },
          { label: "Resolved", value: tickets.filter((ticket) => ticket.status === "Resolved").length, icon: CheckCircle2, tone: "aqua" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="mini-stat card card-pad" key={stat.label}>
              <span className={`stat-icon ${stat.tone}`}><Icon size={19} /></span>
              <div>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card card-pad">
        <DataTable
          columns={columns}
          rows={tickets}
          searchPlaceholder="Search tickets by subject, requester or ID…"
          filters={[
            {
              key: "status",
              label: "All statuses",
              options: [
                { value: "Open", label: "Open" },
                { value: "In progress", label: "In progress" },
                { value: "Waiting", label: "Waiting" },
                { value: "Resolved", label: "Resolved" },
              ],
            },
            {
              key: "priority",
              label: "All priorities",
              options: [
                { value: "Urgent", label: "Urgent" },
                { value: "High", label: "High" },
                { value: "Medium", label: "Medium" },
                { value: "Low", label: "Low" },
              ],
            },
          ]}
          pageSize={6}
          exportFileName="nexora-tickets"
        />
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.subject}
        description={`${selected?.id || ""} · ${selected?.category || ""}`}
        size={560}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setSelected(null)}>Close</button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                showToast.success("Reply sent", { description: "The requester was notified (demo)." });
                setSelected(null);
              }}
            >
              <MessageSquare size={15} /> Reply
            </button>
          </>
        }
      >
        {selected ? (
          <div className="stack">
            <div className="row-between">
              <div className="table-cell">
                <Avatar name={selected.requester} tone={selected.tone} />
                <div>
                  <strong className="text-sm">{selected.requester}</strong>
                  <div className="text-xs muted">Updated {selected.updated}</div>
                </div>
              </div>
              <div className="row gap-6">
                <Badge tone={priorityTone[selected.priority]}>{selected.priority}</Badge>
                <Badge tone={statusTone(selected.status)}>{selected.status}</Badge>
              </div>
            </div>
            <p className="text-sm muted">
              Assigned to <strong style={{ color: "var(--text)" }}>{selected.assignee}</strong>. This is a
              fictional support request included so you can evaluate the ticket
              detail layout.
            </p>
            <div className="ticket-thread">
              <div className="ticket-message">
                <Avatar name={selected.requester} size="sm" tone={selected.tone} />
                <div>
                  <strong className="text-sm">{selected.requester}</strong>
                  <p>Hi team, we are seeing this consistently since the last release. Could someone take a look before our launch on Friday?</p>
                </div>
              </div>
              <div className="ticket-message reply">
                <Avatar name={selected.assignee} size="sm" />
                <div>
                  <strong className="text-sm">{selected.assignee}</strong>
                  <p>Thanks for flagging. I can reproduce it and will share an update within the hour.</p>
                </div>
              </div>
            </div>
            <textarea className="textarea" rows={3} placeholder="Write a reply…" />
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
