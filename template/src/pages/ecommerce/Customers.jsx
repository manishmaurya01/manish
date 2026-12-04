import { useState } from "react";
import { Crown, Mail, MapPin, Search, UserRound, Users } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import { Card, CardHeader } from "../../components/ui/Card";
import DonutCard from "../../components/charts/DonutCard";
import ProgressBar from "../../components/ui/ProgressBar";
import { customers, orders } from "../../data/appData";
import { showToast } from "../../utils/toast";

const money = (value) => `$${value.toLocaleString()}`;

export default function Customers() {
  const [active, setActive] = useState(null);

  const columns = [
    {
      key: "name",
      label: "Customer",
      render: (row) => (
        <div className="table-cell">
          <Avatar name={row.name} tone={row.tone} />
          <div>
            <div className="strong">{row.name}</div>
            <div className="text-xs muted">{row.email}</div>
          </div>
        </div>
      ),
    },
    { key: "id", label: "ID", render: (row) => <span className="text-xs mono">{row.id}</span> },
    { key: "orders", label: "Orders", render: (row) => <span className="text-sm">{row.orders}</span> },
    { key: "spent", label: "Lifetime value", render: (row) => <span className="strong">{money(row.spent)}</span> },
    {
      key: "status",
      label: "Segment",
      render: (row) => (
        <Badge tone={row.status === "VIP" ? "violet" : row.status === "At risk" ? "danger" : row.status === "New" ? "info" : "success"} dot>
          {row.status}
        </Badge>
      ),
    },
    { key: "joined", label: "Joined", render: (row) => <span className="text-xs muted">{row.joined}</span> },
    {
      key: "actions",
      label: "",
      sortable: false,
      render: (row) => (
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setActive(row)}>
          Profile
        </button>
      ),
    },
  ];

  const recentOrders = active
    ? orders.filter((order) => order.customer === active.name).slice(0, 3)
    : [];

  return (
    <div>
      <PageHeader
        eyebrow="Ecommerce"
        title="Customers"
        subtitle="Understand who buys, how often they return and where value concentrates."
        actions={<Badge tone="primary">{customers.length} customers</Badge>}
      />

      <div className="grid-4 mb-24">
        {[
          { label: "Total customers", value: customers.length, icon: Users, tone: "primary" },
          { label: "VIP customers", value: customers.filter((customer) => customer.status === "VIP").length, icon: Crown, tone: "violet" },
          { label: "Repeat buyers", value: customers.filter((customer) => customer.orders > 5).length, icon: UserRound, tone: "aqua" },
          { label: "At risk", value: customers.filter((customer) => customer.status === "At risk").length, icon: MapPin, tone: "coral" },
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
          <CardHeader title="Customer value" subtitle="Lifetime spend distribution" action={<Badge tone="success">Healthy</Badge>} />
          <div className="card-body">
            <div className="stack">
              {customers.slice(0, 5).map((customer) => (
                <div key={customer.id}>
                  <div className="row-between mb-8">
                    <div className="table-cell">
                      <Avatar name={customer.name} size="sm" tone={customer.tone} />
                      <span className="text-sm fw-700">{customer.name}</span>
                    </div>
                    <span className="text-xs muted">{money(customer.spent)}</span>
                  </div>
                  <ProgressBar value={(customer.spent / 4820) * 100} thin tone={customer.status === "VIP" ? "violet" : "primary"} />
                </div>
              ))}
            </div>
            <div className="alert alert-info mt-20">
              <Crown size={16} />
              <div>
                <strong>Top 20% drive 58% of revenue</strong>
                Consider a loyalty tier for repeat buyers.
              </div>
            </div>
          </div>
        </Card>

        <DonutCard
          title="Customer segments"
          subtitle="Share of active customer base"
          labels={["Returning", "New", "At risk"]}
          values={[62, 28, 10]}
          colors={["#367efd", "#8b5cf6", "#ef6461"]}
          centerValue="12.8k"
          centerLabel="Customers"
        />
      </div>

      <div className="card card-pad">
        <DataTable
          columns={columns}
          rows={customers}
          searchPlaceholder="Search customers by name, email or ID…"
          searchKeys={["name", "email", "id"]}
          filters={[
            {
              key: "status",
              label: "All segments",
              options: ["VIP", "Active", "At risk", "New"].map((value) => ({ value, label: value })),
            },
          ]}
          pageSize={7}
          exportFileName="nexora-customers"
        />
      </div>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.name}
        description={`${active?.id || ""} · Customer since ${active?.joined || ""}`}
        size={560}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setActive(null)}>Close</button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                showToast.success("Email drafted", { description: `A demo message to ${active?.name} was created.` });
                setActive(null);
              }}
            >
              <Mail size={15} /> Contact customer
            </button>
          </>
        }
      >
        {active ? (
          <div className="stack">
            <div className="row-between">
              <div className="table-cell">
                <Avatar name={active.name} size="lg" tone={active.tone} />
                <div>
                  <strong className="text-sm">{active.name}</strong>
                  <div className="text-xs muted">{active.email}</div>
                </div>
              </div>
              <Badge tone={active.status === "VIP" ? "violet" : active.status === "At risk" ? "danger" : "success"}>{active.status}</Badge>
            </div>

            <div className="order-summary">
              <div><span>Orders</span><strong>{active.orders}</strong></div>
              <div><span>Lifetime value</span><strong>{money(active.spent)}</strong></div>
              <div><span>Avg. order</span><strong>{money(Math.round(active.spent / active.orders))}</strong></div>
              <div><span>Segment</span><strong>{active.status}</strong></div>
            </div>

            <div>
              <div className="row-between mb-8">
                <span className="text-xs fw-700">Recent orders</span>
                <Search size={13} className="muted" />
              </div>
              <div className="stack">
                {recentOrders.length ? recentOrders.map((order) => (
                  <div className="list-row" key={order.id}>
                    <div className="list-main">
                      <strong>{order.id}</strong>
                      <small>{order.date} · {order.items} items</small>
                    </div>
                    <strong className="text-sm">{money(order.total)}</strong>
                  </div>
                )) : <p className="text-xs muted">No orders in the demo dataset for this customer.</p>}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
