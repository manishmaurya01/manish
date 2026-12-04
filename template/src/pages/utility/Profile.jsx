import { useState } from "react";
import { Camera, Check, Mail, MapPin, ShieldCheck, UserRound } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Tabs from "../../components/ui/Tabs";
import FormField from "../../components/ui/FormField";
import ProgressBar from "../../components/ui/ProgressBar";
import { showToast } from "../../utils/toast";

export default function Profile() {
  const [tab, setTab] = useState("overview");

  return (
    <div>
      <PageHeader
        eyebrow="Utility"
        title="My profile"
        subtitle="Your identity, contact details and workspace activity in one place."
        actions={<Button size="sm" variant="outline" icon={Camera} onClick={() => showToast.info("Avatar upload", { description: "Avatar uploads are mocked in this demo." })}>Change photo</Button>}
      />

      <div className="profile-layout">
        <div className="stack">
          <Card className="profile-hero">
            <div className="card-body">
              <div className="profile-hero-head">
                <Avatar name="Olivia Rhye" size="xl" tone={1} status="online" />
                <div>
                  <h2>Olivia Rhye</h2>
                  <p className="text-sm muted">Product Lead · Nexora Studio</p>
                  <div className="row gap-8 mt-8">
                    <Badge tone="violet">Admin</Badge>
                    <Badge tone="success" dot>Available</Badge>
                  </div>
                </div>
              </div>
              <div className="profile-meta">
                <span><Mail size={14} /> olivia@nexora.io</span>
                <span><MapPin size={14} /> Lisbon, Portugal</span>
                <span><UserRound size={14} /> Joined Jan 12, 2025</span>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Details" action={<Tabs tabs={[{ id: "overview", label: "Overview" }, { id: "security", label: "Security" }]} active={tab} onChange={setTab} />} />
            <div className="card-body">
              {tab === "overview" ? (
                <div className="form-grid">
                  <FormField label="First name" htmlFor="pr-first"><input id="pr-first" className="input" defaultValue="Olivia" /></FormField>
                  <FormField label="Last name" htmlFor="pr-last"><input id="pr-last" className="input" defaultValue="Rhye" /></FormField>
                  <FormField label="Email" htmlFor="pr-email"><input id="pr-email" className="input" defaultValue="olivia@nexora.io" /></FormField>
                  <FormField label="Job title" htmlFor="pr-title"><input id="pr-title" className="input" defaultValue="Product Lead" /></FormField>
                  <div className="full">
                    <FormField label="Bio" htmlFor="pr-bio" hint="Shown on your profile card">
                      <textarea id="pr-bio" className="textarea" rows={3} defaultValue="Product lead focused on design systems, analytics and the small details that make software feel effortless." />
                    </FormField>
                  </div>
                </div>
              ) : (
                <div className="stack">
                  <div className="row-between">
                    <div>
                      <div className="strong">Two-factor authentication</div>
                      <div className="text-xs muted">Add an extra layer of security to your account.</div>
                    </div>
                    <Badge tone="success">Enabled</Badge>
                  </div>
                  <div className="divider" />
                  <div className="row-between">
                    <div>
                      <div className="strong">Active sessions</div>
                      <div className="text-xs muted">3 devices currently signed in.</div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => showToast.success("Sessions reviewed", { description: "All active devices look familiar (demo)." })}>Review</Button>
                  </div>
                  <div className="alert alert-info">
                    <ShieldCheck size={16} />
                    <div><strong>Password updated 42 days ago</strong> Use a unique password with at least 12 characters.</div>
                  </div>
                </div>
              )}
              <div className="row gap-10 mt-20">
                <Button icon={Check} onClick={() => showToast.success("Profile saved", { description: "Your changes were stored (demo)." })}>Save changes</Button>
                <Button variant="ghost">Cancel</Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="stack">
          <Card>
            <CardHeader title="Profile completeness" subtitle="Help teammates know who you are." />
            <div className="card-body">
              <div className="big-number">86%</div>
              <ProgressBar value={86} tone="primary" className="mt-12" />
              <div className="stack mt-20">
                {[["Avatar", true], ["Contact details", true], ["Bio", true], ["Social links", false]].map(([label, done]) => (
                  <div className="row-between" key={label}>
                    <span className="text-sm">{label}</span>
                    <Badge tone={done ? "success" : "neutral"}>{done ? "Done" : "Missing"}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Recent activity" subtitle="Your last actions" />
            <div className="card-body">
              <div className="timeline">
                <div className="timeline-item success"><strong>Approved an invoice</strong><span>INV-2051 · 12 minutes ago</span></div>
                <div className="timeline-item"><strong>Updated design tokens</strong><span>Yesterday at 16:42</span></div>
                <div className="timeline-item warning"><strong>Commented on a task</strong><span>Checkout flow QA · 2 days ago</span></div>
              </div>
            </div>
          </Card>

          <Card className="card-dark">
            <div className="card-body">
              <span className="badge badge-info">Tip</span>
              <h3 className="mt-12" style={{ fontSize: "1rem" }}>One identity everywhere</h3>
              <p className="mt-8" style={{ color: "#aab5d0", fontSize: "0.8125rem" }}>
                Your avatar and initials are reused across tables, comments and
                activity feeds. Update them once and every surface stays consistent.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
