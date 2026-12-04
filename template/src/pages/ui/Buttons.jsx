import { useState } from "react";
import {
  ArrowRight,
  Check,
  Download,
  Heart,
  Loader2,
  Mail,
  Plus,
  Settings,
  Trash2,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import { Card, CardHeader } from "../../components/ui/Card";
import { showToast } from "../../utils/toast";

const variants = [
  { variant: "primary", label: "Primary" },
  { variant: "outline", label: "Outline" },
  { variant: "soft", label: "Soft" },
  { variant: "ghost", label: "Ghost" },
  { variant: "danger", label: "Danger" },
  { variant: "success", label: "Success" },
  { variant: "white", label: "White" },
];

export default function Buttons() {
  const [loading, setLoading] = useState(false);

  function simulate() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast.success("Action completed", { description: "The simulated request finished." });
    }, 1200);
  }

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Buttons"
        subtitle="Every action style in one place, with sizes, icons and interaction states."
      />

      <div className="stack">
        <Card>
          <CardHeader title="Variants" subtitle="Seven semantic button styles built on one base class." />
          <div className="card-body">
            <div className="button-row">
              {variants.map((item) => (
                <button key={item.variant} type="button" className={`btn btn-${item.variant}`}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <div className="grid-2">
          <Card>
            <CardHeader title="Sizes" subtitle="Small, default and large." />
            <div className="card-body">
              <div className="button-row">
                <button type="button" className="btn btn-sm">Small</button>
                <button type="button" className="btn">Default</button>
                <button type="button" className="btn btn-lg">Large</button>
              </div>
              <div className="divider my-16" />
              <div className="button-row">
                <button type="button" className="btn btn-icon sm" aria-label="Add"><Plus size={15} /></button>
                <button type="button" className="btn btn-icon" aria-label="Settings"><Settings size={17} /></button>
                <button type="button" className="btn btn-outline btn-icon" aria-label="Favourite"><Heart size={17} /></button>
                <button type="button" className="btn btn-danger btn-icon" aria-label="Delete"><Trash2 size={17} /></button>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="With icons" subtitle="Leading icons communicate the action faster." />
            <div className="card-body">
              <div className="button-row">
                <Button icon={Plus}>New record</Button>
                <Button variant="outline" icon={Download}>Download</Button>
                <Button variant="soft" icon={Mail}>Invite</Button>
                <Button variant="ghost">Continue <ArrowRight size={15} /></Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid-2">
          <Card>
            <CardHeader title="States" subtitle="Hover, active, disabled and loading." />
            <div className="card-body">
              <div className="button-row">
                <button type="button" className="btn">Default</button>
                <button type="button" className="btn" disabled>Disabled</button>
                <button type="button" className="btn" onClick={simulate} disabled={loading}>
                  {loading ? <><Loader2 size={15} className="spin" /> Saving…</> : <><Check size={15} /> Save changes</>}
                </button>
              </div>
              <p className="text-xs muted mt-12">
                Loading buttons keep their width and block duplicate submissions
                while the async action runs.
              </p>
            </div>
          </Card>

          <Card>
            <CardHeader title="Widths & groups" subtitle="Full width actions and attached groups." />
            <div className="card-body">
              <button type="button" className="btn btn-block mb-16">Full width primary action</button>
              <button type="button" className="btn btn-outline btn-block">Full width secondary action</button>
              <div className="button-group mt-16">
                <button type="button" className="btn btn-outline btn-sm">Day</button>
                <button type="button" className="btn btn-outline btn-sm active">Week</button>
                <button type="button" className="btn btn-outline btn-sm">Month</button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
