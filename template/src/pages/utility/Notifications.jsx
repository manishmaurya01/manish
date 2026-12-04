import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Info,
  Send,
  Settings2,
  Trash2,
  XCircle,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import Tabs from "../../components/ui/Tabs";
import { notifications as seed } from "../../data/appData";
import { showToast } from "../../utils/toast";

const icons = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  danger: XCircle,
};

export default function Notifications() {
  const [rows, setRows] = useState(seed);
  const [filter, setFilter] = useState("All");
  const [tab, setTab] = useState("all");

  const visible = useMemo(
    () =>
      rows.filter((row) => {
        const byTab = tab === "unread" ? !row.read : true;
        const byFilter = filter === "All" || row.type === filter.toLowerCase();
        return byTab && byFilter;
      }),
    [rows, tab, filter],
  );

  const unread = rows.filter((row) => !row.read).length;

  return (
    <div>
      <PageHeader
        eyebrow="Utility"
        title="Notification center"
        subtitle="Everything that happened across the workspace, in one ordered feed."
        actions={
          <>
            <Button size="sm" variant="outline" onClick={() => setRows((current) => current.map((row) => ({ ...row, read: true })))} icon={Check}>
              Mark all read
            </Button>
            <Button size="sm" variant="ghost" icon={Trash2} onClick={() => { setRows([]); showToast.success("Notification history cleared", { description: "Demo state only." }); }}>
              Clear
            </Button>
          </>
        }
      />

      <div className="grid-2-1">
        <div className="stack">
          <Card>
            <CardHeader
              title="Activity"
              subtitle={`${visible.length} notifications`}
              action={
                <Tabs
                  tabs={[{ id: "all", label: "All" }, { id: "unread", label: `Unread (${unread})` }]}
                  active={tab}
                  onChange={setTab}
                />
              }
            />
            <div className="card-body">
              <div className="filter-bar mb-16">
                <div className="chips">
                  {["All", "Success", "Info", "Warning", "Danger"].map((item) => (
                    <button key={item} type="button" className={`chip ${filter === item ? "active" : ""}`} onClick={() => setFilter(item)}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {visible.length ? (
                <div className="notification-list">
                  {visible.map((row) => {
                    const Icon = icons[row.type] || Info;
                    return (
                      <div className={`notification-row ${row.read ? "" : "unread"}`} key={row.id}>
                        <span className={`notification-icon ${row.type}`}><Icon size={16} /></span>
                        <div className="list-main">
                          <strong>{row.title}</strong>
                          <small>{row.detail}</small>
                        </div>
                        <div className="notification-meta">
                          <span className="text-xs muted nowrap">{row.time}</span>
                          {!row.read ? (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => setRows((current) => current.map((item) => item.id === row.id ? { ...item, read: true } : item))}
                            >
                              Mark read
                            </button>
                          ) : <Badge tone="neutral">Read</Badge>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon={Bell}
                  title="Nothing to show"
                  text="Try a different filter, or mark everything as read."
                  action={<Button size="sm" variant="outline" onClick={() => { setFilter("All"); setTab("all"); }}>Reset filters</Button>}
                />
              )}
            </div>
          </Card>
        </div>

        <div className="stack">
          <Card>
            <CardHeader title="Notification settings" subtitle="Quick shortcuts" action={<Settings2 size={16} className="muted" />} />
            <div className="card-body">
              <div className="stack">
                {[
                  ["In-app alerts", "Instant", true],
                  ["Email digest", "Daily at 09:00", true],
                  ["Weekly report", "Monday", false],
                ].map(([label, detail, enabled]) => (
                  <div className="setting-row compact" key={label}>
                    <div>
                      <div className="strong text-sm">{label}</div>
                      <div className="text-xs muted">{detail}</div>
                    </div>
                    <label className="switch"><input type="checkbox" defaultChecked={enabled} /><span className="switch-track" /></label>
                  </div>
                ))}
              </div>
              <Button size="sm" variant="outline" className="mt-16 w-full" to="/settings">Open all settings</Button>
            </div>
          </Card>

          <Card>
            <CardHeader title="Send a test" subtitle="Preview the toast system" />
            <div className="card-body">
              <div className="stack">
                <Button size="sm" icon={Send} onClick={() => showToast.success("Test notification", { description: "This is what a success toast looks like." })}>Send success toast</Button>
                <Button size="sm" variant="outline" icon={AlertTriangle} onClick={() => showToast.warning("Heads up", { description: "A warning toast uses amber styling." })}>Send warning toast</Button>
                <Button size="sm" variant="danger" icon={XCircle} onClick={() => showToast.error("Test error", { description: "Errors stay visible for longer." })}>Send error toast</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
