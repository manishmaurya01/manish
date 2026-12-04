import { useMemo, useState } from "react";
import { AlertTriangle, Boxes, PackageCheck, RefreshCw, Warehouse } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { Card, CardHeader } from "../../components/ui/Card";
import { products } from "../../data/appData";
import { showToast } from "../../utils/toast";

function stockTone(stock) {
  if (stock === 0) return { tone: "danger", label: "Out of stock" };
  if (stock < 20) return { tone: "warning", label: "Low stock" };
  return { tone: "success", label: "In stock" };
}

export default function Inventory() {
  const [rows, setRows] = useState(products);
  const [restock, setRestock] = useState(null);
  const [quantity, setQuantity] = useState(50);

  const lowStock = useMemo(() => rows.filter((row) => row.stock < 20), [rows]);

  const columns = [
    {
      key: "name",
      label: "Item",
      render: (row) => (
        <div>
          <div className="strong">{row.name}</div>
          <div className="text-xs muted">{row.sku} · {row.category}</div>
        </div>
      ),
    },
    {
      key: "stock",
      label: "On hand",
      render: (row) => (
        <div className="stock-cell">
          <strong>{row.stock}</strong>
          <span className={`stock-bar ${row.stock === 0 ? "out" : row.stock < 20 ? "low" : ""}`}>
            <span style={{ width: `${Math.min(100, (row.stock / 210) * 100)}%` }} />
          </span>
        </div>
      ),
    },
    { key: "sold", label: "Sold", render: (row) => <span className="text-sm">{row.sold}</span> },
    {
      key: "status",
      label: "Availability",
      render: (row) => {
        const meta = stockTone(row.stock);
        return <Badge tone={meta.tone} dot>{meta.label}</Badge>;
      },
    },
    {
      key: "actions",
      label: "",
      sortable: false,
      render: (row) => (
        <button type="button" className="btn btn-outline btn-sm" onClick={() => { setRestock(row); setQuantity(50); }}>
          <RefreshCw size={14} /> Restock
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Ecommerce"
        title="Inventory"
        subtitle="Keep stock levels healthy and catch shortages before they cost sales."
        actions={
          <Button
            size="sm"
            icon={RefreshCw}
            onClick={() => showToast.success("Stock synced", { description: "Inventory counts refreshed from the demo warehouse." })}
          >
            Sync stock
          </Button>
        }
      />

      <div className="grid-4 mb-24">
        {[
          { label: "SKUs tracked", value: rows.length, icon: Boxes, tone: "primary" },
          { label: "Units on hand", value: rows.reduce((sum, row) => sum + row.stock, 0), icon: Warehouse, tone: "violet" },
          { label: "Low stock", value: lowStock.length, icon: AlertTriangle, tone: "amber" },
          { label: "Sold this month", value: rows.reduce((sum, row) => sum + row.sold, 0).toLocaleString(), icon: PackageCheck, tone: "aqua" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="mini-stat card card-pad" key={stat.label}>
              <span className={`stat-icon ${stat.tone}`}><Icon size={19} /></span>
              <div><strong>{stat.value}</strong><span>{stat.label}</span></div>
            </div>
          );
        })}
      </div>

      <div className="grid-2-1 mb-24">
        <Card>
          <CardHeader title="Inventory health" subtitle="Stock position across the catalogue" />
          <div className="card-body">
            <div className="inventory-bars">
              {[
                ["Healthy stock", rows.filter((row) => row.stock >= 20).length, "success"],
                ["Low stock", rows.filter((row) => row.stock > 0 && row.stock < 20).length, "warning"],
                ["Out of stock", rows.filter((row) => row.stock === 0).length, "danger"],
              ].map(([label, value, tone]) => (
                <div className="inventory-bar" key={label}>
                  <div className={`inventory-fill ${tone}`} style={{ height: `${Math.max(18, (value / rows.length) * 100)}%` }} />
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="alert alert-warning mt-20">
              <AlertTriangle size={16} />
              <div>
                <strong>{lowStock.length} items need attention</strong>
                Restock before the weekend to avoid missed orders.
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Restock queue" subtitle="Suggested purchase orders" action={<Badge tone="warning">{lowStock.length} items</Badge>} />
          <div className="card-body">
            <div className="stack">
              {lowStock.slice(0, 5).map((item) => (
                <div className="list-row" key={item.id}>
                  <span className={`product-thumb sm tone-${item.tone}`}><Boxes size={15} /></span>
                  <div className="list-main">
                    <strong>{item.name}</strong>
                    <small>{item.stock} on hand · threshold 20</small>
                  </div>
                  <button type="button" className="btn btn-soft btn-sm" onClick={() => { setRestock(item); setQuantity(50); }}>
                    Restock
                  </button>
                </div>
              ))}
              {lowStock.length === 0 ? <p className="text-xs muted">Everything is above the threshold.</p> : null}
            </div>
          </div>
        </Card>
      </div>

      <div className="card card-pad">
        <DataTable
          columns={columns}
          rows={rows}
          searchPlaceholder="Search inventory by product or SKU…"
          searchKeys={["name", "sku", "category"]}
          filters={[
            {
              key: "category",
              label: "All categories",
              options: ["Electronics", "Fashion", "Home", "Beauty", "Sports"].map((value) => ({ value, label: value })),
            },
          ]}
          pageSize={8}
          exportFileName="nexora-inventory"
        />
      </div>

      <Modal
        open={Boolean(restock)}
        onClose={() => setRestock(null)}
        title="Restock item"
        description={restock ? `${restock.name} · currently ${restock.stock} on hand` : ""}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setRestock(null)}>Cancel</button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setRows((current) =>
                  current.map((row) =>
                    row.id === restock.id
                      ? { ...row, stock: row.stock + Number(quantity), status: row.stock + Number(quantity) >= 20 ? "Active" : "Low stock" }
                      : row,
                  ),
                );
                showToast.success("Stock updated", { description: `${quantity} units added to ${restock.name} (demo).` });
                setRestock(null);
              }}
            >
              <RefreshCw size={15} /> Add stock
            </button>
          </>
        }
      >
        <div className="field">
          <label htmlFor="restock-quantity">Quantity to add</label>
          <input id="restock-quantity" type="number" min="1" className="input" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
        </div>
        <div className="alert alert-info mt-16">
          <Warehouse size={16} />
          <div>
            <strong>Demo inventory</strong>
            Changes are stored in local state and reset on reload.
          </div>
        </div>
      </Modal>
    </div>
  );
}
