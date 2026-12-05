import {
  ArrowUpRight,
  CalendarDays,
  DollarSign,
  Download,
  Package,
  Plus,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import ChartCard from "../../components/charts/ChartCard";
import DonutCard from "../../components/charts/DonutCard";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge, { statusTone } from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
import ProgressBar from "../../components/ui/ProgressBar";
import Button from "../../components/ui/Button";
import { ecommerce } from "../../data/dashboardData";
import { showToast } from "../../utils/toast";

const statIcons = [DollarSign, ShoppingBag, Users, TrendingUp];

const salesData = {
  labels: ecommerce.sales.labels,
  datasets: [
    {
      type: "bar",
      label: "Revenue ($k)",
      data: ecommerce.sales.revenue,
      backgroundColor: "rgba(54, 126, 253, 0.22)",
      hoverBackgroundColor: "var(--chart-1)",
      borderRadius: 5,
      maxBarThickness: 26,
    },
    {
      type: "line",
      label: "Orders",
      data: ecommerce.sales.orders,
      borderColor: "var(--chart-2)",
      backgroundColor: "var(--chart-2)",
      tension: 0.4,
      borderWidth: 2.4,
      pointRadius: 0,
      pointHoverRadius: 4,
      yAxisID: "orders",
    },
  ],
};

const categoryColors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-6)", "var(--chart-4)"];

const orderChartData = {
  labels: ecommerce.ordersChart.labels,
  datasets: [
    {
      label: "Completed",
      data: ecommerce.ordersChart.completed,
      backgroundColor: "var(--chart-1)",
      borderRadius: 5,
      maxBarThickness: 24,
    },
    {
      label: "Cancelled",
      data: ecommerce.ordersChart.cancelled,
      backgroundColor: "var(--chart-5)",
      borderRadius: 5,
      maxBarThickness: 24,
    },
  ],
};

export default function EcommerceDashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="Ecommerce"
        title="Store performance"
        subtitle="Sales, orders, inventory and customer behaviour for the last 30 days."
        actions={
          <>
            <button type="button" className="btn btn-outline btn-sm">
              <CalendarDays size={15} /> Dec 2026
            </button>
            <Button
              size="sm"
              icon={Download}
              onClick={() =>
                showToast.success("Orders exported", { description: "4,862 orders prepared as CSV." })
              }
            >
              Export sales
            </Button>
          </>
        }
      />

      <div className="grid-4 mb-16">
        {ecommerce.stats.map((stat, index) => (
          <StatCard key={stat.label} {...stat} icon={statIcons[index]} />
        ))}
      </div>

      <div className="grid-2-1 mb-16">
        <ChartCard
          title="Sales overview"
          subtitle="Revenue and order volume across the last eight weeks"
          data={salesData}
          showLegend
          height="lg"
          action={<Badge tone="success" dot>Healthy</Badge>}
          options={{
            scales: {
              x: { grid: { display: false }, border: { display: false }, ticks: { color: "var(--muted)" } },
              y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(120, 113, 108, 0.14)" }, ticks: { color: "var(--muted)" } },
              orders: {
                position: "right",
                beginAtZero: true,
                border: { display: false },
                grid: { display: false },
                ticks: { color: "var(--muted)" },
              },
            },
          }}
        />

        <DonutCard
          title="Sales by category"
          subtitle="Share of revenue by product group"
          labels={ecommerce.categories.labels}
          values={ecommerce.categories.values}
          colors={categoryColors}
          centerValue="68%"
          centerLabel="Top 3 categories"
        />
      </div>

      <div className="grid-2-1 mb-16">
        <Card>
          <CardHeader
            title="Top products"
            subtitle="Best sellers by units this month"
            action={
              <Button to="/ecommerce/products" variant="ghost" size="sm" icon={ArrowUpRight}>
                All products
              </Button>
            }
          />
          <div className="card-body">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Sold</th>
                    <th>Stock</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {ecommerce.topProducts.map((product) => (
                    <tr key={product.sku}>
                      <td>
                        <div className="table-cell">
                          <span className="product-thumb">
                            <Package size={16} />
                          </span>
                          <div>
                            <div className="strong">{product.name}</div>
                            <div className="text-xs muted">{product.sku}</div>
                          </div>
                        </div>
                      </td>
                      <td>{product.price}</td>
                      <td className="strong">{product.sold}</td>
                      <td>
                        <Badge tone={product.stock < 40 ? "warning" : "success"} dot>
                          {product.stock} left
                        </Badge>
                      </td>
                      <td>
                        <span className="rating">★ {product.rating}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Inventory alerts"
            subtitle="Products approaching reorder thresholds"
            action={<Badge tone="warning">4 items</Badge>}
          />
          <div className="card-body">
            <div className="stack">
              {ecommerce.inventoryAlerts.map((item) => (
                <div key={item.sku}>
                  <div className="row-between mb-8">
                    <div>
                      <div className="text-sm fw-700">{item.name}</div>
                      <div className="text-xs muted">{item.sku}</div>
                    </div>
                    <Badge tone={item.stock < 10 ? "danger" : "warning"}>{item.stock} left</Badge>
                  </div>
                  <ProgressBar
                    value={(item.stock / item.threshold) * 100}
                    tone={item.stock < 10 ? "danger" : "warning"}
                    thin
                  />
                </div>
              ))}
            </div>
            <Button
              to="/ecommerce/inventory"
              variant="outline"
              size="sm"
              className="w-full mt-20"
              icon={Plus}
            >
              Restock inventory
            </Button>
          </div>
        </Card>
      </div>

      <div className="grid-2 mb-16">
        <ChartCard
          title="Weekly order outcome"
          subtitle="Completed vs cancelled orders"
          type="bar"
          data={orderChartData}
          showLegend
          height="md"
          options={{
            scales: {
              x: { grid: { display: false }, border: { display: false }, ticks: { color: "var(--muted)" } },
              y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(120, 113, 108, 0.14)" }, ticks: { color: "var(--muted)" } },
            },
          }}
        />

        <Card>
          <CardHeader title="Customer segments" subtitle="Composition of the active customer base" />
          <div className="card-body">
            <div className="segment-list">
              {ecommerce.customerSegments.map((segment) => (
                <div className="segment" key={segment.label}>
                  <div className="segment-ring" style={{ "--pct": `${segment.percent}%` }}>
                    <span>{segment.value}</span>
                  </div>
                  <div className="list-main">
                    <strong>{segment.label}</strong>
                    <small>{segment.detail}</small>
                  </div>
                  <Badge tone={segment.tone === "violet" ? "violet" : segment.tone === "amber" ? "warning" : "primary"}>
                    {segment.percent}%
                  </Badge>
                </div>
              ))}
            </div>
            <div className="alert alert-info mt-20">
              <Users size={16} />
              <div>
                <strong>Retention is improving</strong>
                Returning customers grew 6.2% versus last month.
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid-2-1">
        <Card>
          <CardHeader
            title="Recent orders"
            subtitle="Latest purchases across all channels"
            action={
              <Button to="/ecommerce/orders" variant="ghost" size="sm">
                View orders
              </Button>
            }
          />
          <div className="card-body">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th style={{ textAlign: "right" }}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {ecommerce.recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <div className="strong">{order.id}</div>
                        <div className="text-xs muted">{order.date}</div>
                      </td>
                      <td>
                        <div className="table-cell">
                          <Avatar name={order.customer} size="sm" />
                          {order.customer}
                        </div>
                      </td>
                      <td>
                        <Badge tone={order.payment === "Paid" ? "success" : order.payment === "Refunded" ? "danger" : "warning"}>
                          {order.payment}
                        </Badge>
                      </td>
                      <td>
                        <Badge tone={statusTone(order.status)} dot>
                          {order.status}
                        </Badge>
                      </td>
                      <td style={{ textAlign: "right" }} className="strong">
                        {order.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Sales by location" subtitle="Revenue distribution by country" />
          <div className="card-body">
            <div className="stack">
              {ecommerce.locations.map((location) => (
                <div key={location.country}>
                  <div className="row-between mb-8">
                    <div>
                      <div className="text-sm fw-700">{location.country}</div>
                      <div className="text-xs muted">{location.orders} orders</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="text-sm fw-700">{location.revenue}</div>
                      <div className="text-xs muted">{location.percent}%</div>
                    </div>
                  </div>
                  <ProgressBar value={location.percent} thin />
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
