import { useEffect, useState } from "react";
import { Check, Copy, Loader2, RefreshCw } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import ProgressBar from "../../components/ui/ProgressBar";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { showToast } from "../../utils/toast";

const tones = ["primary", "violet", "aqua", "amber", "danger", "success"];

export default function ProgressLoading() {
  const [progress, setProgress] = useState(36);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      setProgress((value) => {
        if (value >= 100) {
          clearInterval(timer);
          setRunning(false);
          showToast.success("Upload complete");
          return 100;
        }
        return Math.min(100, value + 4);
      });
    }, 120);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Progress & Loading"
        subtitle="Communicate duration, completion and background work without blocking the interface."
      />

      <div className="stack">
        <Card>
          <CardHeader title="Progress bars" subtitle="Determinate bars in every semantic tone." action={<Button size="sm" variant="outline" icon={RefreshCw} onClick={() => { setProgress(0); setRunning(true); }}>Run demo</Button>} />
          <div className="card-body">
            <div className="stack">
              {tones.map((tone) => (
                <ProgressBar key={tone} value={progress} tone={tone} label={`Tone: ${tone}`} />
              ))}
            </div>
            <div className="divider my-16" />
            <div className="row gap-16">
              <div className="u-flex-1">
                <div className="text-xs muted mb-8">Thin</div>
                <ProgressBar value={progress} tone="primary" thin />
              </div>
              <div className="u-flex-1">
                <div className="text-xs muted mb-8">Thick</div>
                <div className="progress thick"><span style={{ width: `${progress}%` }} /></div>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid-2">
          <Card>
            <CardHeader title="Indeterminate loading" subtitle="When the duration is unknown." />
            <div className="card-body">
              <div className="progress indeterminate"><span /></div>
              <div className="divider my-16" />
              <div className="loading-row">
                <span className="spinner" />
                <span className="text-sm muted">Loading workspace activity…</span>
              </div>
              <div className="loading-row mt-12">
                <span className="spinner light" style={{ background: "var(--primary)" }} />
                <span className="text-sm muted">Syncing with the server…</span>
              </div>
              <div className="loading-row mt-12">
                <Loader2 size={18} className="spin" style={{ color: "var(--primary)" }} />
                <span className="text-sm muted">Preparing your export…</span>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Skeleton placeholders" subtitle="Preserve layout while content loads." />
            <div className="card-body">
              <div className="skeleton-row">
                <span className="skeleton avatar-skeleton" />
                <div className="u-flex-1">
                  <span className="skeleton line w-60" />
                  <span className="skeleton line w-40" />
                </div>
              </div>
              <div className="skeleton line w-100 mt-16" />
              <div className="skeleton line w-90 mt-8" />
              <div className="skeleton line w-70 mt-8" />
              <div className="skeleton block mt-16" />
            </div>
          </Card>
        </div>

        <div className="grid-2">
          <Card>
            <CardHeader title="Circular progress" subtitle="Compact indicators for cards and widgets." />
            <div className="card-body">
              <div className="ring-row">
                {[25, 58, 82, 100].map((value, index) => (
                  <div className="ring" key={value} style={{ "--value": value, "--ring": tones[index] === "primary" ? "var(--primary)" : `var(--${tones[index] === "danger" ? "danger" : tones[index]})` }}>
                    <span>{value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Steps" subtitle="Multi-stage processes with explicit state." />
            <div className="card-body">
              <div className="steps">
                {[
                  ["Account", "done"],
                  ["Workspace", "done"],
                  ["Billing", "active"],
                  ["Invite team", "todo"],
                ].map(([label, state], index) => (
                  <div className={`step ${state}`} key={label}>
                    <span className="step-dot">{state === "done" ? <Check size={13} /> : index + 1}</span>
                    <span className="step-label">{label}</span>
                  </div>
                ))}
              </div>
              <div className="alert alert-info mt-20">
                <Copy size={16} />
                <div>
                  <strong>Step three is active</strong>
                  Billing details are required before the workspace can be published.
                </div>
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader title="Upload widget" subtitle="Combined progress, status and recovery state." action={<Badge tone={progress === 100 ? "success" : "primary"}>{progress === 100 ? "Complete" : "In progress"}</Badge>} />
          <div className="card-body">
            <div className="upload-row">
              <div className="upload-file">
                <span className="file-ext">CSV</span>
                <div>
                  <div className="strong text-sm">nexora-report-dec-2026.csv</div>
                  <div className="text-xs muted">2.4 MB · {progress}% uploaded</div>
                </div>
              </div>
              <div className="upload-actions">
                <Button size="sm" variant="outline" onClick={() => { setProgress(0); setRunning(true); }} icon={RefreshCw}>Restart</Button>
              </div>
            </div>
            <div className="mt-16">
              <ProgressBar value={progress} tone={progress === 100 ? "success" : "primary"} thin />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
