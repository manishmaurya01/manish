import { useMemo, useState } from "react";
import { FolderPlus, Package, Plus, Tags } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import Modal from "../../components/ui/Modal";
import { products } from "../../data/appData";
import { showToast } from "../../utils/toast";

const categoryMeta = {
  Electronics: { tone: "primary", icon: "EL" },
  Fashion: { tone: "violet", icon: "FA" },
  Home: { tone: "aqua", icon: "HO" },
  Beauty: { tone: "amber", icon: "BE" },
  Sports: { tone: "coral", icon: "SP" },
};

export default function Categories() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", description: "" });

  const categories = useMemo(() => {
    const grouped = products.reduce((accumulator, product) => {
      const entry = accumulator[product.category] || { count: 0, sold: 0, revenue: 0, stock: 0 };
      entry.count += 1;
      entry.sold += product.sold;
      entry.revenue += product.sold * product.price;
      entry.stock += product.stock;
      accumulator[product.category] = entry;
      return accumulator;
    }, {});
    const total = products.length;
    return Object.entries(grouped)
      .map(([name, data]) => ({
        name,
        ...data,
        share: Math.round((data.count / total) * 100),
        ...(categoryMeta[name] || { tone: "primary", icon: "CA" }),
      }))
      .sort((a, b) => b.revenue - a.revenue);
  }, []);

  const totalRevenue = categories.reduce((sum, category) => sum + category.revenue, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Ecommerce"
        title="Categories"
        subtitle="Organise the catalogue and understand which groups drive revenue."
        actions={
          <button type="button" className="btn btn-sm" onClick={() => setOpen(true)}>
            <FolderPlus size={15} /> New category
          </button>
        }
      />

      <div className="grid-4 mb-24">
        <div className="mini-stat card card-pad">
          <span className="stat-icon"><Tags size={19} /></span>
          <div><strong>{categories.length}</strong><span>Categories</span></div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon aqua"><Package size={19} /></span>
          <div><strong>{products.length}</strong><span>Total products</span></div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon violet"><Package size={19} /></span>
          <div><strong>{products.reduce((sum, product) => sum + product.sold, 0).toLocaleString()}</strong><span>Units sold</span></div>
        </div>
        <div className="mini-stat card card-pad">
          <span className="stat-icon amber"><Tags size={19} /></span>
          <div><strong>${Math.round(totalRevenue / 1000)}k</strong><span>Category revenue</span></div>
        </div>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Card className="category-card" key={category.name} hover>
            <div className="category-head">
              <span className={`category-mark ${category.tone}`}>{category.icon}</span>
              <Badge tone="neutral">{category.count} products</Badge>
            </div>
            <h3>{category.name}</h3>
            <p className="text-xs muted">
              {category.sold.toLocaleString()} units sold · {category.stock} in stock
            </p>
            <div className="row-between mt-16 mb-8">
              <span className="text-xs muted">Revenue share</span>
              <strong className="text-xs">${(category.revenue / 1000).toFixed(1)}k</strong>
            </div>
            <ProgressBar value={category.share} tone={category.tone} thin />
            <div className="category-foot">
              <span className="text-xs muted">{category.share}% of catalogue</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => showToast.info(category.name, { description: "Category detail editing is demo-only." })}
              >
                Manage
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-24">
        <CardHeader title="Category performance" subtitle="Revenue and units by category" action={<Badge tone="primary">This quarter</Badge>} />
        <div className="card-body">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Products</th>
                  <th>Units sold</th>
                  <th>Revenue</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.name}>
                    <td>
                      <div className="table-cell">
                        <span className={`category-mark sm ${category.tone}`}>{category.icon}</span>
                        <strong>{category.name}</strong>
                      </div>
                    </td>
                    <td>{category.count}</td>
                    <td>{category.sold.toLocaleString()}</td>
                    <td className="strong">${category.revenue.toLocaleString()}</td>
                    <td style={{ width: 160 }}><ProgressBar value={category.share} tone={category.tone} thin /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="New category"
        description="Add a grouping for related products. Stored locally for this demo."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button
              type="submit"
              form="category-form"
              className="btn"
            >
              <Plus size={15} /> Create category
            </button>
          </>
        }
      >
        <form
          id="category-form"
          className="stack"
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.name.trim()) {
              showToast.warning("Name required", { description: "Give the category a name first." });
              return;
            }
            showToast.success("Category created", { description: `${draft.name} is ready to use (demo).` });
            setDraft({ name: "", description: "" });
            setOpen(false);
          }}
        >
          <div className="field">
            <label htmlFor="category-name">Category name</label>
            <input id="category-name" className="input" placeholder="e.g. Audio" value={draft.name} onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))} />
          </div>
          <div className="field">
            <label htmlFor="category-description">Description</label>
            <textarea id="category-description" className="textarea" rows={3} placeholder="What belongs in this category?" value={draft.description} onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))} />
          </div>
        </form>
      </Modal>
    </div>
  );
}
