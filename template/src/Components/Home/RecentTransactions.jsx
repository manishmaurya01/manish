import React from "react";
import "../../Css/Dashboard/Widgets.css";

const transactions = [
  { name: "Salary Credit", category: "Income · Today", amount: "+₹45,000" },
  {
    name: "Amazon Shopping",
    category: "Shopping · Yesterday",
    amount: "-₹2,500",
  },
  {
    name: "Electricity Bill",
    category: "Utilities · 02 Dec",
    amount: "-₹1,200",
  },
  {
    name: "Freelance Payment",
    category: "Income · 01 Dec",
    amount: "+₹12,000",
  },
];

function RecentTransactions() {
  return (
    <div className="dashboard-widget">
      <div className="widget-heading">
        <div>
          <h3>Recent Transactions</h3>
          <p>Your latest financial activity</p>
        </div>
        <button>View All</button>
      </div>

      {transactions.map((item, index) => (
        <div className="transaction-item" key={index}>
          <div className="transaction-symbol">
            {item.amount.startsWith("+") ? "↗" : "↘"}
          </div>

          <div className="transaction-details">
            <strong>{item.name}</strong>
            <small>{item.category}</small>
          </div>

          <strong
            className={item.amount.startsWith("+") ? "positive" : "negative"}
          >
            {item.amount}
          </strong>
        </div>
      ))}
    </div>
  );
}

export default RecentTransactions;
