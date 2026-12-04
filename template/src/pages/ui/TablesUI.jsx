import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge, { statusTone } from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
import Dropdown from "../../components/ui/Dropdown";
import Button from "../../components/ui/Button";
import { users } from "../../data/appData";
import { showToast } from "../../utils/toast";

export default function TablesUI() {
  const [selected, setSelected] = useState([]);

  const columns = [
    {
      key: "name",
      label: "Name",
      render: (row) => (
        <div className="table-cell">
          <Avatar name={row.name} tone={row.tone} size="sm" />
          <div>
            <div className="strong">{row.name}</div>
            <div className="text-xs muted">{row.email}</div>
          </div>
        </div>
      ),
      csvValue: (row) => row.name,
    },
    { key: "role", label: "Role", render: (row) => <Badge tone="violet">{row.role}</Badge> },
    { key: "team", label: "Team" },
    { key: "lastActive", label: "Last active", render: (row) => <span className="text-xs muted">{row.lastActive}</span> },
    { key: "status", label: "Status", render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge> },
    {
      key: "actions",
      label: "",
      sortable: false,
      render: (row) => (
        <Dropdown
          trigger={
            <button type="button" className="btn-icon sm" aria-label={`Actions for ${row.name}`}>
              <MoreHorizontal size={15} />
            </button>
          }
        >
          <button type="button" className="dropdown-item" onClick={() => showToast.info(row.name, { description: "Viewing is demo-only here." })}>View profile</button>
          <button type="button" className="dropdown-item" onClick={() => showToast.info("Editing", { description: `${row.name} is in demo edit mode.` })}><Pencil size={14} /> Edit</button>
          <div className="dropdown-divider" />
          <button type="button" className="dropdown-item danger" onClick={() => showToast.error("Access removed", { description: "Demo action — nothing changed." })}><Trash2 size={14} /> Remove</button>
        </Dropdown>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Tables"
        subtitle="A reusable data table with search, filters, sorting, selection, export and pagination."
      />

      <div className="stack">
        <Card>
          <CardHeader title="Data table" subtitle="The same component used across users, orders, products and finance." action={<Badge tone="primary">{users.length} rows</Badge>} />
          <div className="card-body">
            <DataTable
              columns={columns}
              rows={users}
              searchPlaceholder="Search people by name, email or team…"
              searchKeys={["name", "email", "team", "role"]}
              filters={[
                { key: "role", label: "All roles", options: ["Admin", "Manager", "Editor", "Viewer"].map((value) => ({ value, label: value })) },
                { key: "status", label: "All statuses", options: ["Active", "Invited", "Suspended"].map((value) => ({ value, label: value })) },
              ]}
              pageSize={6}
              selectable
              initialSort={{ key: "name", direction: "asc" }}
              bulkActions={(rows, clear) => (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setSelected(rows.map((row) => row.id));
                    showToast.success(`${rows.length} people selected`, { description: "Bulk actions are demo-only." });
                    clear();
                  }}
                >
                  Apply action to {rows.length}
                </button>
              )}
              exportFileName="nexora-ui-table"
            />
            {selected.length ? <p className="text-xs muted mt-12">Last selection: {selected.length} records</p> : null}
          </div>
        </Card>

        <div className="grid-2">
          <Card>
            <CardHeader title="Simple table" subtitle="Use raw table markup for short, static lists." />
            <div className="card-body">
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th>Metric</th><th>Current</th><th>Target</th></tr></thead>
                  <tbody>
                    {[
                      ["Activation", "74%", "80%"],
                      ["Retention", "91%", "90%"],
                      ["Expansion", "18%", "22%"],
                    ].map(([label, current, target]) => (
                      <tr key={label}><td className="strong">{label}</td><td>{current}</td><td className="muted">{target}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Table states" subtitle="Empty and loading patterns." />
            <div className="card-body">
              <div className="empty-state compact">
                <div className="empty-icon"><Trash2 size={22} /></div>
                <h3>No matching records</h3>
                <p>Clear the filters or add a new record to get started.</p>
                <Button size="sm" variant="outline" className="mt-8">Clear filters</Button>
              </div>
              <div className="divider my-16" />
              <div className="skeleton-row">
                <span className="skeleton line w-70" />
                <span className="skeleton line w-30" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
