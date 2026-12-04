import React from "react";
import "../../Css/Dashboard/IncomeExpenseChart.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
);

function IncomeExpenseChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Income",
        data: [30000, 45000, 38000, 60000, 52000, 75000],
        borderColor: "#367EFD",
        backgroundColor: "rgba(54, 126, 253, 0.1)",
        fill: true,
        tension: 0.4,
      },
      {
        label: "Expenses",
        data: [15000, 22000, 18000, 30000, 25000, 35000],
        borderColor: "#20BEB8",
        backgroundColor: "rgba(32, 190, 184, 0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => "₹" + value.toLocaleString("en-IN"),
        },
      },
    },
  };

  return (
    <div className="chart-container">
      <h3>Income vs Expenses</h3>
      <div className="chart">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default IncomeExpenseChart;
