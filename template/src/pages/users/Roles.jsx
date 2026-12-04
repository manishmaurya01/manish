import { useState } from "react";
import { Check, Lock, ShieldCheck, Users } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { permissionGroups, roles } from "../../data/appData";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

const roleTone = { primary: "primary", violet: "violet", aqua: "success", amber: "warning" };

export default function Roles() {
  const [selected, setSelected] = useState("Admin");
  const [matrix, setMatrix] = useState(() => {
    const initial = {};
    permissionGroups.forEach((group) => {
      group.items.forEach((item, index) => {
        initial[`${group.module}-${item}`] = index !== 2 || group.module !== "Users";
      });
    });
    return initial;
  });

  function toggle(key) {
    setMatrix((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <div>
      <PageHeader
        eyebrow="User management"
        title="Roles & permissions"
        subtitle="Define what each role can view, create and approve."
        actions={<Button size="sm" icon={ShieldCheck} onClick={() => showToast.success("Role created", { description: "A draft custom role was added (demo)." })}>New role</Button>}
      />

      <div className="grid-4 mb-24">
        {roles.map((role) => (
          <button
            type="button"
            key={role.name}
            className={cx("role-card card card-pad", selected === role.name && "selected")}
            onClick={() => setSelected(role.name)}
          >
            <div className="row-between">
              <span className={`stat-icon ${role.tone}`}><ShieldCheck size={18} /></span>
              {selected === role.name ? <Badge tone="primary">Editing</Badge> : <Badge>{role.users} users</Badge>}
            </div>
            <h3>{role.name}</h3>
            <p>{role.description}</p>
            <span className="role-users"><Users size={13} /> {role.users} members</span>
          </button>
        ))}
      </div>

      <div className="grid-2-1">
        <Card>
          <CardHeader
            title={`${selected} permissions`}
            subtitle="Toggle access for each module"
            action={<Badge tone={roleTone[roles.find((role) => role.name === selected)?.tone] || "primary"}>{selected}</Badge>}
          />
          <div className="card-body">
            <div className="permission-matrix">
              {permissionGroups.map((group) => (
                <div className="permission-group" key={group.module}>
                  <div className="permission-group-head">
                    <strong>{group.module}</strong>
                    <span className="text-xs muted">{group.items.length} permissions</span>
                  </div>
                  {group.items.map((item) => {
                    const key = `${group.module}-${item}`;
                    return (
                      <label className="permission-row" key={key}>
                        <span>{item}</span>
                        <span className={cx("permission-check", matrix[key] && "on")}>
                          {matrix[key] ? <Check size={13} /> : null}
                        </span>
                        <input type="checkbox" checked={Boolean(matrix[key])} onChange={() => toggle(key)} className="sr-only" />
                      </label>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="row-between mt-20">
              <span className="text-xs muted">{Object.values(matrix).filter(Boolean).length} permissions enabled</span>
              <Button
                size="sm"
                onClick={() => showToast.success("Permissions saved", { description: `${selected} role updated (demo).` })}
              >
                Save permissions
              </Button>
            </div>
          </div>
        </Card>

        <div className="stack">
          <Card>
            <CardHeader title="Role summary" subtitle="What this role can do" />
            <div className="card-body">
              <div className="stack">
                <div className="row-between">
                  <span className="text-xs muted">Members</span>
                  <strong className="text-sm">{roles.find((role) => role.name === selected)?.users}</strong>
                </div>
                <div className="row-between">
                  <span className="text-xs muted">Enabled permissions</span>
                  <strong className="text-sm">{Object.values(matrix).filter(Boolean).length}</strong>
                </div>
                <div className="row-between">
                  <span className="text-xs muted">Financial access</span>
                  <strong className="text-sm">{selected === "Admin" || selected === "Manager" ? "Yes" : "No"}</strong>
                </div>
                <div className="row-between">
                  <span className="text-xs muted">Can manage users</span>
                  <strong className="text-sm">{selected === "Admin" ? "Yes" : "No"}</strong>
                </div>
              </div>
              <div className="alert alert-warning mt-16">
                <Lock size={16} />
                <div>
                  <strong>Admin is protected</strong>
                  The Admin role always retains every permission.
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Role members" subtitle="People with this role" />
            <div className="card-body">
              <div className="stack">
                {["Sarah Chen", "Elena Rossi", "Manish Maurya"].slice(0, selected === "Admin" ? 3 : 1 + (selected.length % 3)).map((name) => (
                  <div className="row" key={name}>
                    <span className="avatar avatar-sm">{name.split(" ").map((part) => part[0]).join("")}</span>
                    <div className="list-main"><strong>{name}</strong><small>{selected} · Active</small></div>
                  </div>
                ))}
              </div>
              <button type="button" className="btn btn-outline btn-sm w-full mt-16" onClick={() => showToast.info("Invite member", { description: "Add users from the Users page." })}>
                Add member to {selected}
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
