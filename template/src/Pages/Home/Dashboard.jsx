import React from "react";
import DashboardCard from "../../Components/Home/DashboardCard";
import IncomeExpenseChart from "../../Components/Home/IncomeExpenseChart";
import ExpenseBreakdown from "../../Components/Home/ExpenseBreakdown";
import RecentTransactions from "../../Components/Home/RecentTransactions";
import FinancialGoals from "../../Components/Home/FinancialGoals";
import QuickActions from "../../Components/Home/QuickActions";

import "../../Css/Dashboard/Dashboard.css";

function Dashboard() {
  const stats = [
    {
      title: "Total Balance",
      value: "₹2,45,800",
      icon: "₹",
      growth: "+12.5%",
    },
    {
      title: "Total Income",
      value: "₹85,000",
      icon: "↗",
      growth: "+8.2%",
    },
    {
      title: "Total Expenses",
      value: "₹32,500",
      icon: "↘",
      growth: "+4.5%",
    },
    {
      title: "Savings",
      value: "₹52,500",
      icon: "◈",
      growth: "+15.8%",
    },
  ];

  return (
    <div className="dashboard-page">
      {/* Page Header */}
      <div className="dashboard-heading">
        <div>
          <h1>Overview</h1>
          <p>Here's what's happening with your finances today.</p>
        </div>

        <button className="date-filter">December 2026 ⌄</button>
      </div>

      {/* Summary Cards */}
      <section className="dashboard-stats">
        {stats.map((item, index) => (
          <DashboardCard key={index} {...item} />
        ))}
      </section>

      {/* Quick Actions */}
      <QuickActions />

      {/* Charts */}
      <section className="dashboard-charts">
        <div className="chart-main">
          <IncomeExpenseChart />
        </div>

        <div className="chart-side">
          <ExpenseBreakdown />
        </div>
      </section>

      {/* Bottom Section */}
      <section className="dashboard-bottom">
        <div className="transactions-section">
          <RecentTransactions />
        </div>

        <div className="goals-section">
          <FinancialGoals />
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
