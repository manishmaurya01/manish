import { useEffect, useState } from "react";
import {
  BellRing,
  CheckCircle2,
  Info,
  Loader2,
  X,
  Zap,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Badge from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import { Card, CardHeader } from "../../components/ui/Card";
import { showToast } from "../../utils/toast";

const statusBadges = [
  ["primary", "Processing"],
  ["success", "Approved"],
  ["warning", "Pending"],
  ["danger", "Rejected"],
  ["info", "Draft"],
  ["violet", "Premium"],
  ["neutral", "Archived"],
];

export default function BadgesAvatars() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    document.title = "Badges & Avatars · NEXORA";
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Badges & Avatars"
        subtitle="Status tokens, counters and identity treatments for dense interfaces."
      />

      <div className="stack">
        <Card>
          <CardHeader title="Status badges" subtitle="Soft backgrounds with colour-matched text and dots." />
          <div className="card-body">
            <div className="button-row">
              {statusBadges.map(([tone, label]) => (
                <Badge key={tone} tone={tone}>{label}</Badge>
              ))}
            </div>
            <div className="divider my-16" />
            <div className="button-row">
              {statusBadges.map(([tone, label]) => (
                <Badge key={tone} tone={tone} dot>{label}</Badge>
              ))}
            </div>
            <div className="divider my-16" />
            <div className="button-row">
              <Badge tone="solid">Solid</Badge>
              <Badge tone="solid" className="badge-violet">Solid violet</Badge>
              <span className="badge badge-dot badge-success">Live</span>
              <span className="count-badge">12</span>
              <span className="count-badge primary">99+</span>
            </div>
          </div>
        </Card>

        <div className="grid-2">
          <Card>
            <CardHeader title="Avatar sizes" subtitle="Four sizes from table cell to profile hero." />
            <div className="card-body">
              <div className="avatar-row">
                <Avatar name="Olivia Rhye" size="sm" />
                <Avatar name="Phoenix Baker" />
                <Avatar name="Lana Steiner" size="lg" tone={3} />
                <Avatar name="Demi Wilkinson" size="xl" tone={5} />
              </div>
              <div className="divider my-16" />
              <div className="avatar-row">
                <Avatar name="Olivia Rhye" status="online" />
                <Avatar name="Phoenix Baker" status="busy" tone={2} />
                <Avatar name="Lana Steiner" status="offline" tone={3} />
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Grouped avatars" subtitle="Show ownership without consuming horizontal space." />
            <div className="card-body">
              <div className="avatar-group">
                {["Sarah Chen", "Alex Morgan", "Jamie Park", "Taylor Reyes"].map((name) => (
                  <Avatar key={name} name={name} />
                ))}
                <span className="avatar">+8</span>
              </div>
              <p className="text-xs muted mt-16">
                Use avatar groups in tables, cards and headers when a record has
                many owners. Keep the overflow count visible.
              </p>
              <div className="divider my-16" />
              <div className="row-between">
                <div className="table-cell">
                  <Avatar name="Elena Rossi" tone={6} />
                  <div>
                    <div className="strong text-sm">Elena Rossi</div>
                    <div className="text-xs muted">Workspace admin</div>
                  </div>
                </div>
                <Badge tone="violet">Owner</Badge>
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader title="Notification badges" subtitle="Counters for sidebars, tabs and icon buttons." action={<Badge tone="primary">Interactive</Badge>} />
          <div className="card-body">
            <div className="button-row">
              <button type="button" className="btn btn-outline" onClick={() => setCount((value) => value + 1)}>
                <BellRing size={15} /> Inbox <span className="count-badge primary">{count}</span>
              </button>
              <button type="button" className="btn btn-soft" onClick={() => showToast.info("New alert", { description: "Badge counts are local UI state." })}>
                <Zap size={15} /> Alerts <span className="count-badge">4</span>
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setCount(0)}>
                <X size={15} /> Clear count
              </button>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Toast triggers" subtitle="The notification layer matches badge semantics." />
          <div className="card-body">
            <div className="button-row">
              <Button size="sm" icon={CheckCircle2} onClick={() => showToast.success("Saved successfully", { description: "All changes are up to date." })}>Success</Button>
              <Button size="sm" variant="outline" icon={Info} onClick={() => showToast.info("Heads up", { description: "This is an informational message." })}>Info</Button>
              <Button size="sm" variant="danger" icon={X} onClick={() => showToast.error("Something failed", { description: "Check the connection and try again." })}>Error</Button>
              <Button size="sm" variant="ghost" icon={Loader2} onClick={() => {
                const id = showToast.loading("Syncing records…");
                setTimeout(() => showToast.update(id, "success", "Sync complete", { description: "24 records updated." }), 1800);
              }}>Loading → success</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
