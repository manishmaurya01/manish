/* Shared fictional demo data for admin pages. */

export const users = [
  { id: "USR-001", name: "Olivia Rhye", email: "olivia@nexora.io", role: "Admin", team: "Product", status: "Active", lastActive: "2 min ago", joined: "Jan 12, 2025", tone: 1 },
  { id: "USR-002", name: "Phoenix Baker", email: "phoenix@nexora.io", role: "Editor", team: "Design", status: "Active", lastActive: "18 min ago", joined: "Feb 03, 2025", tone: 2 },
  { id: "USR-003", name: "Lana Steiner", email: "lana@nexora.io", role: "Manager", team: "Growth", status: "Active", lastActive: "1 hour ago", joined: "Mar 21, 2025", tone: 3 },
  { id: "USR-004", name: "Demi Wilkinson", email: "demi@nexora.io", role: "Viewer", team: "Finance", status: "Invited", lastActive: "—", joined: "Apr 08, 2025", tone: 4 },
  { id: "USR-005", name: "Candice Wu", email: "candice@nexora.io", role: "Editor", team: "Engineering", status: "Active", lastActive: "3 hours ago", joined: "May 19, 2025", tone: 5 },
  { id: "USR-006", name: "Natali Craig", email: "natali@nexora.io", role: "Manager", team: "Marketing", status: "Suspended", lastActive: "6 days ago", joined: "Jun 02, 2025", tone: 6 },
  { id: "USR-007", name: "Drew Cano", email: "drew@nexora.io", role: "Editor", team: "Product", status: "Active", lastActive: "Yesterday", joined: "Jul 14, 2025", tone: 1 },
  { id: "USR-008", name: "Andi Lane", email: "andi@nexora.io", role: "Viewer", team: "Support", status: "Active", lastActive: "2 days ago", joined: "Aug 23, 2025", tone: 2 },
  { id: "USR-009", name: "Kiran Patel", email: "kiran@nexora.io", role: "Manager", team: "Sales", status: "Active", lastActive: "4 hours ago", joined: "Sep 05, 2025", tone: 3 },
  { id: "USR-010", name: "Sienna Lowe", email: "sienna@nexora.io", role: "Editor", team: "Design", status: "Active", lastActive: "5 hours ago", joined: "Sep 29, 2025", tone: 4 },
  { id: "USR-011", name: "Marcus Reid", email: "marcus@nexora.io", role: "Viewer", team: "Finance", status: "Invited", lastActive: "—", joined: "Oct 11, 2025", tone: 5 },
  { id: "USR-012", name: "Elena Rossi", email: "elena@nexora.io", role: "Admin", team: "Engineering", status: "Active", lastActive: "12 min ago", joined: "Nov 02, 2025", tone: 6 },
];

export const contacts = [
  { id: 1, name: "Olivia Rhye", email: "olivia@acme.com", phone: "+1 (555) 018-2420", company: "Acme Corporation", role: "VP of Product", status: "Customer", tone: 1 },
  { id: 2, name: "Phoenix Baker", email: "phoenix@northwind.com", phone: "+1 (555) 014-8841", company: "Northwind Traders", role: "Engineering Lead", status: "Customer", tone: 2 },
  { id: 3, name: "Lana Steiner", email: "lana@lumenlabs.com", phone: "+1 (555) 019-2205", company: "Lumen Labs", role: "Founder", status: "Lead", tone: 3 },
  { id: 4, name: "Demi Wilkinson", email: "demi@orbitsys.com", phone: "+1 (555) 012-7720", company: "Orbit Systems", role: "CTO", status: "Customer", tone: 4 },
  { id: 5, name: "Candice Wu", email: "candice@heliostudio.com", phone: "+1 (555) 017-3018", company: "Helio Studio", role: "Design Director", status: "Partner", tone: 5 },
  { id: 6, name: "Natali Craig", email: "natali@brightpath.com", phone: "+1 (555) 011-6092", company: "BrightPath", role: "Marketing Lead", status: "Lead", tone: 6 },
  { id: 7, name: "Drew Cano", email: "drew@vertex.io", phone: "+1 (555) 016-4488", company: "Vertex IO", role: "Product Manager", status: "Customer", tone: 1 },
  { id: 8, name: "Andi Lane", email: "andi@fable.co", phone: "+1 (555) 013-9921", company: "Fable Co", role: "Operations", status: "Prospect", tone: 2 },
  { id: 9, name: "Kiran Patel", email: "kiran@solis.com", phone: "+1 (555) 015-7733", company: "Solis", role: "CEO", status: "Customer", tone: 3 },
  { id: 10, name: "Sienna Lowe", email: "sienna@monogram.io", phone: "+1 (555) 010-5577", company: "Monogram", role: "Brand Lead", status: "Partner", tone: 4 },
];

export const products = [
  { id: "PRD-101", name: "Orbit Wireless Headphones", sku: "ORB-101", category: "Electronics", price: 149, stock: 128, sold: 842, status: "Active", rating: 4.8, tone: 1 },
  { id: "PRD-102", name: "Aero Runner Sneakers", sku: "AER-204", category: "Fashion", price: 119, stock: 84, sold: 716, status: "Active", rating: 4.7, tone: 2 },
  { id: "PRD-103", name: "Lumen Desk Lamp", sku: "LUM-330", category: "Home", price: 64, stock: 46, sold: 592, status: "Active", rating: 4.6, tone: 3 },
  { id: "PRD-104", name: "Terra Ceramic Mug", sku: "TER-118", category: "Home", price: 28, stock: 210, sold: 481, status: "Active", rating: 4.5, tone: 4 },
  { id: "PRD-105", name: "Pulse Smart Watch", sku: "PLS-402", category: "Electronics", price: 219, stock: 8, sold: 364, status: "Low stock", rating: 4.9, tone: 5 },
  { id: "PRD-106", name: "Nimbus Backpack", sku: "NIM-221", category: "Fashion", price: 89, stock: 0, sold: 342, status: "Out of stock", rating: 4.4, tone: 6 },
  { id: "PRD-107", name: "Solstice Sunglasses", sku: "SOL-552", category: "Fashion", price: 129, stock: 64, sold: 298, status: "Active", rating: 4.6, tone: 1 },
  { id: "PRD-108", name: "Halo Ring Light", sku: "HAL-880", category: "Electronics", price: 74, stock: 112, sold: 276, status: "Active", rating: 4.3, tone: 2 },
  { id: "PRD-109", name: "Drift Water Bottle", sku: "DRF-145", category: "Sports", price: 34, stock: 18, sold: 254, status: "Low stock", rating: 4.7, tone: 3 },
  { id: "PRD-110", name: "Cove Throw Blanket", sku: "COV-310", category: "Home", price: 58, stock: 96, sold: 221, status: "Active", rating: 4.5, tone: 4 },
  { id: "PRD-111", name: "Ember Scented Candle", sku: "EMB-072", category: "Beauty", price: 24, stock: 156, sold: 198, status: "Draft", rating: 4.2, tone: 5 },
  { id: "PRD-112", name: "Flux Mechanical Keyboard", sku: "FLX-660", category: "Electronics", price: 179, stock: 42, sold: 174, status: "Active", rating: 4.9, tone: 6 },
];

export const orders = [
  { id: "#ORD-7291", customer: "Olivia Rhye", email: "olivia@acme.com", date: "Dec 04, 2026", total: 248, items: 2, payment: "Paid", status: "Processing", channel: "Web", tone: 1 },
  { id: "#ORD-7290", customer: "Phoenix Baker", email: "phoenix@northwind.com", date: "Dec 04, 2026", total: 119, items: 1, payment: "Paid", status: "Shipped", channel: "Mobile", tone: 2 },
  { id: "#ORD-7289", customer: "Lana Steiner", email: "lana@lumenlabs.com", date: "Dec 04, 2026", total: 64, items: 1, payment: "Pending", status: "Pending", channel: "Web", tone: 3 },
  { id: "#ORD-7288", customer: "Demi Wilkinson", email: "demi@orbitsys.com", date: "Dec 03, 2026", total: 218, items: 3, payment: "Paid", status: "Delivered", channel: "Web", tone: 4 },
  { id: "#ORD-7287", customer: "Candice Wu", email: "candice@heliostudio.com", date: "Dec 03, 2026", total: 428, items: 4, payment: "Refunded", status: "Cancelled", channel: "Marketplace", tone: 5 },
  { id: "#ORD-7286", customer: "Natali Craig", email: "natali@brightpath.com", date: "Dec 03, 2026", total: 149, items: 1, payment: "Paid", status: "Delivered", channel: "Mobile", tone: 6 },
  { id: "#ORD-7285", customer: "Drew Cano", email: "drew@vertex.io", date: "Dec 02, 2026", total: 312, items: 2, payment: "Paid", status: "Shipped", channel: "Web", tone: 1 },
  { id: "#ORD-7284", customer: "Andi Lane", email: "andi@fable.co", date: "Dec 02, 2026", total: 89, items: 1, payment: "Paid", status: "Processing", channel: "Web", tone: 2 },
  { id: "#ORD-7283", customer: "Kiran Patel", email: "kiran@solis.com", date: "Dec 01, 2026", total: 398, items: 3, payment: "Paid", status: "Delivered", channel: "Marketplace", tone: 3 },
  { id: "#ORD-7282", customer: "Sienna Lowe", email: "sienna@monogram.io", date: "Dec 01, 2026", total: 58, items: 1, payment: "Pending", status: "Pending", channel: "Mobile", tone: 4 },
];

export const customers = [
  { id: "CUS-001", name: "Olivia Rhye", email: "olivia@acme.com", orders: 24, spent: 4820, status: "VIP", joined: "Jan 2025", tone: 1 },
  { id: "CUS-002", name: "Phoenix Baker", email: "phoenix@northwind.com", orders: 18, spent: 3210, status: "Active", joined: "Feb 2025", tone: 2 },
  { id: "CUS-003", name: "Lana Steiner", email: "lana@lumenlabs.com", orders: 15, spent: 2740, status: "Active", joined: "Mar 2025", tone: 3 },
  { id: "CUS-004", name: "Demi Wilkinson", email: "demi@orbitsys.com", orders: 12, spent: 1980, status: "Active", joined: "Mar 2025", tone: 4 },
  { id: "CUS-005", name: "Candice Wu", email: "candice@heliostudio.com", orders: 9, spent: 1640, status: "At risk", joined: "Apr 2025", tone: 5 },
  { id: "CUS-006", name: "Natali Craig", email: "natali@brightpath.com", orders: 8, spent: 1320, status: "Active", joined: "May 2025", tone: 6 },
  { id: "CUS-007", name: "Drew Cano", email: "drew@vertex.io", orders: 7, spent: 980, status: "Active", joined: "Jun 2025", tone: 1 },
  { id: "CUS-008", name: "Andi Lane", email: "andi@fable.co", orders: 5, spent: 620, status: "New", joined: "Aug 2025", tone: 2 },
  { id: "CUS-009", name: "Kiran Patel", email: "kiran@solis.com", orders: 21, spent: 3980, status: "VIP", joined: "Sep 2025", tone: 3 },
  { id: "CUS-010", name: "Sienna Lowe", email: "sienna@monogram.io", orders: 4, spent: 480, status: "New", joined: "Nov 2025", tone: 4 },
];

export const invoices = [
  { id: "INV-2051", client: "Acme Corporation", issued: "Dec 01, 2026", due: "Dec 15, 2026", amount: 12400, status: "Paid" },
  { id: "INV-2050", client: "Northwind Traders", issued: "Dec 01, 2026", due: "Dec 16, 2026", amount: 8600, status: "Pending" },
  { id: "INV-2049", client: "Lumen Labs", issued: "Nov 28, 2026", due: "Dec 12, 2026", amount: 4200, status: "Paid" },
  { id: "INV-2048", client: "Orbit Systems", issued: "Nov 26, 2026", due: "Dec 10, 2026", amount: 5600, status: "Overdue" },
  { id: "INV-2047", client: "Helio Studio", issued: "Nov 24, 2026", due: "Dec 08, 2026", amount: 3200, status: "Paid" },
  { id: "INV-2046", client: "BrightPath", issued: "Nov 22, 2026", due: "Dec 06, 2026", amount: 2400, status: "Pending" },
  { id: "INV-2045", client: "Vertex IO", issued: "Nov 20, 2026", due: "Dec 04, 2026", amount: 6800, status: "Overdue" },
  { id: "INV-2044", client: "Solis", issued: "Nov 18, 2026", due: "Dec 02, 2026", amount: 9400, status: "Paid" },
];

export const transactions = [
  { id: "TXN-9021", name: "Acme Corporation", category: "Client payment", amount: 12400, type: "Income", status: "Completed", date: "Dec 04, 2026", method: "Bank transfer" },
  { id: "TXN-9020", name: "AWS Cloud Services", category: "Software", amount: 3840, type: "Expense", status: "Completed", date: "Dec 04, 2026", method: "Corporate card" },
  { id: "TXN-9019", name: "Payroll — November", category: "Payroll", amount: 28600, type: "Expense", status: "Pending", date: "Dec 03, 2026", method: "Bank transfer" },
  { id: "TXN-9018", name: "Northwind Traders", category: "Client payment", amount: 8600, type: "Income", status: "Completed", date: "Dec 03, 2026", method: "ACH" },
  { id: "TXN-9017", name: "Figma Enterprise", category: "Software", amount: 720, type: "Expense", status: "Completed", date: "Dec 02, 2026", method: "Corporate card" },
  { id: "TXN-9016", name: "Lumen Labs", category: "Client payment", amount: 4200, type: "Income", status: "Completed", date: "Dec 02, 2026", method: "Stripe" },
  { id: "TXN-9015", name: "Quarterly tax", category: "Tax", amount: 9800, type: "Expense", status: "Pending", date: "Dec 01, 2026", method: "Bank transfer" },
  { id: "TXN-9014", name: "Orbit Systems", category: "Client payment", amount: 5600, type: "Income", status: "Completed", date: "Nov 30, 2026", method: "Bank transfer" },
  { id: "TXN-9013", name: "Google Workspace", category: "Software", amount: 420, type: "Expense", status: "Completed", date: "Nov 30, 2026", method: "Corporate card" },
  { id: "TXN-9012", name: "Helio Studio", category: "Client payment", amount: 3200, type: "Income", status: "Refunded", date: "Nov 29, 2026", method: "Stripe" },
  { id: "TXN-9011", name: "Office supplies", category: "Operations", amount: 860, type: "Expense", status: "Completed", date: "Nov 28, 2026", method: "Corporate card" },
  { id: "TXN-9010", name: "Solis", category: "Client payment", amount: 9400, type: "Income", status: "Completed", date: "Nov 27, 2026", method: "ACH" },
];

export const expenses = [
  { id: "EXP-311", name: "AWS Cloud Services", category: "Software", amount: 3840, date: "Dec 04, 2026", status: "Approved", submittedBy: "Alex Morgan", tone: 1 },
  { id: "EXP-310", name: "Payroll — November", category: "Payroll", amount: 28600, date: "Dec 03, 2026", status: "Pending", submittedBy: "Finance", tone: 2 },
  { id: "EXP-309", name: "Figma Enterprise", category: "Software", amount: 720, date: "Dec 02, 2026", status: "Approved", submittedBy: "Sarah Chen", tone: 3 },
  { id: "EXP-308", name: "Quarterly tax", category: "Tax", amount: 9800, date: "Dec 01, 2026", status: "Pending", submittedBy: "Finance", tone: 4 },
  { id: "EXP-307", name: "Google Workspace", category: "Software", amount: 420, date: "Nov 30, 2026", status: "Approved", submittedBy: "Jamie Park", tone: 5 },
  { id: "EXP-306", name: "Office supplies", category: "Operations", amount: 860, date: "Nov 28, 2026", status: "Approved", submittedBy: "Taylor Reyes", tone: 6 },
  { id: "EXP-305", name: "Team dinner", category: "Travel", amount: 640, date: "Nov 26, 2026", status: "Rejected", submittedBy: "Drew Cano", tone: 1 },
  { id: "EXP-304", name: "LinkedIn Ads", category: "Marketing", amount: 2400, date: "Nov 24, 2026", status: "Approved", submittedBy: "Natali Craig", tone: 2 },
];

export const payments = [
  { id: "PAY-801", reference: "INV-2051", customer: "Acme Corporation", amount: 12400, method: "Bank transfer", date: "Dec 04, 2026", status: "Completed" },
  { id: "PAY-800", reference: "INV-2049", customer: "Lumen Labs", amount: 4200, method: "Stripe", date: "Dec 03, 2026", status: "Completed" },
  { id: "PAY-799", reference: "INV-2047", customer: "Helio Studio", amount: 3200, method: "PayPal", date: "Dec 02, 2026", status: "Completed" },
  { id: "PAY-798", reference: "INV-2050", customer: "Northwind Traders", amount: 8600, method: "ACH", date: "Dec 01, 2026", status: "Processing" },
  { id: "PAY-797", reference: "INV-2044", customer: "Solis", amount: 9400, method: "Bank transfer", date: "Nov 30, 2026", status: "Completed" },
  { id: "PAY-796", reference: "INV-2046", customer: "BrightPath", amount: 2400, method: "Card", date: "Nov 28, 2026", status: "Failed" },
  { id: "PAY-795", reference: "INV-2045", customer: "Vertex IO", amount: 6800, method: "Bank transfer", date: "Nov 27, 2026", status: "Pending" },
  { id: "PAY-794", reference: "INV-2048", customer: "Orbit Systems", amount: 5600, method: "Stripe", date: "Nov 26, 2026", status: "Refunded" },
];

export const projects = [
  { id: "PRJ-01", name: "Nexora Platform", client: "Internal", progress: 82, status: "Active", team: ["Sarah Chen", "Alex Morgan", "Jamie Park"], due: "Dec 18, 2026", budget: 120000, tone: 1, description: "Core admin platform, design system and billing infrastructure." },
  { id: "PRJ-02", name: "Mobile App v3", client: "Internal", progress: 64, status: "Active", team: ["Taylor Reyes", "Drew Cano"], due: "Dec 24, 2026", budget: 86000, tone: 2, description: "Cross-platform mobile experience for customers and partners." },
  { id: "PRJ-03", name: "Design System", client: "Internal", progress: 91, status: "Active", team: ["Sarah Chen", "Sienna Lowe"], due: "Dec 12, 2026", budget: 42000, tone: 3, description: "Unified component library, tokens and accessibility foundations." },
  { id: "PRJ-04", name: "Marketing Site", client: "Internal", progress: 46, status: "On hold", team: ["Natali Craig", "Andi Lane"], due: "Jan 08, 2027", budget: 36000, tone: 4, description: "Public website refresh with product storytelling and pricing." },
  { id: "PRJ-05", name: "Data Warehouse", client: "Internal", progress: 72, status: "Active", team: ["Jamie Park", "Kiran Patel"], due: "Dec 30, 2026", budget: 96000, tone: 5, description: "Central analytics warehouse and reporting pipelines." },
  { id: "PRJ-06", name: "Acme Integration", client: "Acme Corporation", progress: 58, status: "Active", team: ["Alex Morgan", "Olivia Rhye"], due: "Jan 15, 2027", budget: 72000, tone: 6, description: "Custom SSO, audit logs and enterprise onboarding flows." },
  { id: "PRJ-07", name: "Billing Revamp", client: "Internal", progress: 100, status: "Completed", team: ["Jamie Park", "Sienna Lowe"], due: "Nov 28, 2026", budget: 54000, tone: 1, description: "Usage-based billing, invoices and subscription management." },
  { id: "PRJ-08", name: "Partner Portal", client: "Northwind Traders", progress: 24, status: "Planning", team: ["Drew Cano", "Taylor Reyes"], due: "Feb 02, 2027", budget: 48000, tone: 2, description: "Self-service partner portal with deal registration." },
];

export const team = [
  { id: 1, name: "Sarah Chen", role: "Product Designer", email: "sarah@nexora.io", projects: 4, tasks: 18, status: "Active", tone: 1 },
  { id: 2, name: "Alex Morgan", role: "Frontend Engineer", email: "alex@nexora.io", projects: 3, tasks: 24, status: "Active", tone: 2 },
  { id: 3, name: "Jamie Park", role: "Backend Engineer", email: "jamie@nexora.io", projects: 5, tasks: 21, status: "Active", tone: 3 },
  { id: 4, name: "Taylor Reyes", role: "QA Engineer", email: "taylor@nexora.io", projects: 3, tasks: 15, status: "Away", tone: 4 },
  { id: 5, name: "Drew Cano", role: "Product Manager", email: "drew@nexora.io", projects: 6, tasks: 12, status: "Active", tone: 5 },
  { id: 6, name: "Sienna Lowe", role: "Design Lead", email: "sienna@nexora.io", projects: 2, tasks: 9, status: "Active", tone: 6 },
  { id: 7, name: "Kiran Patel", role: "Data Engineer", email: "kiran@nexora.io", projects: 4, tasks: 17, status: "Active", tone: 1 },
  { id: 8, name: "Natali Craig", role: "Marketing Lead", email: "natali@nexora.io", projects: 2, tasks: 8, status: "Offline", tone: 2 },
];

export const tickets = [
  { id: "TCK-1204", subject: "Billing portal shows incorrect invoice total", requester: "Olivia Rhye", priority: "High", status: "Open", category: "Billing", updated: "12 min ago", assignee: "Jamie Park", tone: 1 },
  { id: "TCK-1203", subject: "Unable to invite new team members", requester: "Phoenix Baker", priority: "Urgent", status: "In progress", category: "Access", updated: "34 min ago", assignee: "Alex Morgan", tone: 2 },
  { id: "TCK-1202", subject: "Export to CSV is missing archived rows", requester: "Lana Steiner", priority: "Medium", status: "Open", category: "Reports", updated: "1 hour ago", assignee: "Taylor Reyes", tone: 3 },
  { id: "TCK-1201", subject: "Dark mode contrast issue on charts", requester: "Demi Wilkinson", priority: "Low", status: "Resolved", category: "UI", updated: "2 hours ago", assignee: "Sienna Lowe", tone: 4 },
  { id: "TCK-1200", subject: "API rate limit increase request", requester: "Candice Wu", priority: "High", status: "Waiting", category: "API", updated: "3 hours ago", assignee: "Jamie Park", tone: 5 },
  { id: "TCK-1199", subject: "Password reset email not arriving", requester: "Natali Craig", priority: "Urgent", status: "Resolved", category: "Access", updated: "5 hours ago", assignee: "Alex Morgan", tone: 6 },
  { id: "TCK-1198", subject: "Feature request: saved filters", requester: "Drew Cano", priority: "Low", status: "Open", category: "Feature", updated: "Yesterday", assignee: "Drew Cano", tone: 1 },
  { id: "TCK-1197", subject: "Webhook retries are not firing", requester: "Kiran Patel", priority: "High", status: "In progress", category: "API", updated: "Yesterday", assignee: "Jamie Park", tone: 2 },
  { id: "TCK-1196", subject: "Dashboard widgets overlap on mobile", requester: "Sienna Lowe", priority: "Medium", status: "Open", category: "UI", updated: "2 days ago", assignee: "Taylor Reyes", tone: 3 },
];

export const emails = [
  { id: 1, from: "Olivia Rhye", email: "olivia@acme.com", subject: "Q1 partnership proposal", preview: "Hi team, attaching the revised scope and commercial terms for the upcoming quarter…", time: "9:42 AM", unread: true, starred: true, labels: ["Work"], tone: 1 },
  { id: 2, from: "Figma", email: "updates@figma.com", subject: "Your weekly design digest", preview: "5 new comments across 3 projects and a summary of files shared with you.", time: "8:15 AM", unread: true, starred: false, labels: ["Updates"], tone: 2 },
  { id: 3, from: "Phoenix Baker", email: "phoenix@northwind.com", subject: "Re: Enterprise onboarding timeline", preview: "The SSO configuration is ready for review. Could we move the kickoff to Thursday?", time: "Yesterday", unread: false, starred: true, labels: ["Work"], tone: 3 },
  { id: 4, from: "Stripe", email: "receipts@stripe.com", subject: "Payment received — $12,400.00", preview: "Acme Corporation paid invoice INV-2051. View the full receipt in your dashboard.", time: "Yesterday", unread: false, starred: false, labels: ["Finance"], tone: 4 },
  { id: 5, from: "Lana Steiner", email: "lana@lumenlabs.com", subject: "Feedback on the new analytics view", preview: "The new filters are a huge improvement. A couple of notes on the export flow…", time: "Dec 02", unread: false, starred: false, labels: ["Product"], tone: 5 },
  { id: 6, from: "Linear", email: "notifications@linear.app", subject: "Sprint 24 summary", preview: "18 issues completed, 6 moved to next sprint, 2 blocked by dependencies.", time: "Dec 02", unread: false, starred: false, labels: ["Updates"], tone: 6 },
  { id: 7, from: "Demi Wilkinson", email: "demi@orbitsys.com", subject: "Contract renewal questions", preview: "We're reviewing the renewal and have a few questions about the enterprise tier.", time: "Dec 01", unread: false, starred: true, labels: ["Work"], tone: 1 },
  { id: 8, from: "Nexora Billing", email: "billing@nexora.io", subject: "Your invoice for November is ready", preview: "Invoice INV-2052 for your team subscription is now available to download.", time: "Nov 30", unread: false, starred: false, labels: ["Finance"], tone: 2 },
];

export const files = [
  { id: 1, name: "Brand guidelines 2026", type: "folder", size: "—", modified: "Dec 04, 2026", owner: "Sienna Lowe", shared: true },
  { id: 2, name: "Product roadmap.pdf", type: "pdf", size: "2.4 MB", modified: "Dec 03, 2026", owner: "Drew Cano", shared: true },
  { id: 3, name: "Dashboard exports", type: "folder", size: "—", modified: "Dec 03, 2026", owner: "Kiran Patel", shared: false },
  { id: 4, name: "Q4 financial report.xlsx", type: "sheet", size: "1.8 MB", modified: "Dec 02, 2026", owner: "Finance", shared: true },
  { id: 5, name: "Homepage hero.png", type: "image", size: "4.2 MB", modified: "Dec 02, 2026", owner: "Sienna Lowe", shared: false },
  { id: 6, name: "Onboarding flow.fig", type: "design", size: "18.6 MB", modified: "Dec 01, 2026", owner: "Sarah Chen", shared: true },
  { id: 7, name: "Customer interviews", type: "folder", size: "—", modified: "Nov 30, 2026", owner: "Natali Craig", shared: false },
  { id: 8, name: "Sprint 24 notes.docx", type: "doc", size: "640 KB", modified: "Nov 29, 2026", owner: "Drew Cano", shared: true },
  { id: 9, name: "API schema.json", type: "code", size: "212 KB", modified: "Nov 28, 2026", owner: "Jamie Park", shared: false },
  { id: 10, name: "Team offsite.mp4", type: "video", size: "128 MB", modified: "Nov 26, 2026", owner: "Natali Craig", shared: true },
];

export const notes = [
  { id: 1, title: "Q1 product priorities", body: "Ship the new analytics workspace, improve onboarding completion, and launch usage-based billing.", date: "Dec 04, 2026", category: "Planning", color: "primary" },
  { id: 2, title: "Design review notes", body: "Tighten spacing in the data table toolbar. Test the new accent palette against dark surfaces.", date: "Dec 03, 2026", category: "Design", color: "violet" },
  { id: 3, title: "Customer call — Acme", body: "They need SSO, audit logs and a dedicated success manager before expanding to 400 seats.", date: "Dec 02, 2026", category: "Sales", color: "aqua" },
  { id: 4, title: "Sprint 24 retro", body: "Velocity improved 14%. Main blocker was API contract changes landing late.", date: "Dec 01, 2026", category: "Engineering", color: "amber" },
  { id: 5, title: "Content calendar", body: "Publish the dashboard customization guide and record a 3-minute product walkthrough.", date: "Nov 30, 2026", category: "Marketing", color: "coral" },
  { id: 6, title: "Hiring plan", body: "Two frontend engineers, one product designer and a developer advocate for Q1.", date: "Nov 28, 2026", category: "People", color: "primary" },
];

export const todos = [
  { id: 1, text: "Review Q1 product roadmap with leadership", done: false, priority: "High", due: "Today" },
  { id: 2, text: "Publish the theme customization guide", done: false, priority: "Medium", due: "Tomorrow" },
  { id: 3, text: "Approve November expense reports", done: true, priority: "High", due: "Dec 03" },
  { id: 4, text: "Prepare demo environment for Acme", done: false, priority: "High", due: "Dec 05" },
  { id: 5, text: "Update component documentation", done: false, priority: "Low", due: "Dec 06" },
  { id: 6, text: "Schedule sprint 25 planning", done: true, priority: "Medium", due: "Dec 02" },
  { id: 7, text: "Interview frontend candidate", done: false, priority: "Medium", due: "Dec 07" },
  { id: 8, text: "Refresh landing page screenshots", done: false, priority: "Low", due: "Dec 09" },
];

export const kanban = [
  {
    id: "todo",
    title: "To do",
    tone: "info",
    tasks: [
      { id: "K-1", title: "Draft Q1 analytics roadmap", tag: "Planning", priority: "High", assignee: "Drew Cano", due: "Dec 06", comments: 4 },
      { id: "K-2", title: "Audit onboarding email sequence", tag: "Marketing", priority: "Medium", assignee: "Natali Craig", due: "Dec 08", comments: 2 },
      { id: "K-3", title: "Define usage-based billing rules", tag: "Billing", priority: "High", assignee: "Jamie Park", due: "Dec 09", comments: 6 },
    ],
  },
  {
    id: "progress",
    title: "In progress",
    tone: "warning",
    tasks: [
      { id: "K-4", title: "Build dashboard customization panel", tag: "Frontend", priority: "High", assignee: "Alex Morgan", due: "Dec 05", comments: 8 },
      { id: "K-5", title: "Design empty states for tables", tag: "Design", priority: "Medium", assignee: "Sarah Chen", due: "Dec 06", comments: 3 },
      { id: "K-6", title: "Migrate reports to warehouse API", tag: "Backend", priority: "High", assignee: "Kiran Patel", due: "Dec 07", comments: 5 },
    ],
  },
  {
    id: "review",
    title: "In review",
    tone: "violet",
    tasks: [
      { id: "K-7", title: "Command menu accessibility pass", tag: "Frontend", priority: "Medium", assignee: "Taylor Reyes", due: "Today", comments: 2 },
      { id: "K-8", title: "Partner portal wireframes", tag: "Design", priority: "Low", assignee: "Sienna Lowe", due: "Dec 05", comments: 4 },
    ],
  },
  {
    id: "done",
    title: "Completed",
    tone: "success",
    tasks: [
      { id: "K-9", title: "Ship invoice PDF templates", tag: "Billing", priority: "High", assignee: "Jamie Park", due: "Dec 01", comments: 7 },
      { id: "K-10", title: "Publish dark mode palette", tag: "Design", priority: "Medium", assignee: "Sienna Lowe", due: "Nov 29", comments: 3 },
    ],
  },
];

export const chatContacts = [
  { id: 1, name: "Sarah Chen", role: "Product Designer", status: "online", tone: 1, unread: 0, last: "The new tokens are ready for review." },
  { id: 2, name: "Alex Morgan", role: "Frontend Engineer", status: "online", tone: 2, unread: 2, last: "Pushed the chart refactor to main." },
  { id: 3, name: "Jamie Park", role: "Backend Engineer", status: "busy", tone: 3, unread: 0, last: "API contract is in the shared doc." },
  { id: 4, name: "Taylor Reyes", role: "QA Engineer", status: "offline", tone: 4, unread: 0, last: "Found two edge cases in export." },
  { id: 5, name: "Drew Cano", role: "Product Manager", status: "online", tone: 5, unread: 1, last: "Can we move standup to 10?" },
];

export const chatMessages = [
  { id: 1, from: "them", text: "Hey! I've updated the theme tokens for the new dashboard layouts.", time: "9:24 AM" },
  { id: 2, from: "me", text: "Nice — did you include the dark surface variants as well?", time: "9:26 AM" },
  { id: 3, from: "them", text: "Yes. The elevated surface now uses navy instead of pure black, and chart grids have their own token.", time: "9:27 AM" },
  { id: 4, from: "me", text: "That should make the finance charts much easier to read. Can you share the Figma link?", time: "9:29 AM" },
  { id: 5, from: "them", text: "The new tokens are ready for review. I also added a compact density option.", time: "9:31 AM" },
];

export const notifications = [
  { id: 1, title: "Payment received", detail: "Acme Corporation paid invoice INV-2051 — $12,400.", time: "12 min ago", type: "success", read: false },
  { id: 2, title: "New team member", detail: "Elena Rossi accepted the invitation to Engineering.", time: "46 min ago", type: "info", read: false },
  { id: 3, title: "Low stock alert", detail: "Pulse Smart Watch has only 8 units remaining.", time: "2 hours ago", type: "warning", read: false },
  { id: 4, title: "Sprint completed", detail: "Design System sprint 24 reached 91% completion.", time: "4 hours ago", type: "success", read: true },
  { id: 5, title: "Invoice overdue", detail: "Invoice INV-2048 for Orbit Systems is now overdue.", time: "Yesterday", type: "danger", read: true },
  { id: 6, title: "New comment", detail: "Alex Morgan mentioned you in checkout flow QA.", time: "Yesterday", type: "info", read: true },
  { id: 7, title: "Weekly report ready", detail: "Your analytics digest for week 49 is available.", time: "2 days ago", type: "info", read: true },
  { id: 8, title: "Backup completed", detail: "Nightly workspace backup finished successfully.", time: "2 days ago", type: "success", read: true },
];

export const faqs = [
  { q: "What is included in the NEXORA template?", a: "NEXORA includes five dashboards, a complete admin shell, application pages, user, ecommerce, finance and project modules, a UI component library, authentication screens, utility pages and a marketing landing page. Every screen is built with React and plain CSS." },
  { q: "Which technologies are used?", a: "React 19, Vite, React Router, Chart.js with react-chartjs-2, Lucide icons, React Hook Form and Zod. State is handled with React context and local component state — no Redux required." },
  { q: "Is the template responsive?", a: "Yes. Layouts are tested for desktop, laptop, tablet and mobile widths. The sidebar becomes a mobile drawer, grids collapse and data tables scroll horizontally." },
  { q: "Can I customize the theme?", a: "Absolutely. A live theme customizer supports light, dark and system modes, six accent colours, sidebar position, collapsed navigation, fluid or boxed layouts and three font scales. Settings persist in localStorage." },
  { q: "Is documentation included?", a: "The repository includes a README covering installation, structure, theming, routing, charts, demo data and deployment, plus component usage examples." },
  { q: "Are updates included?", a: "The demo pricing section includes a placeholder update policy. Real licensing and update terms must be defined in the final product documentation before selling." },
  { q: "Does it use TypeScript?", a: "No. NEXORA is intentionally JavaScript and JSX only, so it stays accessible to a broad range of React developers." },
  { q: "Is there a backend?", a: "No backend is included. All data is fictional demo data stored in the src/data folder. You can connect your own API by replacing those imports." },
];

export const helpCategories = [
  { title: "Getting started", detail: "Installation, project structure and your first run.", icon: "rocket", articles: 8 },
  { title: "Dashboards", detail: "Layouts, widgets, date filters and chart configuration.", icon: "chart", articles: 12 },
  { title: "Components", detail: "Buttons, forms, tables, modals and advanced UI patterns.", icon: "layers", articles: 24 },
  { title: "Theming", detail: "Tokens, dark mode, accents and the theme customizer.", icon: "palette", articles: 6 },
  { title: "Routing", detail: "Public, auth and admin layouts with nested routes.", icon: "route", articles: 5 },
  { title: "Deployment", detail: "Build, preview and deploy to your preferred host.", icon: "cloud", articles: 4 },
];

export const roles = [
  { name: "Admin", description: "Full access to every workspace setting and record.", users: 3, tone: "primary" },
  { name: "Manager", description: "Manage projects, teams and financial records.", users: 4, tone: "violet" },
  { name: "Editor", description: "Create and edit content, products and campaigns.", users: 3, tone: "aqua" },
  { name: "Viewer", description: "Read-only access to dashboards and reports.", users: 2, tone: "amber" },
];

export const permissionGroups = [
  { module: "Dashboards", items: ["View analytics", "Export reports", "Manage widgets"] },
  { module: "Users", items: ["View users", "Invite users", "Edit roles"] },
  { module: "Ecommerce", items: ["View products", "Manage inventory", "Process refunds"] },
  { module: "Finance", items: ["View invoices", "Approve expenses", "Download reports"] },
];

export const calendarEvents = [
  { id: 1, day: 2, title: "Sprint planning", time: "10:00", tone: "primary" },
  { id: 2, day: 4, title: "Design review", time: "14:30", tone: "violet" },
  { id: 3, day: 7, title: "Acme demo", time: "11:00", tone: "aqua" },
  { id: 4, day: 10, title: "Quarterly report", time: "09:00", tone: "amber" },
  { id: 5, day: 12, title: "Design system handoff", time: "15:00", tone: "primary" },
  { id: 6, day: 15, title: "Team retro", time: "16:00", tone: "violet" },
  { id: 7, day: 18, title: "Nexora platform launch", time: "09:30", tone: "coral" },
  { id: 8, day: 21, title: "Customer advisory", time: "13:00", tone: "aqua" },
  { id: 9, day: 24, title: "Mobile app review", time: "10:30", tone: "primary" },
  { id: 10, day: 28, title: "Monthly close", time: "09:00", tone: "amber" },
];
