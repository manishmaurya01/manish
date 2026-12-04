import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Pencil,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import Tabs from "../../components/ui/Tabs";
import Button from "../../components/ui/Button";
import ProgressBar from "../../components/ui/ProgressBar";
import { showToast } from "../../utils/toast";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "activity", label: "Activity" },
  { id: "security", label: "Security" },
];

export default function UserProfile() {
  const [tab, setTab] = useState("overview");

  return (
    <div>
      <PageHeader
        eyebrow="User management"
        title="User profile"
        subtitle="A complete view of a team member's access, activity and workload."
        actions={
          <>
            <Button to="/users" variant="outline" size="sm">All users</Button>
            <button type="button" className="btn btn-sm" onClick={() => showToast.info("Edit profile", { description: "Profile editing is demo-only." })}>
              <Pencil size={15} /> Edit profile
            </button>
          </>
        }
      />

      <Card className="profile-card mb-24">
        <div className="profile-cover">
          <div className="profile-cover-grid" />
        </div>
        <div className="profile-head">
          <span className="profile-avatar">
            <Avatar name="Sarah Chen" size="xl" status="online" />
          </span>
          <div className="profile-identity">
            <div className="row gap-10 flex-wrap">
              <h2>Sarah Chen</h2>
              <Badge tone="violet" dot>Admin</Badge>
              <Badge tone="success">Active</Badge>
            </div>
            <p>Product Designer · Design Systems team</p>
            <div className="profile-meta">
              <span><Mail size={13} /> sarah@nexora.io</span>
              <span><Phone size={13} /> +1 (555) 018-2420</span>
              <span><MapPin size={13} /> Lisbon, Portugal</span>
              <span><CalendarDays size={13} /> Joined Jan 2025</span>
            </div>
          </div>
          <div className="profile-actions">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => showToast.info("Message sent")}>
              <MessageSquare size={14} /> Message
            </button>
            <button type="button" className="btn btn-sm" onClick={() => showToast.success("Invitation sent")}>
              <Mail size={14} /> Send email
            </button>
          </div>
        </div>
      </Card>

      <Tabs tabs={tabs} active={tab} onChange={setTab} className="mb-24" />

      {tab === "overview" ? (
        <div className="grid-2-1">
          <div className="stack">
            <Card>
              <CardHeader title="About" subtitle="Profile summary" />
              <div className="card-body">
                <p className="text-sm muted" style={{ lineHeight: 1.7 }}>
                  Sarah leads the design systems practice at Nexora, maintaining
                  the component library, tokens and accessibility standards used
                  across every dashboard. She works closely with engineering on
                  the theme customizer and chart theming.
                </p>
                <div className="detail-grid mt-20">
                  <div><span>Department</span><strong>Design</strong></div>
                  <div><span>Reports to</span><strong>Manish Maurya</strong></div>
                  <div><span>Location</span><strong>Lisbon, PT</strong></div>
                  <div><span>Time zone</span><strong>WEST (UTC+1)</strong></div>
                  <div><span>Employee ID</span><strong>NX-0042</strong></div>
                  <div><span>Start date</span><strong>Jan 12, 2025</strong></div>
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Recent activity" subtitle="Last 30 days" action={<Badge tone="primary">18 events</Badge>} />
              <div className="card-body">
                <div className="activity-list">
                  {[
                    ["Published dark mode palette v2", "Design System · 2 hours ago", "success"],
                    ["Reviewed checkout flow specs", "Nexora Platform · Yesterday", "primary"],
                    ["Completed accessibility audit", "Design System · 3 days ago", "success"],
                    ["Commented on onboarding wireframes", "Mobile App v3 · 5 days ago", "primary"],
                  ].map(([title, detail, tone]) => (
                    <div className="activity-item" key={title}>
                      <div className={`activity-dot ${tone}`} />
                      <div className="activity-body">
                        <p><strong>{title}</strong></p>
                        <span>{detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="stack">
            <Card>
              <CardHeader title="Workload" subtitle="Current sprint allocation" />
              <div className="card-body">
                <div className="stack">
                  {[
                    ["Design System", 84, "primary"],
                    ["Nexora Platform", 62, "violet"],
                    ["Mobile App v3", 38, "aqua"],
                  ].map(([label, value, tone]) => (
                    <div key={label}>
                      <div className="row-between mb-8">
                        <span className="text-xs fw-700">{label}</span>
                        <span className="text-xs muted">{value}%</span>
                      </div>
                      <ProgressBar value={value} tone={tone} thin />
                    </div>
                  ))}
                </div>
                <div className="divider my-16" />
                <div className="row-between">
                  <span className="text-xs muted">Assigned tasks</span>
                  <strong className="text-sm">18 of 22</strong>
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Permissions" subtitle="Effective access" action={<ShieldCheck size={16} className="muted" />} />
              <div className="card-body">
                <div className="stack">
                  {["Manage workspace settings", "Invite and remove users", "Edit design tokens", "Export analytics", "Approve expenses"].map((permission, index) => (
                    <div className="row-between" key={permission}>
                      <span className="text-xs">{permission}</span>
                      <Badge tone={index === 4 ? "warning" : "success"}>{index === 4 ? "Request" : "Allowed"}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Teams" subtitle="Workspace membership" />
              <div className="card-body">
                <div className="stack">
                  <div className="list-row">
                    <span className="stat-icon sm"><Building2 size={15} /></span>
                    <div className="list-main"><strong>Design Systems</strong><small>Owner</small></div>
                  </div>
                  <div className="list-row">
                    <span className="stat-icon violet sm"><User size={15} /></span>
                    <div className="list-main"><strong>Product Guild</strong><small>Member</small></div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      ) : null}

      {tab === "activity" ? (
        <Card>
          <CardHeader title="Full activity log" subtitle="Every recorded action for this user" action={<Activity size={16} className="muted" />} />
          <div className="card-body">
            <div className="timeline">
              {[
                ["Published dark mode palette v2", "Design System · 2 hours ago", "success"],
                ["Reviewed checkout flow specs", "Nexora Platform · Yesterday", "primary"],
                ["Completed accessibility audit", "Design System · 3 days ago", "success"],
                ["Commented on onboarding wireframes", "Mobile App v3 · 5 days ago", "primary"],
                ["Updated component documentation", "Design System · 1 week ago", "success"],
                ["Joined workspace as Admin", "Nexora Studio · Jan 12, 2025", "warning"],
              ].map(([title, detail, tone]) => (
                <div className={`timeline-item ${tone}`} key={title}>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      ) : null}

      {tab === "security" ? (
        <div className="grid-2">
          <Card>
            <CardHeader title="Security settings" subtitle="Account protection for this user" />
            <div className="card-body">
              <div className="stack">
                {[
                  ["Two-factor authentication", "Enabled via authenticator app", true],
                  ["Passkey sign-in", "Registered on 2 devices", true],
                  ["Password rotation", "Last changed 42 days ago", false],
                  ["Session alerts", "Email on new device login", true],
                ].map(([label, detail, good]) => (
                  <div className="row-between" key={label}>
                    <div>
                      <div className="text-sm fw-700">{label}</div>
                      <div className="text-xs muted">{detail}</div>
                    </div>
                    {good ? <CheckCircle2 size={18} className="text-success" style={{ color: "var(--success)" }} /> : <Clock size={18} style={{ color: "var(--warning)" }} />}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Recent sessions" subtitle="Devices with active access" />
            <div className="card-body">
              <div className="stack">
                {[
                  ["MacBook Pro · Lisbon", "Chrome 126 · Current session", true],
                  ["iPhone 15 · Lisbon", "Safari · 2 hours ago", false],
                  ["Studio iMac · Lisbon", "Firefox · Yesterday", false],
                ].map(([device, detail, current]) => (
                  <div className="row-between" key={device}>
                    <div>
                      <div className="text-sm fw-700">{device}</div>
                      <div className="text-xs muted">{detail}</div>
                    </div>
                    {current ? <Badge tone="success">Current</Badge> : <button type="button" className="btn btn-outline btn-sm" onClick={() => showToast.info("Session revoked")}>Revoke</button>}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      ) : null}

      <p className="auth-hint mt-20">
        Looking for account settings? <Link to="/settings">Open workspace settings</Link>.
      </p>
    </div>
  );
}
