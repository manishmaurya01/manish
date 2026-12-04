import { useState } from "react";
import {
  ArrowUpRight,
  Download,
  Package,
  Search,
  Star,
  Tags,
  Upload,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge, { statusTone } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { products } from "../../data/appData";
import { showToast } from "../../utils/toast";

const money = (value) => `$${value.toLocaleString()}`;

export default function Products() {
  const [rows] = useState(products);

  const columns = [
    {
      key: "name",
      label: "Product",
      render: (row) => (
        <div className="table-cell">
          <span className={`product-thumb tone-${row.tone}`}>
            <Package size={18} />
          </span>
          <div>
            <div className="strong">{row.name}</div>
            <div className="text-xs muted">{row.sku} · {row.category}</div>
          </div>
        </div>
      ),
    },
    {
      key: "price",
      label: "Price",
      render: (row) => <span className="strong">{money(row.price)}</span>,
    },
    {
      key: "stock",
      label: "Stock",
      render: (row) => (
        <div className="stock-cell">
          <strong className={row.stock === 0 ? "text-danger" : ""}>{row.stock}</strong>
          <span className={`stock-bar ${row.stock === 0 ? "out" : row.stock < 20 ? "low" : ""}`}>
            <span style={{ width: `${Math.min(100, (row.stock / 210) * 100)}%` }} />
          </span>
        </div>
      ),
    },
    { key: "sold", label: "Sold", render: (row) => <span className="text-sm">{row.sold}</span> },
    {
      key: "rating",
      label: "Rating",
      render: (row) => (
        <span className="rating">
          <Star size={12} fill="currentColor" /> {row.rating}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    {
      key: "actions",
      label: "",
      sortable: false,
      render: (row) => (
        <div className="table-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() =>
              showToast.info(row.name, {
                description: `${row.sku} · ${money(row.price)} · ${row.stock} in stock`,
              })
            }
          >
            View
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Ecommerce"
        title="Products"
        subtitle="Manage the catalogue, pricing and stock levels for every item you sell."
        actions={
          <>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => showToast.success("Catalogue imported", { description: "A demo CSV import was simulated." })}
            >
              <Upload size={15} /> Import
            </button>
            <Button to="/ecommerce/products/add" size="sm" icon={Package}>Add product</Button>
          </>
        }
      />

      <div className="grid-4 mb-24">
        {[
          { label: "Total products", value: rows.length, icon: Package, tone: "primary" },
          { label: "Active listings", value: rows.filter((row) => row.status === "Active").length, icon: Tags, tone: "aqua" },
          { label: "Low stock", value: rows.filter((row) => row.stock > 0 && row.stock < 20).length, icon: ArrowUpRight, tone: "amber" },
          { label: "Out of stock", value: rows.filter((row) => row.stock === 0).length, icon: Download, tone: "coral" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="mini-stat card card-pad" key={stat.label}>
              <span className={`stat-icon ${stat.tone}`}><Icon size={19} /></span>
              <div>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card card-pad">
        <DataTable
          columns={columns}
          rows={rows}
          searchPlaceholder="Search products by name, SKU or category…"
          searchKeys={["name", "sku", "category"]}
          filters={[
            {
              key: "category",
              label: "All categories",
              options: ["Electronics", "Fashion", "Home", "Beauty", "Sports"].map((value) => ({ value, label: value })),
            },
            {
              key: "status",
              label: "All statuses",
              options: ["Active", "Draft", "Low stock", "Out of stock"].map((value) => ({ value, label: value })),
            },
          ]}
          selectable
          bulkActions={(selectedRows, clear) => (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                showToast.success("Bulk update queued", {
                  description: `${selectedRows.length} products updated (demo).`,
                });
                clear();
              }}
            >
              Update {selectedRows.length}
            </button>
          )}
          pageSize={8}
          exportFileName="nexora-products"
        />
      </div>

      <div className="row-between mt-20 flex-wrap">
        <span className="text-xs muted">
          <Search size={12} className="inline-icon" /> Use search and filters to narrow the catalogue.
        </span>
        <Button to="/ecommerce/categories" variant="ghost" size="sm" icon={Tags}>
          Manage categories
        </Button>
      </div>
    </div>
  );
}
