import { Check, Crown, Gem, Sparkles, Zap } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { showToast } from "../../utils/toast";

const plans = [
  {
    name: "Starter",
    price: "$0",
    cadence: "forever",
    text: "For exploring the template and small side projects.",
    features: ["3 dashboards", "Core components", "Community support", "Single workspace"],
    icon: Zap,
  },
  {
    name: "Growth",
    price: "$89",
    cadence: "per year",
    text: "For teams shipping a polished product.",
    features: ["All five dashboards", "Every admin page", "Theme customizer", "Email support", "12 months of updates"],
    icon: Crown,
    featured: true,
  },
  {
    name: "Scale",
    price: "$249",
    cadence: "per year",
    text: "For agencies and products with many workspaces.",
    features: ["Everything in Growth", "Unlimited workspaces", "White-label assets", "Priority support", "24 months of updates"],
    icon: Gem,
  },
];

export default function Pricing() {
  return (
    <div>
      <PageHeader
        eyebrow="Utility"
        title="Plans & licensing"
        subtitle="A presentation-only pricing table for the NEXORA demo. Licensing terms are placeholders."
        actions={<Badge tone="warning">Demo pricing</Badge>}
      />

      <div className="pricing-grid admin-pricing">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <Card className={`price-card ${plan.featured ? "featured" : ""}`} key={plan.name}>
              {plan.featured ? <span className="price-badge">Most popular</span> : null}
              <div className="price-icon"><Icon size={20} /></div>
              <h3>{plan.name}</h3>
              <p className="price-text">{plan.text}</p>
              <div className="price-amount">
                <strong>{plan.price}</strong>
                <span>{plan.cadence}</span>
              </div>
              <Button
                className="w-full"
                variant={plan.featured ? "primary" : "outline"}
                onClick={() => showToast.info(`${plan.name} plan`, { description: "Checkout is not connected in this demo." })}
              >
                Choose {plan.name}
              </Button>
              <ul className="price-features">
                {plan.features.map((feature) => (
                  <li key={feature}><Check size={14} /> {feature}</li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>

      <Card className="mt-24">
        <CardHeader title="What is included in every plan" subtitle="The template itself is a front-end starter." action={<Sparkles size={16} className="muted" />} />
        <div className="card-body">
          <div className="grid-3">
            {[
              ["Five dashboards", "Analytics, ecommerce, CRM, finance and project management."],
              ["64 pages", "Applications, management modules, UI library and utility pages."],
              ["Plain JSX + CSS", "No TypeScript, no Tailwind dependency, no locked-in theming layer."],
            ].map(([title, text]) => (
              <div className="feature-mini" key={title}>
                <span className="stat-icon aqua sm"><Check size={13} /></span>
                <div><strong className="text-sm">{title}</strong><p className="text-xs muted">{text}</p></div>
              </div>
            ))}
          </div>
          <div className="alert alert-warning mt-20">
            <Gem size={16} />
            <div>
              <strong>Legal placeholder</strong>
              Prices, update windows and redistribution rights are example content.
              Define real terms before selling or distributing this template.
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
