import React, { useMemo, useState } from "react";
import "./Transactions.css";

const transactionData = [
  {
    id: "TXN-10245",
    name: "Rahul Sharma",
    type: "Received",
    category: "Transfer",
    date: "04 Dec 2026",
    amount: 25000,
    status: "Completed",
  },
  {
    id: "TXN-10244",
    name: "Amazon India",
    type: "Sent",
    category: "Shopping",
    date: "04 Dec 2026",
    amount: 2499,
    status: "Completed",
  },
  {
    id: "TXN-10243",
    name: "Priya Patel",
    type: "Sent",
    category: "Transfer",
    date: "03 Dec 2026",
    amount: 5000,
    status: "Pending",
  },
  {
    id: "TXN-10242",
    name: "Electricity Bill",
    type: "Sent",
    category: "Utilities",
    date: "03 Dec 2026",
    amount: 1800,
    status: "Completed",
  },
  {
    id: "TXN-10241",
    name: "Freelance Payment",
    type: "Received",
    category: "Income",
    date: "02 Dec 2026",
    amount: 15000,
    status: "Completed",
  },
  {
    id: "TXN-10240",
    name: "Netflix",
    type: "Sent",
    category: "Subscription",
    date: "02 Dec 2026",
    amount: 649,
    status: "Failed",
  },
  {
    id: "TXN-10239",
    name: "Amit Verma",
    type: "Received",
    category: "Transfer",
    date: "01 Dec 2026",
    amount: 8000,
    status: "Completed",
  },
  {
    id: "TXN-10238",
    name: "Mobile Recharge",
    type: "Sent",
    category: "Utilities",
    date: "01 Dec 2026",
    amount: 399,
    status: "Pending",
  },
];

const formatCurrency = (amount) => `₹${amount.toLocaleString("en-IN")}`;

function Transactions() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");

  const filteredTransactions = useMemo(() => {
    return transactionData.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = status === "All" || item.status === status;

      const matchesType = type === "All" || item.type === type;

      const matchesDate =
        dateFilter === "All" ||
        (dateFilter === "Today" && item.date === "04 Dec 2026");

      return matchesSearch && matchesStatus && matchesType && matchesDate;
    });
  }, [search, status, type, dateFilter]);

  const totalReceived = transactionData
    .filter((item) => item.type === "Received" && item.status === "Completed")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalSent = transactionData
    .filter((item) => item.type === "Sent" && item.status === "Completed")
    .reduce((sum, item) => sum + item.amount, 0);

  const stats = [
    { title: "Total Transactions", value: transactionData.length, icon: "↔" },
    {
      title: "Money Received",
      value: formatCurrency(totalReceived),
      icon: "↙",
      color: "green",
    },
    {
      title: "Money Sent",
      value: formatCurrency(totalSent),
      icon: "↗",
      color: "red",
    },
  ];

  return (
    <div className="transactions-page">
      {/* Page Header */}
      <div className="transactions-heading">
        <div>
          <h1>Transactions</h1>
          <p>Manage and track all your financial transactions.</p>
        </div>

        <button className="export-btn" onClick={() => window.print()}>
          ↓ Export / Print
        </button>
      </div>

      {/* Summary Cards */}
      <section className="transaction-stats">
        {stats.map((item) => (
          <div className="transaction-stat-card" key={item.title}>
            <div className="transaction-stat-top">
              <span>{item.title}</span>
              <div className={`transaction-stat-icon ${item.color || ""}`}>
                {item.icon}
              </div>
            </div>
            <h2>{item.value}</h2>
          </div>
        ))}
      </section>

      {/* Transaction Table */}
      <section className="transaction-table-card">
        <div className="transaction-table-heading">
          <div>
            <h2>All Transactions</h2>
            <p>View and manage your transaction history.</p>
          </div>
          <span className="transaction-count">
            {filteredTransactions.length} Records
          </span>
        </div>

        {/* Filters */}
        <div className="transaction-filters">
          <input
            type="search"
            placeholder="Search by name or transaction ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="All">All Status</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>

          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="All">All Types</option>
            <option value="Received">Received</option>
            <option value="Sent">Sent</option>
          </select>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          >
            <option value="All">All Dates</option>
            <option value="Today">Today</option>
          </select>
        </div>

        {/* Table */}
        <div className="transaction-table-wrapper">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Category</th>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="transaction-person">
                      <div className="transaction-person-icon">
                        {item.name.charAt(0)}
                      </div>
                      <div>
                        <strong>{item.name}</strong>
                        <small>{item.id}</small>
                      </div>
                    </div>
                  </td>

                  <td>{item.category}</td>
                  <td>{item.date}</td>

                  <td>
                    <span
                      className={`transaction-type ${item.type.toLowerCase()}`}
                    >
                      {item.type}
                    </span>
                  </td>

                  <td
                    className={
                      item.type === "Received"
                        ? "amount-received"
                        : "amount-sent"
                    }
                  >
                    {item.type === "Received" ? "+" : "-"}
                    {formatCurrency(item.amount)}
                  </td>

                  <td>
                    <span
                      className={`transaction-status ${item.status.toLowerCase()}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="transaction-more"
                      title={`Transaction ${item.id}`}
                      onClick={() => alert(`Transaction ID: ${item.id}`)}
                    >
                      ⋯
                    </button>
                  </td>
                </tr>
              ))}

              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan="7" className="no-transactions">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="transaction-table-footer">
          Showing {filteredTransactions.length} of {transactionData.length}{" "}
          transactions
        </div>
      </section>
    </div>
  );
}

export default Transactions;
