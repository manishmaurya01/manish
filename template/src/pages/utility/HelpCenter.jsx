import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChartNoAxesCombined,
  Cloud,
  Layers,
  LifeBuoy,
  Mail,
  MessageCircle,
  Palette,
  Rocket,
  Route,
  Search,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Accordion from "../../components/ui/Accordion";
import { helpCategories, faqs } from "../../data/appData";
import { showToast } from "../../utils/toast";

const iconMap = {
  rocket: Rocket,
  chart: ChartNoAxesCombined,
  layers: Layers,
  palette: Palette,
  route: Route,
  cloud: Cloud,
};

export default function HelpCenter() {
  const [query, setQuery] = useState("");
  const visible = helpCategories.filter((item) =>
    `${item.title} ${item.detail}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <PageHeader
        eyebrow="Utility"
        title="Help center"
        subtitle="Guides and answers for getting the most out of NEXORA."
        actions={<Button size="sm" variant="outline" icon={Mail} onClick={() => showToast.success("Support request opened", { description: "A demo ticket was created." })}>Contact support</Button>}
      />

      <div className="help-hero">
        <div>
          <span className="badge badge-info"><LifeBuoy size={12} /> Help center</span>
          <h2>How can we help?</h2>
          <p className="text-sm muted">Search the documentation or browse a topic below.</p>
        </div>
        <div className="search-box large">
          <Search size={18} />
          <input
            className="input"
            placeholder="Search guides, components and setup steps…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search help articles"
          />
        </div>
      </div>

      <div className="grid-4 mb-24 mt-24">
        <div className="mini-stat card card-pad">
          <span className="stat-icon"><BookOpen size={19} /></span>
          <div><strong>59</strong><span>Articles</span></div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon violet"><Layers size={19} /></span>
          <div><strong>13</strong><span>UI demos</span></div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon aqua"><Rocket size={19} /></span>
          <div><strong>5 min</strong><span>Setup time</span></div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon amber"><MessageCircle size={19} /></span>
          <div><strong>&lt; 24h</strong><span>Reply time</span></div>
        </div>
      </div>

      <div className="help-grid mb-24">
        {visible.map((category) => {
          const Icon = iconMap[category.icon] || BookOpen;
          return (
            <Card className="help-card" key={category.title} hover>
              <span className="stat-icon primary"><Icon size={18} /></span>
              <h3>{category.title}</h3>
              <p className="text-xs muted">{category.detail}</p>
              <div className="row-between mt-16">
                <Badge tone="neutral">{category.articles} articles</Badge>
                <ArrowRight size={15} className="muted" />
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid-2">
        <Card>
          <CardHeader title="Frequently asked" subtitle="The questions we hear most" action={<Button size="sm" variant="ghost" to="/faq">See all</Button>} />
          <div className="card-body">
            <Accordion items={faqs.slice(0, 4).map((item) => ({ title: item.q, content: item.a }))} />
          </div>
        </Card>

        <Card>
          <CardHeader title="Still stuck?" subtitle="We are here to help." />
          <div className="card-body">
            <div className="stack">
              {[
                ["Email support", "support@nexora.example", Mail],
                ["Community", "Join the builder community", MessageCircle],
                ["Documentation", "Read the setup and theming guides", BookOpen],
              ].map(([title, detail, Icon]) => (
                <button
                  type="button"
                  className="help-contact"
                  key={title}
                  onClick={() => showToast.info(title, { description: `${detail} (demo contact).` })}
                >
                  <span className="stat-icon primary sm"><Icon size={15} /></span>
                  <div className="list-main"><strong>{title}</strong><small>{detail}</small></div>
                  <ArrowRight size={15} className="muted" />
                </button>
              ))}
            </div>
            <div className="alert alert-info mt-20">
              <LifeBuoy size={16} />
              <div>
                <strong>Demo environment</strong>
                Contact details are placeholders — replace them before release.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
