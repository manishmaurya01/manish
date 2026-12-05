/* Demo datasets for the five dashboards. All values are fictional sample data. */

export const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const overview = {
  stats: [
    {
      label: "Total revenue",
      value: "$248,630",
      change: "12.4%",
      trend: "up",
      tone: "primary",
      spark: [22, 28, 25, 38, 34, 46, 52, 49, 61],
    },
    {
      label: "Total users",
      value: "18,492",
      change: "8.1%",
      trend: "up",
      tone: "violet",
      spark: [18, 24, 22, 31, 36, 33, 42, 48, 51],
    },
    {
      label: "Total orders",
      value: "6,284",
      change: "5.7%",
      trend: "up",
      tone: "aqua",
      spark: [30, 26, 34, 31, 40, 44, 41, 49, 55],
    },
    {
      label: "Conversion rate",
      value: "4.82%",
      change: "0.6%",
      trend: "down",
      tone: "amber",
      spark: [42, 46, 44, 41, 45, 39, 42, 38, 36],
    },
  ],
  revenue: {
    labels: months,
    current: [42, 55, 48, 72, 66, 84, 78, 96, 88, 110, 104, 128],
    previous: [30, 38, 42, 50, 47, 58, 60, 64, 70, 74, 78, 86],
  },
  users: {
    labels: weekdays,
    newUsers: [420, 510, 460, 680, 610, 720, 840],
    returning: [280, 320, 300, 410, 390, 460, 520],
  },
  traffic: {
    labels: ["Organic", "Direct", "Social", "Referral", "Email"],
    values: [38, 26, 18, 12, 6],
  },
  transactions: [
    { id: "NX-4821", name: "Olivia Rhye", initials: "OR", amount: 1240, status: "Completed", method: "Visa •••• 4242", date: "Dec 04, 2026" },
    { id: "NX-4820", name: "Phoenix Baker", initials: "PB", amount: 860, status: "Pending", method: "Mastercard •••• 8841", date: "Dec 04, 2026" },
    { id: "NX-4819", name: "Lana Steiner", initials: "LS", amount: 2320, status: "Completed", method: "Amex •••• 1009", date: "Dec 03, 2026" },
    { id: "NX-4818", name: "Demi Wilkinson", initials: "DW", amount: 415, status: "Refunded", method: "Visa •••• 7720", date: "Dec 03, 2026" },
    { id: "NX-4817", name: "Candice Wu", initials: "CW", amount: 1780, status: "Completed", method: "PayPal", date: "Dec 02, 2026" },
  ],
  activity: [
    { title: "New enterprise plan purchased", detail: "Acme Corporation · $12,000 ARR", time: "12 minutes ago", tone: "success" },
    { title: "Invoice #INV-2049 paid", detail: "Northwind Traders · $4,820", time: "38 minutes ago", tone: "success" },
    { title: "Support ticket escalated", detail: "Priority changed to high by Alex", time: "1 hour ago", tone: "warning" },
    { title: "New team member invited", detail: "Sarah Chen joined the Growth workspace", time: "3 hours ago", tone: "primary" },
    { title: "Quarterly report exported", detail: "Finance team downloaded Q4 report", time: "5 hours ago", tone: "primary" },
  ],
  products: [
    { name: "Nexora Pro Plan", category: "Subscription", sales: 824, revenue: "$41,200", growth: "+18%" },
    { name: "Automation Add-on", category: "Productivity", sales: 642, revenue: "$19,260", growth: "+12%" },
    { name: "Insights Suite", category: "Analytics", sales: 518, revenue: "$15,540", growth: "+9%" },
    { name: "Priority Support", category: "Service", sales: 391, revenue: "$11,730", growth: "+6%" },
    { name: "API Credits Pack", category: "Developer", sales: 284, revenue: "$8,520", growth: "+4%" },
  ],
  geo: [
    { country: "United States", users: "6,482", revenue: "$86,420", percent: 38 },
    { country: "United Kingdom", users: "3,190", revenue: "$42,180", percent: 22 },
    { country: "Germany", users: "2,480", revenue: "$31,640", percent: 17 },
    { country: "India", users: "1,970", revenue: "$24,300", percent: 13 },
    { country: "Australia", users: "1,120", revenue: "$16,280", percent: 10 },
  ],
};

export const ecommerce = {
  stats: [
    { label: "Total sales", value: "$184,920", change: "16.2%", trend: "up", tone: "primary", spark: [24, 32, 30, 45, 42, 58, 61, 72, 78] },
    { label: "Total orders", value: "4,862", change: "9.4%", trend: "up", tone: "violet", spark: [20, 24, 32, 28, 36, 42, 47, 45, 54] },
    { label: "Customers", value: "12,840", change: "6.8%", trend: "up", tone: "aqua", spark: [16, 22, 26, 25, 33, 38, 41, 46, 50] },
    { label: "Avg. order value", value: "$38.03", change: "2.1%", trend: "down", tone: "amber", spark: [42, 40, 44, 41, 39, 42, 38, 37, 36] },
  ],
  sales: {
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
    revenue: [24, 32, 28, 42, 38, 51, 48, 62],
    orders: [18, 24, 21, 30, 27, 36, 33, 44],
  },
  ordersChart: {
    labels: weekdays,
    completed: [320, 410, 380, 520, 490, 610, 700],
    cancelled: [22, 18, 26, 20, 24, 16, 14],
  },
  categories: {
    labels: ["Electronics", "Fashion", "Home", "Beauty", "Sports"],
    values: [38, 24, 18, 12, 8],
  },
  topProducts: [
    { name: "Orbit Wireless Headphones", sku: "ORB-101", price: "$149.00", sold: 842, stock: 128, rating: 4.8 },
    { name: "Aero Runner Sneakers", sku: "AER-204", price: "$119.00", sold: 716, stock: 84, rating: 4.7 },
    { name: "Lumen Desk Lamp", sku: "LUM-330", price: "$64.00", sold: 592, stock: 46, rating: 4.6 },
    { name: "Terra Ceramic Mug", sku: "TER-118", price: "$28.00", sold: 481, stock: 210, rating: 4.5 },
    { name: "Pulse Smart Watch", sku: "PLS-402", price: "$219.00", sold: 364, stock: 32, rating: 4.9 },
  ],
  recentOrders: [
    { id: "#ORD-7291", customer: "Olivia Rhye", date: "Dec 04, 09:42", total: "$248.00", payment: "Paid", status: "Processing" },
    { id: "#ORD-7290", customer: "Phoenix Baker", date: "Dec 04, 09:18", total: "$119.00", payment: "Paid", status: "Shipped" },
    { id: "#ORD-7289", customer: "Lana Steiner", date: "Dec 04, 08:51", total: "$64.00", payment: "Pending", status: "Pending" },
    { id: "#ORD-7288", customer: "Demi Wilkinson", date: "Dec 03, 18:22", total: "$218.00", payment: "Paid", status: "Delivered" },
    { id: "#ORD-7287", customer: "Candice Wu", date: "Dec 03, 16:40", total: "$428.00", payment: "Refunded", status: "Cancelled" },
  ],
  inventoryAlerts: [
    { name: "Pulse Smart Watch", sku: "PLS-402", stock: 8, threshold: 20 },
    { name: "Aero Runner Sneakers", sku: "AER-204", stock: 12, threshold: 25 },
    { name: "Orbit Wireless Headphones", sku: "ORB-101", stock: 16, threshold: 30 },
    { name: "Terra Ceramic Mug", sku: "TER-118", stock: 24, threshold: 40 },
  ],
  customerSegments: [
    { label: "Returning customers", value: "62%", detail: "7,960 customers", percent: 62, tone: "primary" },
    { label: "New customers", value: "28%", detail: "3,595 customers", percent: 28, tone: "violet" },
    { label: "At-risk customers", value: "10%", detail: "1,285 customers", percent: 10, tone: "amber" },
  ],
  locations: [
    { country: "United States", orders: "1,842", revenue: "$68,240", percent: 41 },
    { country: "United Kingdom", orders: "920", revenue: "$31,540", percent: 21 },
    { country: "Germany", orders: "684", revenue: "$24,180", percent: 16 },
    { country: "Canada", orders: "512", revenue: "$18,620", percent: 11 },
    { country: "Australia", orders: "402", revenue: "$14,380", percent: 11 },
  ],
};

export const crm = {
  stats: [
    { label: "Total leads", value: "2,846", change: "14.2%", trend: "up", tone: "primary", spark: [22, 28, 26, 35, 33, 42, 46, 44, 52] },
    { label: "Active customers", value: "1,284", change: "7.6%", trend: "up", tone: "violet", spark: [18, 22, 28, 25, 31, 36, 39, 44, 48] },
    { label: "Conversion rate", value: "24.8%", change: "3.4%", trend: "up", tone: "aqua", spark: [20, 23, 26, 30, 28, 34, 37, 40, 44] },
    { label: "Total deals", value: "$742,800", change: "11.9%", trend: "up", tone: "amber", spark: [26, 34, 31, 42, 39, 50, 54, 58, 64] },
  ],
  pipeline: [
    { stage: "Qualified", value: 1240, percent: 100, tone: "primary" },
    { stage: "Proposal", value: 860, percent: 74, tone: "violet" },
    { stage: "Negotiation", value: 520, percent: 52, tone: "aqua" },
    { stage: "Closed won", value: 284, percent: 32, tone: "success" },
  ],
  sources: {
    labels: ["Website", "Referral", "Outbound", "Events", "Partners"],
    values: [36, 24, 18, 13, 9],
  },
  salesPerformance: {
    labels: months.slice(0, 9),
    team: [62, 74, 68, 88, 82, 96, 104, 98, 118],
    target: [58, 66, 72, 78, 84, 90, 96, 102, 108],
  },
  activities: [
    { title: "Deal moved to negotiation", detail: "Acme Corp · $48,000", time: "8 minutes ago", tone: "success" },
    { title: "New lead assigned to Sarah", detail: "Inbound demo request · Website", time: "26 minutes ago", tone: "primary" },
    { title: "Follow-up call completed", detail: "Northwind Traders · Alex Morgan", time: "1 hour ago", tone: "success" },
    { title: "Proposal sent", detail: "Lumen Labs · $18,400", time: "2 hours ago", tone: "primary" },
    { title: "Deal marked at risk", detail: "Orbit Systems · No reply for 9 days", time: "4 hours ago", tone: "warning" },
  ],
  followUps: [
    { name: "Olivia Rhye", company: "Acme Corporation", date: "Today, 3:30 PM", type: "Demo call" },
    { name: "Phoenix Baker", company: "Northwind Traders", date: "Tomorrow, 10:00 AM", type: "Contract review" },
    { name: "Lana Steiner", company: "Lumen Labs", date: "Tomorrow, 2:15 PM", type: "Discovery call" },
    { name: "Demi Wilkinson", company: "Orbit Systems", date: "Dec 06, 11:00 AM", type: "Renewal" },
  ],
  reps: [
    { name: "Sarah Chen", role: "Senior AE", deals: 28, revenue: "$186,400", quota: 92 },
    { name: "Alex Morgan", role: "Account Executive", deals: 22, revenue: "$142,800", quota: 84 },
    { name: "Jamie Park", role: "SDR Lead", deals: 19, revenue: "$118,200", quota: 78 },
    { name: "Taylor Reyes", role: "Account Executive", deals: 16, revenue: "$96,540", quota: 71 },
  ],
  acquisition: {
    labels: months.slice(0, 9),
    newCustomers: [120, 148, 132, 176, 168, 204, 220, 214, 248],
    churned: [32, 28, 36, 30, 34, 26, 30, 24, 22],
  },
  dealStatus: [
    { label: "Won", value: 284, percent: 42, tone: "success" },
    { label: "In progress", value: 218, percent: 32, tone: "primary" },
    { label: "Proposal", value: 124, percent: 18, tone: "violet" },
    { label: "Lost", value: 56, percent: 8, tone: "coral" },
  ],
};

export const finance = {
  stats: [
    { label: "Total balance", value: "$482,640", change: "9.8%", trend: "up", tone: "primary", spark: [32, 38, 36, 44, 41, 52, 56, 62, 68] },
    { label: "Total income", value: "$128,400", change: "12.6%", trend: "up", tone: "aqua", spark: [24, 30, 28, 38, 35, 44, 47, 52, 58] },
    { label: "Total expenses", value: "$64,280", change: "4.2%", trend: "up", tone: "coral", spark: [18, 22, 26, 24, 30, 28, 34, 36, 40] },
    { label: "Net profit", value: "$64,120", change: "18.4%", trend: "up", tone: "violet", spark: [20, 26, 24, 34, 31, 42, 46, 51, 60] },
  ],
  cashFlow: {
    labels: months,
    inflow: [42, 52, 48, 68, 62, 78, 74, 90, 84, 102, 98, 118],
    outflow: [28, 34, 31, 42, 38, 48, 46, 54, 51, 60, 58, 66],
  },
  incomeExpense: {
    labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    income: [62, 74, 68, 86, 92, 104],
    expenses: [38, 42, 36, 48, 46, 52],
  },
  expenseCategories: {
    labels: ["Payroll", "Software", "Marketing", "Operations", "Travel"],
    values: [42, 21, 16, 13, 8],
  },
  trend: {
    labels: months,
    profit: [18, 24, 22, 28, 26, 34, 32, 40, 38, 46, 44, 54],
    forecast: [20, 22, 25, 27, 30, 32, 35, 37, 40, 42, 45, 48],
  },
  transactions: [
    { id: "TXN-9021", name: "Acme Corporation", category: "Client payment", amount: 12400, type: "Income", status: "Completed", date: "Dec 04, 2026", method: "Bank transfer" },
    { id: "TXN-9020", name: "AWS Cloud Services", category: "Software", amount: 3840, type: "Expense", status: "Completed", date: "Dec 04, 2026", method: "Corporate card" },
    { id: "TXN-9019", name: "Payroll — November", category: "Payroll", amount: 28600, type: "Expense", status: "Pending", date: "Dec 03, 2026", method: "Bank transfer" },
    { id: "TXN-9018", name: "Northwind Traders", category: "Client payment", amount: 8600, type: "Income", status: "Completed", date: "Dec 03, 2026", method: "ACH" },
    { id: "TXN-9017", name: "Figma Enterprise", category: "Software", amount: 720, type: "Expense", status: "Completed", date: "Dec 02, 2026", method: "Corporate card" },
    { id: "TXN-9016", name: "Lumen Labs", category: "Client payment", amount: 4200, type: "Income", status: "Completed", date: "Dec 02, 2026", method: "Stripe" },
    { id: "TXN-9015", name: "Quarterly tax", category: "Tax", amount: 9800, type: "Expense", status: "Pending", date: "Dec 01, 2026", method: "Bank transfer" },
  ],
  pending: [
    { name: "Payroll — November", amount: "$28,600", due: "Due today", status: "Pending" },
    { name: "Quarterly tax", amount: "$9,800", due: "Due in 3 days", status: "Pending" },
    { name: "Vendor payout — Orbit", amount: "$4,200", due: "Due Dec 08", status: "Scheduled" },
    { name: "Office lease", amount: "$6,400", due: "Due Dec 12", status: "Scheduled" },
  ],
  goals: [
    { name: "Emergency fund", saved: 42000, target: 60000, tone: "primary" },
    { name: "New equipment", saved: 12800, target: 20000, tone: "violet" },
    { name: "Q1 marketing", saved: 18600, target: 32000, tone: "aqua" },
    { name: "Team retreat", saved: 8400, target: 12000, tone: "amber" },
  ],
  budgets: [
    { name: "Payroll", spent: 28600, budget: 32000 },
    { name: "Software", spent: 4560, budget: 6000 },
    { name: "Marketing", spent: 8400, budget: 12000 },
    { name: "Operations", spent: 6200, budget: 10000 },
    { name: "Travel", spent: 2400, budget: 8000 },
  ],
};

export const projects = {
  stats: [
    { label: "Total projects", value: "48", change: "6.4%", trend: "up", tone: "primary", spark: [20, 24, 22, 30, 28, 36, 40, 38, 46] },
    { label: "Active projects", value: "16", change: "3.2%", trend: "up", tone: "violet", spark: [16, 18, 22, 20, 26, 24, 30, 28, 34] },
    { label: "Completed tasks", value: "1,284", change: "12.8%", trend: "up", tone: "aqua", spark: [26, 32, 30, 40, 38, 48, 52, 56, 62] },
    { label: "Pending tasks", value: "186", change: "4.1%", trend: "down", tone: "amber", spark: [42, 38, 40, 34, 36, 30, 28, 24, 22] },
  ],
  progress: [
    { name: "Nexora Platform", percent: 82, tone: "primary", tasks: "48 / 58 tasks", due: "Dec 18" },
    { name: "Mobile App v3", percent: 64, tone: "violet", tasks: "32 / 50 tasks", due: "Dec 24" },
    { name: "Design System", percent: 91, tone: "aqua", tasks: "42 / 46 tasks", due: "Dec 12" },
    { name: "Marketing Site", percent: 46, tone: "amber", tasks: "22 / 48 tasks", due: "Jan 08" },
    { name: "Data Warehouse", percent: 72, tone: "coral", tasks: "36 / 50 tasks", due: "Dec 30" },
  ],
  taskStatus: {
    labels: ["Completed", "In progress", "In review", "Todo", "Blocked"],
    values: [42, 28, 14, 12, 4],
  },
  teamPerformance: {
    labels: ["Sarah", "Alex", "Jamie", "Taylor", "Morgan", "Riley"],
    completed: [42, 36, 31, 28, 24, 19],
    assigned: [48, 42, 38, 34, 30, 24],
  },
  deadlines: [
    { name: "Design System handoff", project: "Design System", date: "Today", priority: "High" },
    { name: "Checkout flow QA", project: "Nexora Platform", date: "Tomorrow", priority: "High" },
    { name: "Mobile onboarding screens", project: "Mobile App v3", date: "Dec 06", priority: "Medium" },
    { name: "Analytics data schema", project: "Data Warehouse", date: "Dec 08", priority: "Medium" },
    { name: "Campaign landing page", project: "Marketing Site", date: "Dec 11", priority: "Low" },
  ],
  activities: [
    { title: "Sarah completed 6 tasks", detail: "Design System · Sprint 24", time: "18 minutes ago", tone: "success" },
    { title: "New comment on checkout flow", detail: "Alex Morgan · Nexora Platform", time: "42 minutes ago", tone: "primary" },
    { title: "Sprint planning scheduled", detail: "Mobile App v3 · Dec 05, 10:00 AM", time: "2 hours ago", tone: "primary" },
    { title: "Task blocked by API dependencies", detail: "Data Warehouse · Marked by Jamie", time: "3 hours ago", tone: "warning" },
    { title: "Marketing site milestone reached", detail: "Homepage design approved", time: "5 hours ago", tone: "success" },
  ],
  timeline: [
    { name: "Discovery & research", start: 0, width: 22, tone: "primary", label: "Done" },
    { name: "UI/UX design", start: 14, width: 30, tone: "violet", label: "Done" },
    { name: "Frontend build", start: 32, width: 38, tone: "aqua", label: "Active" },
    { name: "Backend integration", start: 44, width: 34, tone: "amber", label: "Active" },
    { name: "QA & launch", start: 74, width: 22, tone: "coral", label: "Upcoming" },
  ],
  workload: [
    { name: "Sarah Chen", role: "Product Designer", tasks: 8, percent: 84, tone: "primary" },
    { name: "Alex Morgan", role: "Frontend Engineer", tasks: 11, percent: 96, tone: "violet" },
    { name: "Jamie Park", role: "Backend Engineer", tasks: 7, percent: 68, tone: "aqua" },
    { name: "Taylor Reyes", role: "QA Engineer", tasks: 5, percent: 52, tone: "amber" },
  ],
  priority: [
    { label: "High", value: 24, percent: 32, tone: "coral" },
    { label: "Medium", value: 38, percent: 44, tone: "amber" },
    { label: "Low", value: 22, percent: 24, tone: "aqua" },
  ],
};

/* Fictional sample data for the expanded dashboard set. */

export const fintech = {
  stats: [
    { label: "Payment volume", value: "$1.84M", change: "18.6%", trend: "up", tone: "primary", spark: [26, 33, 31, 44, 52, 49, 64, 71, 78] },
    { label: "Transactions", value: "48,204", change: "12.3%", trend: "up", tone: "violet", spark: [20, 25, 31, 29, 38, 44, 42, 51, 58] },
    { label: "Success rate", value: "98.7%", change: "0.4%", trend: "up", tone: "aqua", spark: [50, 52, 51, 54, 55, 54, 56, 57, 58] },
    { label: "Fraud blocked", value: "$42.8k", change: "6.2%", trend: "down", tone: "coral", spark: [40, 36, 38, 32, 30, 28, 26, 24, 20] },
  ],
  volume: {
    labels: weekdays,
    card: [182, 246, 224, 312, 298, 368, 412],
    bank: [124, 156, 142, 198, 184, 232, 268],
    wallet: [68, 84, 92, 106, 118, 132, 148],
  },
  rails: {
    labels: ["Cards", "Bank transfer", "Wallets", "ACH", "BNPL"],
    values: [38, 26, 16, 12, 8],
  },
  transactions: [
    { id: "PAY-78241", merchant: "Northwind Traders", method: "Visa •• 4242", amount: 12400, status: "Settled", risk: "Low", time: "09:42" },
    { id: "PAY-78240", merchant: "Lumen Labs", method: "ACH", amount: 8600, status: "Processing", risk: "Low", time: "09:28" },
    { id: "PAY-78239", merchant: "Orbit Systems", method: "Mastercard •• 8841", amount: 4280, status: "Flagged", risk: "High", time: "09:14" },
    { id: "PAY-78238", merchant: "Helio Studio", method: "Wallet", amount: 2190, status: "Settled", risk: "Low", time: "08:56" },
    { id: "PAY-78237", merchant: "BrightPath", method: "Bank transfer", amount: 9400, status: "Settled", risk: "Medium", time: "08:31" },
  ],
  fraud: { labels: weekdays, blocked: [12, 18, 14, 22, 19, 28, 24], flagged: [32, 38, 34, 46, 42, 52, 48] },
  settlement: [
    { name: "Stripe", amount: "$482,400", status: "Ready", eta: "Today, 18:00", tone: "success" },
    { name: "Adyen", amount: "$268,900", status: "In transit", eta: "Dec 05, 09:00", tone: "primary" },
    { name: "PayPal", amount: "$124,600", status: "Ready", eta: "Today, 20:00", tone: "success" },
    { name: "Bank rails", amount: "$86,200", status: "Delayed", eta: "Dec 06, 11:00", tone: "warning" },
  ],
  limits: [
    { label: "Daily processing", used: 1.84, limit: 2.5, unit: "M", tone: "primary" },
    { label: "Card throughput", used: 412, limit: 600, unit: "/min", tone: "violet" },
    { label: "Chargeback ratio", used: 0.42, limit: 1, unit: "%", tone: "aqua" },
  ],
  api: [
    { label: "Checkout API", uptime: "99.98%", latency: "124 ms", tone: "success" },
    { label: "Payouts API", uptime: "99.94%", latency: "186 ms", tone: "success" },
    { label: "Risk engine", uptime: "99.87%", latency: "42 ms", tone: "warning" },
  ],
  merchants: [
    { name: "Northwind Traders", volume: "$284k", share: 24, tone: "primary" },
    { name: "Lumen Labs", volume: "$196k", share: 18, tone: "violet" },
    { name: "Orbit Systems", volume: "$148k", share: 14, tone: "aqua" },
    { name: "Helio Studio", volume: "$112k", share: 11, tone: "amber" },
  ],
};

export const goods = {
  stats: [
    { label: "Units in stock", value: "84,920", change: "4.8%", trend: "up", tone: "primary", spark: [34, 38, 36, 42, 46, 44, 50, 54, 58] },
    { label: "Inventory value", value: "$1.24M", change: "2.1%", trend: "up", tone: "violet", spark: [28, 32, 34, 33, 38, 42, 41, 46, 50] },
    { label: "Low stock SKUs", value: "34", change: "8.4%", trend: "down", tone: "amber", spark: [46, 44, 42, 40, 38, 36, 34, 30, 28] },
    { label: "Fulfilment rate", value: "96.4%", change: "1.6%", trend: "up", tone: "aqua", spark: [42, 45, 44, 48, 50, 52, 51, 55, 58] },
  ],
  stock: {
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
    available: [620, 684, 648, 712, 742, 718, 786, 824],
    reserved: [184, 196, 208, 214, 226, 238, 244, 262],
  },
  categories: {
    labels: ["Electronics", "Fashion", "Home", "Beauty", "Sports"],
    values: [34, 28, 18, 12, 8],
  },
  warehouses: [
    { name: "West Coast Hub", city: "Los Angeles", capacity: 32000, used: 84, units: "26,880", tone: "primary" },
    { name: "East Coast Hub", city: "Newark", capacity: 28000, used: 71, units: "19,880", tone: "violet" },
    { name: "Central Depot", city: "Chicago", capacity: 24000, used: 62, units: "14,880", tone: "aqua" },
    { name: "EU Fulfilment", city: "Rotterdam", capacity: 18000, used: 48, units: "8,640", tone: "amber" },
  ],
  purchaseOrders: [
    { id: "PO-4820", supplier: "Orbit Supply Co.", items: 12, value: "$18,400", eta: "Dec 06", status: "In transit" },
    { id: "PO-4819", supplier: "Aero Textiles", items: 8, value: "$9,240", eta: "Dec 08", status: "Confirmed" },
    { id: "PO-4818", supplier: "Lumen Works", items: 5, value: "$6,120", eta: "Dec 10", status: "Draft" },
    { id: "PO-4817", supplier: "Terra Goods", items: 16, value: "$4,860", eta: "Dec 12", status: "Confirmed" },
  ],
  topMovers: [
    { name: "Orbit Wireless Headphones", sku: "ORB-101", moved: 842, trend: "+18%", stock: 128, tone: "primary" },
    { name: "Aero Runner Sneakers", sku: "AER-204", moved: 716, trend: "+12%", stock: 84, tone: "violet" },
    { name: "Lumen Desk Lamp", sku: "LUM-330", moved: 592, trend: "+9%", stock: 46, tone: "aqua" },
    { name: "Pulse Smart Watch", sku: "PLS-402", moved: 364, trend: "+24%", stock: 8, tone: "coral" },
  ],
  shipments: [
    { id: "SHP-9021", carrier: "DHL Express", route: "LAX → NYC", status: "Out for delivery", eta: "Today", tone: "success" },
    { id: "SHP-9020", carrier: "FedEx", route: "Newark → Austin", status: "In transit", eta: "Dec 05", tone: "primary" },
    { id: "SHP-9019", carrier: "UPS", route: "Chicago → Seattle", status: "Delayed", eta: "Dec 07", tone: "warning" },
  ],
};

export const portfolio = {
  stats: [
    { label: "Portfolio value", value: "$2.48M", change: "18.4%", trend: "up", tone: "primary", spark: [28, 34, 32, 42, 46, 44, 54, 60, 68] },
    { label: "Today's change", value: "+$18,420", change: "0.74%", trend: "up", tone: "aqua", spark: [38, 42, 40, 46, 44, 50, 48, 54, 58] },
    { label: "YTD return", value: "24.8%", change: "6.2%", trend: "up", tone: "violet", spark: [22, 26, 30, 28, 36, 42, 46, 52, 60] },
    { label: "Risk score", value: "Moderate", change: "42/100", trend: "up", tone: "amber", spark: [40, 42, 41, 44, 43, 46, 45, 48, 47] },
  ],
  performance: {
    labels: months,
    value: [1840, 1912, 1886, 2014, 2088, 2054, 2186, 2264, 2238, 2382, 2426, 2480],
    benchmark: [1840, 1882, 1904, 1968, 2012, 2046, 2098, 2142, 2168, 2226, 2284, 2342],
  },
  allocation: {
    labels: ["Equities", "Bonds", "Crypto", "Cash", "Real estate"],
    values: [42, 24, 14, 10, 10],
  },
  holdings: [
    { symbol: "AAPL", name: "Apple Inc.", class: "Equity", units: 420, price: "$214.28", value: "$90,000", change: "+2.4%", trend: "up", tone: "primary" },
    { symbol: "MSFT", name: "Microsoft Corp.", class: "Equity", units: 280, price: "$428.12", value: "$119,874", change: "+1.8%", trend: "up", tone: "violet" },
    { symbol: "NVDA", name: "NVIDIA Corp.", class: "Equity", units: 160, price: "$138.44", value: "$22,150", change: "-0.6%", trend: "down", tone: "coral" },
    { symbol: "VTI", name: "Vanguard Total Market", class: "ETF", units: 640, price: "$286.10", value: "$183,104", change: "+0.9%", trend: "up", tone: "aqua" },
    { symbol: "BTC", name: "Bitcoin", class: "Crypto", units: 1.8, price: "$64,820", value: "$116,676", change: "+4.2%", trend: "up", tone: "amber" },
  ],
  watchlist: [
    { symbol: "TSLA", name: "Tesla", price: "$248.50", change: "+3.1%", signal: "Momentum", tone: "coral" },
    { symbol: "ETH", name: "Ethereum", price: "$3,412", change: "+1.7%", signal: "Watch", tone: "violet" },
    { symbol: "JNJ", name: "Johnson & Johnson", price: "$156.20", change: "-0.4%", signal: "Value", tone: "aqua" },
  ],
  risk: [
    { label: "Volatility", value: "12.4%", percent: 42, tone: "primary" },
    { label: "Concentration", value: "28.6%", percent: 58, tone: "violet" },
    { label: "Drawdown", value: "-4.8%", percent: 32, tone: "aqua" },
    { label: "Liquidity", value: "86/100", percent: 86, tone: "success" },
  ],
  income: [
    { name: "Apple dividend", date: "Dec 08", amount: "$1,260", status: "Upcoming" },
    { name: "Microsoft dividend", date: "Dec 11", amount: "$840", status: "Upcoming" },
    { name: "Bond coupon", date: "Dec 15", amount: "$2,400", status: "Scheduled" },
    { name: "VTI distribution", date: "Dec 19", amount: "$1,840", status: "Scheduled" },
  ],
  activity: [
    { title: "Bought 40 shares of NVDA", detail: "Equity · $5,537.60", time: "Today, 10:24", tone: "primary" },
    { title: "Dividend received", detail: "MSFT · $840.00", time: "Dec 02, 09:12", tone: "success" },
    { title: "Rebalanced allocation", detail: "Reduced crypto from 16% to 14%", time: "Nov 28, 15:40", tone: "warning" },
    { title: "Watchlist alert", detail: "TSLA crossed $248.00", time: "Nov 26, 11:08", tone: "violet" },
  ],
};

/* Additional modules used by the enriched dashboard experiences. */

export const overviewExtras = {
  pulse: [
    { label: "Live visitors", value: "1,284", delta: "+8.2%", tone: "aqua", points: [18, 24, 22, 30, 28, 36, 42, 39, 48] },
    { label: "Checkout starts", value: "486", delta: "+3.6%", tone: "violet", points: [14, 18, 16, 22, 26, 24, 30, 34, 38] },
    { label: "Avg. session", value: "4m 12s", delta: "+12s", tone: "amber", points: [22, 21, 24, 23, 27, 26, 30, 29, 33] },
    { label: "Support queue", value: "12", delta: "-4", tone: "coral", points: [36, 34, 31, 32, 28, 26, 24, 22, 19] },
  ],
  funnel: [
    { label: "Sessions", value: "48,204", percent: 100, tone: "primary" },
    { label: "Product views", value: "32,840", percent: 68, tone: "violet" },
    { label: "Add to cart", value: "12,420", percent: 38, tone: "aqua" },
    { label: "Checkout", value: "6,284", percent: 22, tone: "amber" },
    { label: "Purchased", value: "4,862", percent: 14, tone: "coral" },
  ],
  team: [
    { name: "Sarah Chen", role: "Growth lead", status: "Online", tone: "aqua" },
    { name: "Alex Morgan", role: "Sales", status: "In a meeting", tone: "amber" },
    { name: "Jamie Park", role: "Design", status: "Online", tone: "aqua" },
    { name: "Taylor Reyes", role: "Engineering", status: "Focus mode", tone: "violet" },
  ],
  targets: [
    { label: "Revenue target", value: 92, caption: "$248.6k of $270k", tone: "primary" },
    { label: "New signups", value: 78, caption: "1,248 of 1,600", tone: "violet" },
    { label: "NPS score", value: 64, caption: "Target 70", tone: "aqua" },
  ],
};

export const fintechExtras = {
  accounts: [
    { name: "Operating account", bank: "Mercury", balance: "$842,400", change: "+4.2%", tone: "primary" },
    { name: "Reserve account", bank: "JPMorgan", balance: "$486,200", change: "+1.8%", tone: "violet" },
    { name: "Payout clearing", bank: "Stripe Treasury", balance: "$128,640", change: "+9.4%", tone: "aqua" },
    { name: "Tax reserve", bank: "Wise", balance: "$94,800", change: "+0.6%", tone: "amber" },
  ],
  cards: [
    { name: "Corporate Visa", last4: "4242", holder: "Nexora Inc.", limit: 50000, spent: 18420, tone: "violet" },
    { name: "Ops Mastercard", last4: "8841", holder: "Jamie Park", limit: 25000, spent: 9260, tone: "aqua" },
  ],
  fx: [
    { pair: "USD / EUR", rate: "0.9214", change: "+0.18%", trend: "up", tone: "primary" },
    { pair: "USD / GBP", rate: "0.7842", change: "-0.07%", trend: "down", tone: "violet" },
    { pair: "USD / INR", rate: "83.412", change: "+0.24%", trend: "up", tone: "aqua" },
    { pair: "USD / SGD", rate: "1.3428", change: "+0.11%", trend: "up", tone: "amber" },
  ],
  payouts: [
    { name: "Northwind Traders", amount: "$42,800", method: "ACH", eta: "Today, 16:00", status: "Queued" },
    { name: "Lumen Labs", amount: "$18,240", method: "Wire", eta: "Today, 18:00", status: "Processing" },
    { name: "Orbit Systems", amount: "$9,640", method: "SEPA", eta: "Dec 05, 09:00", status: "Queued" },
    { name: "Helio Studio", amount: "$6,280", method: "Wallet", eta: "Dec 05, 12:00", status: "Hold" },
  ],
  riskFeed: [
    { title: "Velocity rule triggered", detail: "3 attempts from the same device in 90s", level: "High", tone: "danger" },
    { title: "Geo mismatch", detail: "Card used in a new country", level: "Medium", tone: "warning" },
    { title: "Sanctions list cleared", detail: "Automated screening completed", level: "Low", tone: "success" },
  ],
};

export const ecommerceExtras = {
  channels: [
    { label: "Web store", value: 48, revenue: "$88,760", tone: "primary" },
    { label: "Mobile app", value: 27, revenue: "$49,920", tone: "violet" },
    { label: "Marketplace", value: 16, revenue: "$29,580", tone: "aqua" },
    { label: "Retail pop-up", value: 9, revenue: "$16,660", tone: "amber" },
  ],
  coupons: [
    { code: "WINTER20", uses: 842, discount: "20%", revenue: "$18,420", status: "Active" },
    { code: "FREESHIP", uses: 614, discount: "Free ship", revenue: "$9,840", status: "Active" },
    { code: "VIP15", uses: 218, discount: "15%", revenue: "$12,640", status: "Scheduled" },
  ],
  returns: [
    { id: "RET-2041", product: "Aero Runner Sneakers", reason: "Wrong size", amount: "$119.00", status: "Approved" },
    { id: "RET-2040", product: "Pulse Smart Watch", reason: "Defective", amount: "$219.00", status: "In review" },
    { id: "RET-2039", product: "Lumen Desk Lamp", reason: "Changed mind", amount: "$64.00", status: "Refunded" },
  ],
  fulfilment: [
    { label: "Picked", value: 92, tone: "primary" },
    { label: "Packed", value: 78, tone: "violet" },
    { label: "Shipped", value: 64, tone: "aqua" },
    { label: "Delivered", value: 56, tone: "success" },
  ],
};

export const crmExtras = {
  deals: [
    { name: "Acme Corporation", value: "$48,000", stage: "Negotiation", owner: "Sarah Chen", close: "Dec 12", probability: 72 },
    { name: "Northwind Traders", value: "$32,400", stage: "Proposal", owner: "Alex Morgan", close: "Dec 18", probability: 54 },
    { name: "Lumen Labs", value: "$18,400", stage: "Discovery", owner: "Lana Steiner", close: "Jan 08", probability: 32 },
    { name: "Orbit Systems", value: "$14,800", stage: "At risk", owner: "Jamie Park", close: "Dec 22", probability: 24 },
  ],
  health: [
    { label: "Healthy accounts", value: 68, tone: "success" },
    { label: "Needs attention", value: 22, tone: "warning" },
    { label: "At risk", value: 10, tone: "danger" },
  ],
  campaigns: [
    { name: "Q4 enterprise push", leads: 842, conversion: "8.4%", spend: "$12,400", tone: "primary" },
    { name: "Partner webinar", leads: 418, conversion: "12.1%", spend: "$4,800", tone: "violet" },
    { name: "Retargeting", leads: 1264, conversion: "3.8%", spend: "$6,200", tone: "aqua" },
  ],
};

export const projectExtras = {
  burndown: {
    labels: ["Day 1", "Day 3", "Day 5", "Day 7", "Day 9", "Day 11", "Day 13", "Day 15"],
    ideal: [120, 105, 90, 75, 60, 45, 30, 15],
    actual: [120, 112, 96, 88, 66, 54, 38, 21],
  },
  risks: [
    { title: "API contract freeze", project: "Nexora Platform", impact: "High", owner: "Taylor Reyes", tone: "danger" },
    { title: "Design QA capacity", project: "Mobile App v3", impact: "Medium", owner: "Jamie Park", tone: "warning" },
    { title: "Vendor delivery delay", project: "Data Warehouse", impact: "Medium", owner: "Alex Morgan", tone: "warning" },
  ],
  milestones: [
    { name: "Design system v2", date: "Dec 12", status: "On track", tone: "success" },
    { name: "Platform beta", date: "Dec 18", status: "At risk", tone: "warning" },
    { name: "Mobile release", date: "Dec 24", status: "On track", tone: "success" },
    { name: "Q1 planning", date: "Jan 06", status: "Planned", tone: "primary" },
  ],
  sprint: [
    { label: "Committed", value: 58, tone: "primary" },
    { label: "Completed", value: 42, tone: "success" },
    { label: "Carried over", value: 9, tone: "warning" },
    { label: "Blocked", value: 7, tone: "danger" },
  ],
};

export const portfolioExtras = {
  sectors: [
    { label: "Technology", weight: 38, change: "+2.8%", tone: "primary" },
    { label: "Financials", weight: 16, change: "+1.2%", tone: "violet" },
    { label: "Healthcare", weight: 14, change: "-0.4%", tone: "aqua" },
    { label: "Consumer", weight: 12, change: "+0.9%", tone: "amber" },
    { label: "Energy", weight: 8, change: "-1.1%", tone: "coral" },
    { label: "Other", weight: 12, change: "+0.3%", tone: "sky" },
  ],
  orders: [
    { id: "ORD-8841", side: "Buy", symbol: "NVDA", units: 40, price: "$138.44", total: "$5,537.60", status: "Filled", date: "Today, 10:24" },
    { id: "ORD-8840", side: "Sell", symbol: "AAPL", units: 20, price: "$214.28", total: "$4,285.60", status: "Filled", date: "Today, 09:42" },
    { id: "ORD-8839", side: "Buy", symbol: "VTI", units: 12, price: "$286.10", total: "$3,433.20", status: "Queued", date: "Dec 03, 15:18" },
    { id: "ORD-8838", side: "Buy", symbol: "BTC", units: 0.2, price: "$64,820", total: "$12,964.00", status: "Filled", date: "Dec 02, 11:06" },
  ],
  monthlyReturns: [2.4, -1.2, 3.8, 1.6, -0.8, 4.2, 2.1, 3.4, -2.2, 1.8, 2.6, 1.4],
  goals: [
    { name: "Retirement corpus", current: 1840000, target: 3200000, tone: "primary" },
    { name: "Property fund", current: 286000, target: 500000, tone: "violet" },
    { name: "Education fund", current: 96400, target: 180000, tone: "aqua" },
  ],
};

/* Finance module data — wallets, bank accounts, cards, loans (LOS/LMS) and UPI payments. */
export const wallets = [
  { id: "WAL-001", name: "Main Wallet", provider: "Nexora Pay", type: "Business", balance: 84240, change: "+4.2%", tone: "primary", lastSynced: "2 min ago" },
  { id: "WAL-002", name: "Expense Wallet", provider: "Nexora Pay", type: "Operating", balance: 12640, change: "-1.8%", tone: "violet", lastSynced: "5 min ago" },
  { id: "WAL-003", name: "Tax Reserve", provider: "Wise", type: "Savings", balance: 94800, change: "+0.6%", tone: "aqua", lastSynced: "12 min ago" },
  { id: "WAL-004", name: "Payroll Wallet", provider: "Nexora Pay", type: "Payroll", balance: 48620, change: "+9.4%", tone: "amber", lastSynced: "18 min ago" },
];

export const bankAccounts = [
  { id: "ACC-001", name: "Operating Account", bank: "Mercury", account: "•••• 4821", balance: 842400, change: "+4.2%", tone: "primary" },
  { id: "ACC-002", name: "Reserve Account", bank: "JPMorgan", account: "•••• 7712", balance: 486200, change: "+1.8%", tone: "violet" },
  { id: "ACC-003", name: "Payout Clearing", bank: "Stripe Treasury", account: "•••• 0934", balance: 128640, change: "+9.4%", tone: "aqua" },
  { id: "ACC-004", name: "Tax Reserve", bank: "Wise", account: "•••• 1109", balance: 39240, change: "+0.6%", tone: "amber" },
];

export const cards = [
  { id: "CRD-001", name: "Corporate Visa", last4: "4242", holder: "Nexora Inc.", type: "Corporate", network: "Visa", limit: 50000, spent: 18420, available: 31580, status: "Active", tone: "violet" },
  { id: "CRD-002", name: "Ops Mastercard", last4: "8841", holder: "Jamie Park", type: "Business", network: "Mastercard", limit: 25000, spent: 9260, available: 15740, status: "Active", tone: "aqua" },
  { id: "CRD-003", name: "Virtual Visa", last4: "1009", holder: "Finance Team", type: "Virtual", network: "Visa", limit: 10000, spent: 2140, available: 7860, status: "Active", tone: "primary" },
  { id: "CRD-004", name: "Travel RuPay", last4: "7720", holder: "Demi Wilkinson", type: "Prepaid", network: "RuPay", limit: 5000, spent: 3200, available: 1800, status: "Blocked", tone: "coral" },
  { id: "CRD-005", name: "Business Amex", last4: "3005", holder: "Alex Morgan", type: "Business", network: "Amex", limit: 40000, spent: 12400, available: 27600, status: "Active", tone: "amber" },
];

export const loans = [
  { id: "LON-001", applicant: "Acme Corporation", type: "Term Loan", amount: 250000, status: "Approved", stage: "Disbursed", interest: "10.5%", tenure: "24 months", emi: 11600, tone: "success" },
  { id: "LON-002", applicant: "Northwind Traders", type: "Working Capital", amount: 120000, status: "Pending", stage: "Underwriting", interest: "11.2%", tenure: "18 months", emi: 6950, tone: "warning" },
  { id: "LON-003", applicant: "Lumen Labs", type: "Equipment Loan", amount: 85000, status: "In Review", stage: "Document Verification", interest: "9.8%", tenure: "36 months", emi: 2740, tone: "info" },
  { id: "LON-004", applicant: "Orbit Systems", type: "Line of Credit", amount: 150000, status: "Active", stage: "Repayment", interest: "12.0%", tenure: "60 months", emi: 3340, tone: "primary" },
];

export const upiPayments = [
  { id: "UPI-001", customer: "Ravi Sharma", vpa: "ravi@okhdfcbank", amount: 2400, method: "GPay", status: "Completed", date: "Dec 04, 2026", time: "09:42", tone: "success" },
  { id: "UPI-002", customer: "Priya Mehta", vpa: "priya@ybl", amount: 1850, method: "PhonePe", status: "Completed", date: "Dec 04, 2026", time: "09:28", tone: "success" },
  { id: "UPI-003", customer: "Amit Singh", vpa: "amit@axisbank", amount: 5600, method: "GPay", status: "Pending", date: "Dec 04, 2026", time: "09:14", tone: "warning" },
  { id: "UPI-004", customer: "Sneha Reddy", vpa: "sneha@icici", amount: 3200, method: "PhonePe", status: "Failed", date: "Dec 03, 2026", time: "18:56", tone: "danger" },
  { id: "UPI-005", customer: "Kiran Patel", vpa: "kiran@sbi", amount: 7200, method: "GPay", status: "Completed", date: "Dec 03, 2026", time: "16:40", tone: "success" },
  { id: "UPI-006", customer: "Anjali Verma", vpa: "anjali@paytm", amount: 1500, method: "PhonePe", status: "Completed", date: "Dec 03, 2026", time: "14:22", tone: "success" },
];

