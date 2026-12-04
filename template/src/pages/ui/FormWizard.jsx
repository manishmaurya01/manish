import { useState } from "react";
import { ArrowLeft, ArrowRight, Building2, Check, CreditCard, UserRound } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import FormField from "../../components/ui/FormField";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import { showToast } from "../../utils/toast";

const steps = [
  { id: 1, label: "Account", icon: UserRound },
  { id: 2, label: "Company", icon: Building2 },
  { id: 3, label: "Billing", icon: CreditCard },
  { id: 4, label: "Review", icon: Check },
];

export default function FormWizard() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: "Olivia Rhye",
    email: "olivia@nexora.io",
    company: "Nexora Studio",
    size: "11–50",
    plan: "Growth",
    card: "•••• •••• •••• 4821",
  });

  const update = (key) => (event) => setData((current) => ({ ...current, [key]: event.target.value }));

  function next(event) {
    event.preventDefault();
    if (step < 4) setStep((value) => value + 1);
    else showToast.success("Workspace created", { description: `${data.company} is ready (demo).` });
  }

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Form Wizard"
        subtitle="Break a long workflow into short, validating steps with a persistent summary."
        actions={<Badge tone="primary">Step {step} of 4</Badge>}
      />

      <div className="wizard-layout">
        <Card>
          <div className="card-body">
            <div className="wizard-nav">
              {steps.map(({ id, label, icon: Icon }, index) => (
                <div className={`wizard-step ${id === step ? "active" : ""} ${id < step ? "done" : ""}`} key={id}>
                  <span className="wizard-dot">{id < step ? <Check size={14} /> : <Icon size={15} />}</span>
                  <div>
                    <strong>{label}</strong>
                    <small>{id < step ? "Complete" : id === step ? "In progress" : "Upcoming"}</small>
                  </div>
                  {index < steps.length - 1 ? <span className="wizard-line" /> : null}
                </div>
              ))}
            </div>
          </div>
        </Card>

        <form onSubmit={next} noValidate>
          <Card>
            <CardHeader
              title={["Your account", "Company profile", "Billing details", "Review & finish"][step - 1]}
              subtitle={[
                "Tell us who is setting up the workspace.",
                "Help us tailor defaults to your team.",
                "Choose a plan and add a payment method.",
                "Check everything before you finish.",
              ][step - 1]}
            />
            <div className="card-body">
              {step === 1 ? (
                <div className="form-grid">
                  <FormField label="Full name" htmlFor="w-name">
                    <input id="w-name" className="input" value={data.name} onChange={update("name")} required />
                  </FormField>
                  <FormField label="Work email" htmlFor="w-email">
                    <input id="w-email" type="email" className="input" value={data.email} onChange={update("email")} required />
                  </FormField>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="form-grid">
                  <FormField label="Company name" htmlFor="w-company">
                    <input id="w-company" className="input" value={data.company} onChange={update("company")} required />
                  </FormField>
                  <FormField label="Team size" htmlFor="w-size">
                    <select id="w-size" className="select" value={data.size} onChange={update("size")}>
                      {["1–10", "11–50", "51–200", "200+"].map((size) => <option key={size}>{size}</option>)}
                    </select>
                  </FormField>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="form-grid">
                  <FormField label="Plan" htmlFor="w-plan">
                    <select id="w-plan" className="select" value={data.plan} onChange={update("plan")}>
                      {["Starter", "Growth", "Scale"].map((plan) => <option key={plan}>{plan}</option>)}
                    </select>
                  </FormField>
                  <FormField label="Card number" htmlFor="w-card" hint="Demo value — no payment is processed">
                    <input id="w-card" className="input mono" value={data.card} onChange={update("card")} />
                  </FormField>
                </div>
              ) : null}

              {step === 4 ? (
                <div className="review-list">
                  {[
                    ["Account", `${data.name} · ${data.email}`],
                    ["Company", `${data.company} · ${data.size} people`],
                    ["Billing", `${data.plan} plan · ${data.card}`],
                  ].map(([label, value]) => (
                    <div className="review-row" key={label}>
                      <div>
                        <span className="text-xs muted">{label}</span>
                        <strong className="text-sm">{value}</strong>
                      </div>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStep(label === "Account" ? 1 : label === "Company" ? 2 : 3)}>
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="wizard-actions">
                <Button type="button" variant="ghost" icon={ArrowLeft} onClick={() => setStep((value) => Math.max(1, value - 1))} disabled={step === 1}>
                  Back
                </Button>
                <div className="row gap-8">
                  <Button type="button" variant="outline" onClick={() => showToast.info("Draft saved", { description: "Wizard progress is held in component state." })}>
                    Save draft
                  </Button>
                  <Button type="submit" icon={step === 4 ? Check : ArrowRight}>
                    {step === 4 ? "Finish setup" : "Continue"}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </form>

        <Card>
          <CardHeader title="Summary" subtitle="Live values from the form." />
          <div className="card-body">
            <div className="stack">
              {[
                ["Owner", data.name],
                ["Email", data.email],
                ["Company", data.company],
                ["Team size", data.size],
                ["Plan", data.plan],
              ].map(([label, value]) => (
                <div className="row-between" key={label}>
                  <span className="text-xs muted">{label}</span>
                  <strong className="text-xs truncate">{value || "—"}</strong>
                </div>
              ))}
            </div>
            <div className="alert alert-info mt-20">
              <Check size={16} />
              <div>
                <strong>Progress is local</strong>
                Values persist while you stay on this page and reset on refresh.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
