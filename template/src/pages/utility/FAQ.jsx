import { useMemo, useState } from "react";
import { MessageCircleQuestion, Search } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Accordion from "../../components/ui/Accordion";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { faqs } from "../../data/appData";
import { showToast } from "../../utils/toast";

export default function FAQ() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const visible = useMemo(
    () =>
      faqs.filter((item) => {
        const matchesQuery = `${item.q} ${item.a}`.toLowerCase().includes(query.toLowerCase());
        const matchesCategory =
          category === "All" ||
          (category === "Setup" && /install|technolog|typescript|backend/i.test(item.q)) ||
          (category === "Design" && /theme|responsive|custom/i.test(item.q)) ||
          (category === "Licensing" && /include|update|documentation|price/i.test(item.q));
        return matchesQuery && matchesCategory;
      }),
    [query, category],
  );

  return (
    <div>
      <PageHeader
        eyebrow="Utility"
        title="Frequently asked questions"
        subtitle="Short answers to the questions people ask before adopting NEXORA."
        actions={<Badge tone="primary">{faqs.length} questions</Badge>}
      />

      <div className="grid-2-1">
        <div className="stack">
          <Card>
            <div className="card-body">
              <div className="search-box large">
                <Search size={18} />
                <input className="input" placeholder="Search questions…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search questions" />
              </div>
              <div className="chips mt-16">
                {["All", "Setup", "Design", "Licensing"].map((item) => (
                  <button key={item} type="button" className={`chip ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Answers" subtitle={`${visible.length} matching questions`} />
            <div className="card-body">
              {visible.length ? (
                <Accordion items={visible.map((item) => ({ title: item.q, content: item.a }))} />
              ) : (
                <p className="text-sm muted">No questions match that search. Try a different term or category.</p>
              )}
            </div>
          </Card>
        </div>

        <div className="stack">
          <Card>
            <CardHeader title="Need more detail?" subtitle="Guides and component demos." />
            <div className="card-body">
              <div className="stack">
                {[
                  ["Getting started", "Installation and project structure"],
                  ["Theming", "Tokens, dark mode and accents"],
                  ["Components", "Forms, tables, charts and overlays"],
                ].map(([title, detail]) => (
                  <Button key={title} variant="outline" className="w-full faq-link" to="/help" icon={MessageCircleQuestion}>
                    <span><strong className="text-sm">{title}</strong><small className="muted">{detail}</small></span>
                  </Button>
                ))}
              </div>
            </div>
          </Card>

          <Card className="card-dark">
            <div className="card-body">
              <span className="badge badge-info">Tip</span>
              <h3 className="mt-12" style={{ fontSize: "1rem" }}>Search everything</h3>
              <p className="mt-8" style={{ color: "#aab5d0", fontSize: "0.8125rem" }}>
                Press ⌘ K in the admin area to jump to any page, including these
                questions and every UI demo.
              </p>
              <Button size="sm" className="mt-16" onClick={() => showToast.info("Command palette", { description: "Use ⌘ K or Ctrl K to open it." })}>
                Try the shortcut
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
