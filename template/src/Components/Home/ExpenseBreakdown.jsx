import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import "../../Css/Dashboard/Widgets.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpenseBreakdown() {
  const data = {
    labels: ["Shopping", "Food", "Bills", "Travel", "Others"],
    datasets: [
      {
        data: [30, 25, 20, 15, 10],
        backgroundColor: [
          "#367EFD",
          "#20BEB8",
          "#A76DFC",
          "#DE81F3",
          "#AAB5D0",
        ],
        borderWidth: 0,
        hoverOffset: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="dashboard-widget">
      <div className="widget-heading">
        <div>
          <h3>Expense Breakdown</h3>
          <p>Where your money goes</p>
        </div>
      </div>

      <div className="expense-chart">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}

export default ExpenseBreakdown;
