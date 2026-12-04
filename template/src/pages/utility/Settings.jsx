import { Bell, Database, LockKeyhole, Moon, Palette, RotateCcw, Shield, Sun } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { useTheme, ACCENTS } from "../../context/ThemeContext";
import { showToast } from "../../utils/toast";

function SettingRow({ title, description, children }) {
  return (
    <div className="setting-row">
      <div>
        <div className="strong text-sm">{title}</div>
        <div className="text-xs muted">{description}</div>
      </div>
      <div className="setting-control">{children}</div>
    </div>
  );
}

export default function Settings() {
  const { settings, updateSettings, resetTheme } = useTheme();

  return (
    <div>
      <PageHeader
        eyebrow="Utility"
        title="Settings"
        subtitle="Workspace defaults, notification preferences and appearance."
        actions={
          <Button size="sm" variant="outline" icon={RotateCcw} onClick={() => { resetTheme(); showToast.success("Settings reset", { description: "Theme preferences returned to defaults." }); }}>
            Reset defaults
          </Button>
        }
      />

      <div className="settings-layout">
        <div className="stack">
          <Card>
            <CardHeader title="General" subtitle="Basics for this workspace" action={<Badge tone="primary">Saved locally</Badge>} />
            <div className="card-body">
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="set-name">Workspace name</label>
                  <input id="set-name" className="input" defaultValue="Nexora Studio" />
                </div>
                <div className="field">
                  <label htmlFor="set-url">Workspace URL</label>
                  <div className="input-icon-wrap">
                    <span>nexora.io/</span>
                    <input id="set-url" className="input" defaultValue="studio" />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="set-tz">Timezone</label>
                  <select id="set-tz" className="select" defaultValue="Europe/Lisbon">
                    <option>Europe/Lisbon</option>
                    <option>America/New_York</option>
                    <option>Asia/Singapore</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="set-currency">Currency</label>
                  <select id="set-currency" className="select" defaultValue="USD">
                    <option>USD — US Dollar</option>
                    <option>EUR — Euro</option>
                    <option>GBP — Pound Sterling</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Appearance" subtitle="These controls are the same ones used by the theme customizer." />
            <div className="card-body">
              <div className="stack">
                <SettingRow title="Color mode" description="Choose a fixed mode or follow your system preference.">
                  <div className="settings-segmented">
                    {[
                      ["light", Sun, "Light"],
                      ["dark", Moon, "Dark"],
                      ["system", Palette, "System"],
                    ].map(([value, Icon, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={settings.mode === value ? "active" : ""}
                        onClick={() => updateSettings({ mode: value })}
                      >
                        <Icon size={13} /> {label}
                      </button>
                    ))}
                  </div>
                </SettingRow>
                <div className="divider" />
                <SettingRow title="Accent colour" description="Applied to buttons, links, charts and focus rings.">
                  <div className="accent-picker">
                    {ACCENTS.map((accent) => (
                      <button
                        type="button"
                        key={accent.name}
                        className={settings.primary === accent.value ? "active" : ""}
                        style={{ background: accent.value }}
                        aria-label={accent.name}
                        title={accent.name}
                        onClick={() => updateSettings({ primary: accent.value })}
                      />
                    ))}
                  </div>
                </SettingRow>
                <div className="divider" />
                <SettingRow title="Font size" description="Scale type without changing the layout system.">
                  <select className="select compact" value={settings.fontSize} onChange={(event) => updateSettings({ fontSize: event.target.value })}>
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </SettingRow>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Notifications" subtitle="Where NEXORA should reach you." action={<Bell size={16} className="muted" />} />
            <div className="card-body">
              <div className="stack">
                {[
                  ["Payment received", "Email and in-app", true],
                  ["New comment or mention", "In-app only", true],
                  ["Weekly analytics digest", "Email", false],
                  ["Security alerts", "Email and push", true],
                ].map(([title, detail, enabled]) => (
                  <SettingRow key={title} title={title} description={detail}>
                    <label className="switch">
                      <input type="checkbox" defaultChecked={enabled} onChange={() => showToast.success("Preference updated", { description: `${title} notification toggled (demo).` })} />
                      <span className="switch-track" />
                    </label>
                  </SettingRow>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div className="stack">
          <Card>
            <CardHeader title="Workspace plan" subtitle="Current subscription" />
            <div className="card-body">
              <div className="plan-card">
                <span className="stat-icon violet"><Shield size={19} /></span>
                <h3>Growth</h3>
                <p className="text-xs muted">Unlimited projects, 25 seats, advanced reports.</p>
                <Badge tone="success">Active until Dec 2027</Badge>
                <Button size="sm" variant="outline" className="mt-16 w-full" onClick={() => showToast.info("Plan management", { description: "Plan changes are demo-only." })}>
                  Manage plan
                </Button>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Security" subtitle="Account protection" />
            <div className="card-body">
              <div className="stack">
                {[
                  [LockKeyhole, "Two-factor authentication", "Enabled"],
                  [Database, "Data residency", "EU West"],
                  [Shield, "Session timeout", "8 hours"],
                ].map(([Icon, label, value]) => (
                  <div className="row-between" key={label}>
                    <div className="table-cell">
                      <span className="stat-icon primary sm"><Icon size={14} /></span>
                      <span className="text-sm">{label}</span>
                    </div>
                    <strong className="text-xs">{value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="card-dark">
            <div className="card-body">
              <span className="badge badge-info">Local settings</span>
              <h3 className="mt-12" style={{ fontSize: "1rem" }}>No server required</h3>
              <p className="mt-8" style={{ color: "#aab5d0", fontSize: "0.8125rem" }}>
                Appearance options are written to localStorage under nexora-theme
                and applied before the app renders.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
