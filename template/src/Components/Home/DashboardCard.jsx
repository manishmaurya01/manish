import React from "react";

function DashboardCard({ title, value, icon, growth }) {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <span>{title}</span>
        <span className="card-icon">{icon}</span>
      </div>

      <h2>{value}</h2>

      <p className="card-growth">{growth} from last month</p>
    </div>
  );
}

export default DashboardCard;
