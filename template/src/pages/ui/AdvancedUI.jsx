import { useState } from "react";
import {
  Bell,
  CircleHelp,
  Command,
  Copy,
  ExternalLink,
  Keyboard,
  MoreHorizontal,
  Palette,
  Sparkles,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Avatar from "../../components/ui/Avatar";
import Dropdown from "../../components/ui/Dropdown";
import EmptyState from "../../components/ui/EmptyState";
import Tabs from "../../components/ui/Tabs";
import { showToast } from "../../utils/toast";

const swatches = [
  ["--primary", "Primary"],
  ["--violet", "Violet"],
  ["--aqua", "Aqua"],
  ["--amber", "Amber"],
  ["--coral", "Coral"],
  ["--success", "Success"],
  ["--warning", "Warning"],
  ["--danger", "Danger"],
];

export default function AdvancedUI() {
  const [tab, setTab] = useState("activity");

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Advanced UI"
        subtitle="The smaller interaction patterns that make a product feel finished."
      />

      <div className="stack">
        <div className="grid-2">
          <Card>
            <CardHeader title="Timeline" subtitle="Chronological events with semantic states." />
            <div className="card-body">
              <div className="timeline">
                <div className="timeline-item success">
                  <strong>Invoice paid</strong>
                  <span>Acme Corporation · $12,400 · 12 minutes ago</span>
                </div>
                <div className="timeline-item">
                  <strong>Comment added</strong>
                  <span>Alex Morgan mentioned you in checkout flow QA.</span>
                </div>
                <div className="timeline-item warning">
                  <strong>Stock threshold reached</strong>
                  <span>Pulse Smart Watch dropped to 8 units.</span>
                </div>
                <div className="timeline-item">
                  <strong>Workspace created</strong>
                  <span>Olivia Rhye · January 12, 2025</span>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Tooltip & dropdown" subtitle="Hover hints and contextual actions." />
            <div className="card-body">
              <div className="button-row">
                <span className="tooltip" data-tooltip="Copy the share link">
                  <Button size="sm" variant="outline" icon={Copy}>Hover me</Button>
                </span>
                <Dropdown
                  trigger={
                    <Button size="sm" variant="soft" icon={MoreHorizontal}>Open menu</Button>
                  }
                >
                  <button type="button" className="dropdown-item">Edit details</button>
                  <button type="button" className="dropdown-item">Duplicate</button>
                  <button type="button" className="dropdown-item">Archive</button>
                  <div className="dropdown-divider" />
                  <button type="button" className="dropdown-item danger">Delete permanently</button>
                </Dropdown>
                <span className="tooltip" data-tooltip="Open documentation">
                  <button type="button" className="btn-icon sm" aria-label="Documentation"><CircleHelp size={16} /></button>
                </span>
              </div>
              <div className="divider my-16" />
              <p className="text-xs muted">
                Tooltips use the <span className="mono">data-tooltip</span> attribute and
                a CSS-only pseudo element. Dropdowns close on outside click or Escape.
              </p>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader title="Colour tokens" subtitle="The palette behind every component." action={<Badge tone="primary" dot>Live</Badge>} />
          <div className="card-body">
            <div className="token-swatch-grid">
              {swatches.map(([variable, label]) => (
                <div className="token-swatch" key={variable}>
                  <span className="token-swatch-fill" style={{ background: `var(${variable})` }} />
                  <div>
                    <strong className="text-xs">{label}</strong>
                    <span className="text-xs muted mono">{variable}</span>
                  </div>
                </div>
              ))}
            </div>
            <Button size="sm" variant="outline" icon={Palette} className="mt-16" onClick={() => showToast.info("Customizer", { description: "Open the paintbrush in the topbar to change accents." })}>
              Open theme customizer
            </Button>
          </div>
        </Card>

        <div className="grid-2">
          <Card>
            <CardHeader title="Nested tabs" subtitle="Switching content inside a card." />
            <div className="card-body">
              <Tabs
                tabs={[
                  { id: "activity", label: "Activity" },
                  { id: "members", label: "Members" },
                  { id: "files", label: "Files" },
                ]}
                active={tab}
                onChange={setTab}
              />
              <div className="tab-panel">
                {tab === "activity" ? (
                  <div className="stack">
                    {["Deployment finished", "Analytics report ready", "New member invited"].map((title, index) => (
                      <div className="list-row" key={title}>
                        <span className={`stat-icon sm ${["aqua", "violet", "amber"][index]}`}><Sparkles size={14} /></span>
                        <div className="list-main"><strong>{title}</strong><small>Today · automated</small></div>
                      </div>
                    ))}
                  </div>
                ) : null}
                {tab === "members" ? (
                  <div className="avatar-row">
                    {["Sarah Chen", "Alex Morgan", "Jamie Park", "Drew Cano"].map((name) => <Avatar key={name} name={name} />)}
                  </div>
                ) : null}
                {tab === "files" ? (
                  <div className="stack">
                    {["roadmap.pdf", "budget.xlsx", "handoff.fig"].map((name) => (
                      <div className="list-row" key={name}>
                        <span className="stat-icon sm primary"><ExternalLink size={14} /></span>
                        <div className="list-main"><strong>{name}</strong><small>Shared with workspace</small></div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Empty states" subtitle="A clear next step beats an empty box." />
            <div className="card-body">
              <EmptyState
                icon={Bell}
                title="No notifications yet"
                text="Important events will appear here as your team works."
                action={<Button size="sm" variant="outline">Configure alerts</Button>}
              />
            </div>
          </Card>
        </div>

        <div className="grid-2">
          <Card>
            <CardHeader title="Keyboard shortcuts" subtitle="Power-user affordances." />
            <div className="card-body">
              <div className="stack">
                {[
                  ["Open command palette", "⌘ K"],
                  ["Toggle theme customizer", "⌘ J"],
                  ["Close overlays", "Esc"],
                  ["Focus search", "/"],
                ].map(([label, keys]) => (
                  <div className="row-between" key={label}>
                    <span className="text-sm">{label}</span>
                    <span className="kbd-group">{keys.split(" ").map((key) => <kbd key={key}>{key}</kbd>)}</span>
                  </div>
                ))}
              </div>
              <div className="shortcut-hint mt-16">
                <Keyboard size={16} />
                <span className="text-xs">Try <kbd>⌘ K</kbd> anywhere in the admin area.</span>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Code sample" subtitle="Theming uses plain CSS variables." />
            <div className="card-body">
              <pre className="code-block"><code>{`:root {
  --primary: #367efd;
  --surface: #ffffff;
}

[data-theme="dark"] {
  --surface: #101636;
}`}</code></pre>
              <Button size="sm" variant="ghost" icon={Copy} className="mt-12" onClick={() => showToast.success("Copied", { description: "Snippet copied to the demo clipboard." })}>
                Copy snippet
              </Button>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader title="Feature callout" subtitle="A high-emphasis block for important information." action={<Command size={16} />} />
          <div className="card-body">
            <div className="feature-callout">
              <span className="callout-icon"><Sparkles size={22} /></span>
              <div>
                <h3>Ship with confidence</h3>
                <p className="text-sm muted">
                  Every screen uses the same tokens, components and interaction
                  rules. Change the accent once and the entire admin area follows.
                </p>
              </div>
              <Button variant="outline" size="sm">Read the guide</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
