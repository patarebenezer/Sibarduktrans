"use client";
import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement
);

function ChartPeriode() {
  const labels = ["2019", "2020", "2021", "2022", "2023", "2024"];
  const data = {
    labels: labels,
    datasets: [
      {
        label: "TPS dan TPA",
        data: [12, 32, 56, 32, 45, 35],
        backgroundColor: ["rgba(219, 37, 119, 1)"],
        borderWidth: 1,
      },
      {
        label: "TPS",
        data: [59, 59, 59, 59, 59, 59],
        backgroundColor: ["rgba(3, 132, 198, 1)"],
        borderWidth: 1,
      },
      {
        label: "TPA",
        data: [65, 21, 80, 81, 56, 55],
        backgroundColor: ["rgba(253, 191, 36, 1)"],
        borderWidth: 1,
      },
    ],
  };

  const aspectRatio = typeof window !== "undefined" && window.innerWidth < 768 ? undefined : 3.5;
  const options = {
    responsive: true,
    categoryPercentage: 0.5,
    aspectRatio: aspectRatio,
    plugins: { 
      legend: {
        position: "bottom" as const, 
      },
      datalabels: {
        display: false, 
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };
  return (
    <div className="bg-gray-50 mb-20 lg:mb-36">
      <div className="px-5 lg:px-28">
        <div className="py-10 flex flex-col md:flex-row lg:flex-row justify-between">
          <p className="text-3xl font-bold mb-2 lg:mb-0">Statistik Jumlah Transmigran Per Periode</p>
          <div>
            <select className="select select-bordered w-full max-w-xs">
              <option>KK</option>
            </select>
          </div>
        </div>
        <Bar data={data} options={options}  />
      </div>
    </div>
  );
}

export default ChartPeriode;
