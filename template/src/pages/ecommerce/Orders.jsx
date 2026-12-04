import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Download,
  Eye,
  PackageCheck,
  RotateCcw,
  ShoppingCart,
  Truck,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Drawer from "../../components/ui/Drawer";
import Avatar from "../../components/ui/Avatar";
import Badge, { statusTone } from "../../components/ui/Badge";
import { Card, CardHeader } from "../../components/ui/Card";
import { orders } from "../../data/appData";
import { showToast } from "../../utils/toast";

const money = (value) => `$${value.toFixed(2)}`;

const timeline = [
  { title: "Order placed", detail: "Payment authorised", icon: ShoppingCart },
  { title: "Processing", detail: "Warehouse preparing items", icon: Clock },
  { title: "Shipped", detail: "Handed to carrier", icon: Truck },
  { title: "Delivered", detail: "Signed for by customer", icon: PackageCheck },
];

export default function Orders() {
  const [active, setActive] = useState(null);

  const columns = [
    {
      key: "id",
      label: "Order",
      render: (row) => (
        <div>
          <div className="strong">{row.id}</div>
          <div className="text-xs muted">{row.date} · {row.channel}</div>
        </div>
      ),
    },
    {
      key: "customer",
      label: "Customer",
      render: (row) => (
        <div className="table-cell">
          <Avatar name={row.customer} size="sm" tone={row.tone} />
          <div>
            <div className="strong">{row.customer}</div>
            <div className="text-xs muted">{row.email}</div>
          </div>
        </div>
      ),
    },
    { key: "items", label: "Items", render: (row) => <span className="text-sm">{row.items}</span> },
    { key: "total", label: "Total", render: (row) => <span className="strong">{money(row.total)}</span> },
    {
      key: "payment",
      label: "Payment",
      render: (row) => <Badge tone={statusTone(row.payment)}>{row.payment}</Badge>,
    },
    {
      key: "status",
      label: "Fulfilment",
      render: (row) => <Badge tone={statusTone(row.status)} dot>{row.status}</Badge>,
    },
    {
      key: "actions",
      label: "",
      sortable: false,
      render: (row) => (
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setActive(row)}>
          <Eye size={14} /> View
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Ecommerce"
        title="Orders"
        subtitle="Follow every order from payment to delivery and handle exceptions quickly."
        actions={
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => showToast.success("Orders exported", { description: "A demo CSV was generated." })}
          >
            <Download size={15} /> Export orders
          </button>
        }
      />

      <div className="grid-4 mb-24">
        {[
          { label: "Orders today", value: orders.length, icon: ShoppingCart, tone: "primary" },
          { label: "Awaiting payment", value: orders.filter((order) => order.payment === "Pending").length, icon: Clock, tone: "amber" },
          { label: "In transit", value: orders.filter((order) => order.status === "Shipped").length, icon: Truck, tone: "violet" },
          { label: "Delivered", value: orders.filter((order) => order.status === "Delivered").length, icon: CheckCircle2, tone: "aqua" },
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

      <div className="card card-pad">
        <DataTable
          columns={columns}
          rows={orders}
          searchPlaceholder="Search by order ID, customer or email…"
          searchKeys={["id", "customer", "email"]}
          filters={[
            {
              key: "status",
              label: "All fulfilment",
              options: ["Processing", "Shipped", "Delivered", "Pending", "Cancelled"].map((value) => ({ value, label: value })),
            },
            {
              key: "payment",
              label: "All payments",
              options: ["Paid", "Pending", "Refunded"].map((value) => ({ value, label: value })),
            },
            {
              key: "channel",
              label: "All channels",
              options: ["Web", "Mobile", "Marketplace"].map((value) => ({ value, label: value })),
            },
          ]}
          pageSize={7}
          exportFileName="nexora-orders"
        />
      </div>

      <div className="grid-3 mt-24">
        <Card>
          <CardHeader title="Channel mix" subtitle="Where orders originate" />
          <div className="card-body">
            {[
              ["Web", 58, "primary"],
              ["Mobile", 27, "violet"],
              ["Marketplace", 15, "aqua"],
            ].map(([label, value, tone]) => (
              <div className="mb-16" key={label}>
                <div className="row-between mb-8">
                  <span className="text-xs fw-700">{label}</span>
                  <span className="text-xs muted">{value}%</span>
                </div>
                <div className={`progress thin ${tone}`}><span style={{ width: `${value}%` }} /></div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Fulfilment SLA" subtitle="Last 30 days" action={<Badge tone="success">Healthy</Badge>} />
          <div className="card-body">
            <div className="big-number">98.2%</div>
            <p className="text-xs muted">Orders shipped within 24 hours</p>
            <div className="divider my-16" />
            <div className="row-between">
              <span className="text-xs muted">Avg. handling time</span>
              <strong className="text-sm">6h 12m</strong>
            </div>
            <div className="row-between mt-8">
              <span className="text-xs muted">Return rate</span>
              <strong className="text-sm">2.4%</strong>
            </div>
          </div>
        </Card>
        <Card>
          <CardHeader title="Needs attention" subtitle="Exceptions to review" />
          <div className="card-body">
            <div className="stack">
              {orders.filter((order) => order.status === "Pending" || order.payment === "Refunded").slice(0, 3).map((order) => (
                <div className="list-row" key={order.id}>
                  <span className="stat-icon coral sm"><RotateCcw size={14} /></span>
                  <div className="list-main">
                    <strong>{order.id}</strong>
                    <small>{order.customer} · {order.status}</small>
                  </div>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setActive(order)}>Review</button>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Drawer
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.id}
        width={460}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setActive(null)}>Close</button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                showToast.success("Status updated", { description: `${active?.id} moved to the next fulfilment stage (demo).` });
                setActive(null);
              }}
            >
              Advance order
            </button>
          </>
        }
      >
        {active ? (
          <div className="stack">
            <div className="row-between">
              <div className="table-cell">
                <Avatar name={active.customer} tone={active.tone} />
                <div>
                  <strong className="text-sm">{active.customer}</strong>
                  <div className="text-xs muted">{active.email}</div>
                </div>
              </div>
              <Badge tone={statusTone(active.status)}>{active.status}</Badge>
            </div>

            <div className="order-summary">
              <div><span>Date</span><strong>{active.date}</strong></div>
              <div><span>Channel</span><strong>{active.channel}</strong></div>
              <div><span>Items</span><strong>{active.items}</strong></div>
              <div><span>Payment</span><strong>{active.payment}</strong></div>
            </div>

            <div className="order-lines">
              <div className="order-line">
                <span className="product-thumb sm tone-1"><ShoppingCart size={15} /></span>
                <div className="list-main"><strong>Orbit Wireless Headphones</strong><small>Qty 1 · Black</small></div>
                <strong className="text-sm">$149.00</strong>
              </div>
              <div className="order-line">
                <span className="product-thumb sm tone-3"><ShoppingCart size={15} /></span>
                <div className="list-main"><strong>Lumen Desk Lamp</strong><small>Qty 1 · Sand</small></div>
                <strong className="text-sm">$64.00</strong>
              </div>
              <div className="order-total">
                <span>Order total</span>
                <strong>{money(active.total)}</strong>
              </div>
            </div>

            <div>
              <div className="text-xs fw-700 mb-8">Fulfilment timeline</div>
              <div className="timeline">
                {timeline.map((step, index) => {
                  const Icon = step.icon;
                  const state = index < 2 ? "success" : index === 2 ? "warning" : "";
                  return (
                    <div className={`timeline-item ${state}`} key={step.title}>
                      <strong><Icon size={13} /> {step.title}</strong>
                      <span>{step.detail}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}
