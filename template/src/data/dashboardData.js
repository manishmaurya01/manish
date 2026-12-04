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
