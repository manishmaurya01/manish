import { useState } from "react";
import { ToggleLeft } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Tabs from "../../components/ui/Tabs";
import Accordion from "../../components/ui/Accordion";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

const tabContent = {
  overview: ["Overview", "A summary of workspace activity, revenue and delivery health across the last 30 days."],
  activity: ["Activity", "Every action taken by members of this workspace, ordered by most recent."],
  billing: ["Billing", "Plan, usage and invoice history. Upgrade or change payment details at any time."],
  settings: ["Settings", "Workspace name, timezone, security policy and notification defaults."],
};

export default function TabsAccordions() {
  const [tab, setTab] = useState("overview");
  const [lineTab, setLineTab] = useState("design");

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Tabs & Accordions"
        subtitle="Progressive disclosure for related panels and long-form content."
      />

      <div className="stack">
        <Card>
          <CardHeader title="Pill tabs" subtitle="Switch between panels that share a single context." action={<Badge tone="primary">{tabContent[tab][0]}</Badge>} />
          <div className="card-body">
            <Tabs
              tabs={Object.entries(tabContent).map(([id, [label]]) => ({ id, label }))}
              active={tab}
              onChange={setTab}
            />
            <div className="tab-panel">
              <h3>{tabContent[tab][0]}</h3>
              <p className="text-sm muted">{tabContent[tab][1]}</p>
              <div className="grid-3 mt-16">
                {["Total records", "Active users", "Storage used"].map((label, index) => (
                  <div className="mini-stat card card-pad" key={label}>
                    <div>
                      <strong>{[1240, 38, "64%"][index]}</strong>
                      <span>{label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <div className="grid-2">
          <Card>
            <CardHeader title="Line tabs" subtitle="A quieter treatment for settings-style pages." />
            <div className="card-body">
              <Tabs
                variant="line"
                tabs={[
                  { id: "design", label: "Design" },
                  { id: "code", label: "Code" },
                  { id: "preview", label: "Preview" },
                ]}
                active={lineTab}
                onChange={setLineTab}
              />
              <div className="tab-panel">
                <p className="text-sm muted">
                  {lineTab === "design" && "Adjust spacing, colour and typography with the live theme customizer."}
                  {lineTab === "code" && "Every component is plain JSX with CSS variables — no build-time magic."}
                  {lineTab === "preview" && "Preview changes instantly across light, dark and system themes."}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Vertical tabs" subtitle="For longer option sets." />
            <div className="card-body">
              <div className="vertical-tabs">
                {["General", "Members", "Notifications", "Danger zone"].map((label, index) => (
                  <button key={label} type="button" className={`vertical-tab ${index === 0 ? "active" : ""}`}>
                    <ToggleLeft size={15} /> {label}
                  </button>
                ))}
              </div>
              <p className="text-xs muted mt-12">
                Vertical tabs keep the panel width stable when option names vary
                in length.
              </p>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader title="Accordion" subtitle="One panel open at a time keeps the page compact." action={<Button size="sm" variant="outline">Expand all</Button>} />
          <div className="card-body">
            <Accordion
              items={[
                {
                  title: "How is the demo data stored?",
                  content: "All datasets live in src/data as plain JavaScript arrays. Mutating actions update local component state only, so a page refresh restores the original data.",
                },
                {
                  title: "Can I connect a real API?",
                  content: "Yes. Replace the imports from src/data with data fetching hooks or a client such as TanStack Query. The UI components are presentation-only.",
                },
                {
                  title: "Does the theme customizer persist?",
                  content: "Theme settings are written to localStorage under the key nexora-theme and applied through data attributes and CSS variables on the html element.",
                },
                {
                  title: "Is there an accessible focus state?",
                  content: "Every interactive element uses the global focus-visible ring. Modals and drawers also lock scroll and close on Escape.",
                },
              ]}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
