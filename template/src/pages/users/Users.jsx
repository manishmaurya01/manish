import { useState } from "react";
import { Download, Mail, Plus, ShieldCheck, UserPlus, Users as UsersIcon } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Avatar from "../../components/ui/Avatar";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { users } from "../../data/appData";
import { showToast } from "../../utils/toast";

const roleTone = { Admin: "violet", Manager: "primary", Editor: "info", Viewer: "neutral" };

export default function Users() {
  const [rows, setRows] = useState(users);

  const columns = [
    {
      key: "name",
      label: "User",
      render: (row) => (
        <div className="table-cell">
          <Avatar name={row.name} tone={row.tone} status={row.status === "Active" ? "online" : undefined} />
          <div>
            <div className="strong">{row.name}</div>
            <div className="text-xs muted">{row.email}</div>
          </div>
        </div>
      ),
    },
    { key: "role", label: "Role", render: (row) => <Badge tone={roleTone[row.role]}>{row.role}</Badge> },
    { key: "team", label: "Team" },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    { key: "lastActive", label: "Last active", render: (row) => <span className="text-xs muted">{row.lastActive}</span> },
    { key: "joined", label: "Joined", render: (row) => <span className="text-xs">{row.joined}</span> },
    {
      key: "actions",
      label: "",
      sortable: false,
      render: (row) => (
        <div className="table-actions">
          <button type="button" className="btn-icon sm" aria-label={`Email ${row.name}`} onClick={() => showToast.info("Email", { description: `Composing a message to ${row.name} (demo).` })}>
            <Mail size={14} />
          </button>
          <button type="button" className="btn-icon sm" aria-label={`Manage ${row.name}`} onClick={() => showToast.info("User settings", { description: `${row.name} · ${row.role}` })}>
            <ShieldCheck size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="User management"
        title="Team members"
        subtitle="Invite people, assign roles and keep the workspace secure."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => showToast.success("Invite link copied")}>
              <Download size={15} /> Invite link
            </button>
            <Button to="/users/add" size="sm" icon={UserPlus}>Add user</Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        {[
          { label: "Total members", value: rows.length, tone: "primary" },
          { label: "Active now", value: rows.filter((row) => row.status === "Active").length, tone: "aqua" },
          { label: "Admins", value: rows.filter((row) => row.role === "Admin").length, tone: "violet" },
          { label: "Pending invites", value: rows.filter((row) => row.status === "Invited").length, tone: "amber" },
        ].map((stat) => (
          <div className="mini-stat card card-pad" key={stat.label}>
            <span className={`stat-icon ${stat.tone}`}><UsersIcon size={19} /></span>
            <div>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card card-pad">
        <DataTable
          columns={columns}
          rows={rows}
          searchPlaceholder="Search users by name, email or team…"
          filters={[
            {
              key: "role",
              label: "All roles",
              options: [
                { value: "Admin", label: "Admin" },
                { value: "Manager", label: "Manager" },
                { value: "Editor", label: "Editor" },
                { value: "Viewer", label: "Viewer" },
              ],
            },
            {
              key: "status",
              label: "All statuses",
              options: [
                { value: "Active", label: "Active" },
                { value: "Invited", label: "Invited" },
                { value: "Suspended", label: "Suspended" },
              ],
            },
          ]}
          selectable
          bulkActions={(selectedRows, clear) => (
            <>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  showToast.success("Invitation sent", { description: `${selectedRows.length} team members invited (demo).` });
                  clear();
                }}
              >
                <Mail size={14} /> Invite
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setRows((current) => current.filter((row) => !selectedRows.some((selected) => selected.id === row.id)));
                  showToast.success("Users removed", { description: `${selectedRows.length} users removed from the demo list.` });
                  clear();
                }}
              >
                Remove
              </button>
            </>
          )}
          pageSize={8}
          exportFileName="nexora-users"
        />
      </div>

      <div className="row-between mt-20 flex-wrap">
        <span className="text-xs muted">Demo data only. Changes reset on reload.</span>
        <Button to="/users/roles" variant="ghost" size="sm" icon={Plus}>Manage roles & permissions</Button>
      </div>
    </div>
  );
}
