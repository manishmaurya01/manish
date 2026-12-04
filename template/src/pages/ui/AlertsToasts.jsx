import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Info,
  ShieldAlert,
  Sparkles,
  XCircle,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import { Card, CardHeader } from "../../components/ui/Card";
import { showToast } from "../../utils/toast";

const positions = [
  ["top-right", "Top right"],
  ["top-left", "Top left"],
  ["bottom-right", "Bottom right"],
  ["bottom-left", "Bottom left"],
];

export default function AlertsToasts() {
  const [stackTest, setStackTest] = useState(false);

  function fireStack() {
    setStackTest(true);
    showToast.success("Workspace saved", { description: "Settings persisted locally." });
    setTimeout(() => showToast.info("Background sync", { description: "New activity was fetched." }), 250);
    setTimeout(() => showToast.warning("Low stock", { description: "Pulse Smart Watch has 8 units left." }), 500);
    setTimeout(() => {
      showToast.error("Payment failed", { description: "The card was declined by the issuer." });
      setStackTest(false);
    }, 750);
  }

  function runPromise() {
    showToast.promise(
      new Promise((resolve) => setTimeout(resolve, 2200)),
      {
        loading: "Publishing changes…",
        success: "Published to production",
        error: "Publish failed",
      },
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Alerts & Toasts"
        subtitle="Inline messaging for context, global toasts for feedback that follows the user."
      />

      <div className="stack">
        <Card>
          <CardHeader title="Inline alerts" subtitle="Four tones for persistent, contextual messages." />
          <div className="card-body">
            <div className="stack">
              <div className="alert alert-success">
                <CheckCircle2 size={17} />
                <div>
                  <strong>Payment received</strong>
                  Invoice INV-2051 was paid in full. A receipt has been emailed to the customer.
                </div>
              </div>
              <div className="alert alert-info">
                <Info size={17} />
                <div>
                  <strong>New analytics available</strong>
                  Weekly retention cohorts are ready to review in the finance dashboard.
                </div>
              </div>
              <div className="alert alert-warning">
                <AlertTriangle size={17} />
                <div>
                  <strong>Approaching usage limit</strong>
                  Your workspace has used 82% of its monthly API quota.
                </div>
              </div>
              <div className="alert alert-danger">
                <ShieldAlert size={17} />
                <div>
                  <strong>Action required</strong>
                  Two invoices are overdue and automatic reminders are paused.
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid-2">
          <Card>
            <CardHeader title="Toast types" subtitle="Fired from anywhere in the app." />
            <div className="card-body">
              <div className="button-row">
                <Button size="sm" icon={CheckCircle2} onClick={() => showToast.success("Saved", { description: "Your changes were stored." })}>Success</Button>
                <Button size="sm" variant="outline" icon={Info} onClick={() => showToast.info("FYI", { description: "Nothing to worry about." })}>Info</Button>
                <Button size="sm" variant="ghost" icon={Bell} onClick={() => showToast.warning("Almost there", { description: "Finish setup to unlock reports." })}>Warning</Button>
                <Button size="sm" variant="danger" icon={XCircle} onClick={() => showToast.error("Request failed", { description: "The server returned a 500 response." })}>Error</Button>
                <Button size="sm" variant="soft" icon={Sparkles} onClick={runPromise}>Promise</Button>
              </div>
              <div className="divider my-16" />
              <Button variant="outline" className="w-full" icon={Bell} onClick={fireStack} disabled={stackTest}>
                {stackTest ? "Showing stack…" : "Simulate stacked notifications"}
              </Button>
            </div>
          </Card>

          <Card>
            <CardHeader title="Toast position" subtitle="Persisted for the session." action={<Badge tone="primary">Global store</Badge>} />
            <div className="card-body">
              <div className="grid-2 gap-8">
                {positions.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className="position-option"
                    onClick={() => {
                      showToast.setPosition(value);
                      showToast.info(`Position: ${label}`, { description: "New toasts will appear here." });
                    }}
                  >
                    <span className={`position-map ${value}`} />
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-xs muted mt-16">
                Toasts are rendered by a single viewport at the app root, so any
                module can trigger feedback without prop drilling.
              </p>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader title="When to use what" subtitle="A practical guideline, not a rule." />
          <div className="card-body">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Pattern</th><th>Use for</th><th>Dismissal</th></tr>
                </thead>
                <tbody>
                  <tr><td className="strong">Inline alert</td><td>Problems the user must fix before continuing.</td><td>Manual, stays in context</td></tr>
                  <tr><td className="strong">Toast</td><td>Confirmation of an action that completed out of view.</td><td>Auto after 4 seconds</td></tr>
                  <tr><td className="strong">Loading toast</td><td>Long-running actions with a known outcome.</td><td>Updated to success or error</td></tr>
                  <tr><td className="strong">Banner</td><td>Workspace-wide state such as a trial ending.</td><td>Manual or session-based</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
