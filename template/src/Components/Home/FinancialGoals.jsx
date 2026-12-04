import React from "react";
import "../../Css/Dashboard/Widgets.css";

function FinancialGoals() {
  const goals = [
    {
      name: "Emergency Fund",
      saved: "₹40,000",
      target: "₹60,000",
      progress: 67,
    },
    { name: "New Laptop", saved: "₹25,000", target: "₹50,000", progress: 50 },
    { name: "Travel Fund", saved: "₹15,000", target: "₹30,000", progress: 50 },
  ];

  return (
    <div className="dashboard-widget">
      <div className="widget-heading">
        <div>
          <h3>Financial Goals</h3>
          <p>Track your savings targets</p>
        </div>
        <button>View All</button>
      </div>

      {goals.map((goal) => (
        <div className="goal-item" key={goal.name}>
          <div className="goal-heading">
            <strong>{goal.name}</strong>
            <span>{goal.progress}%</span>
          </div>

          <div className="progress-track">
            <div style={{ width: `${goal.progress}%` }} />
          </div>

          <small>
            {goal.saved} saved of {goal.target}
          </small>
        </div>
      ))}
    </div>
  );
}

export default FinancialGoals;
