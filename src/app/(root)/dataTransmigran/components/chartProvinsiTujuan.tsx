"use client";
import React from "react";
import { Bar } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";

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
  ArcElement
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
  ArcElement,
  ChartDataLabels
);

function ChartProvinsiTujuan() {
  const labels = [
    "Banten",
    "Bali",
    "DKI Jakarta",
    "Jawa Barat",
    "Jawa Timur",
    "Riau",
  ];
  const data = {
    labels: labels,
    datasets: [
      {
        data: [65, 21, 80, 81, 56, 55],
        backgroundColor: ["rgba(81, 230, 175, 1)"],
        borderWidth: 1,
      },
    ],
  };

  const aspectRatio = typeof window !== "undefined" && window.innerWidth < 768 ? undefined : 3.9;

  const config = {
    responsive: true,
    categoryPercentage: 0.2,
    aspectRatio: aspectRatio,
    plugins: {
      legend: {
        display: false,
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
          <p className="text-3xl font-bold mb-2 lg:mb-0">
            Statistik Jumlah Transmigran Per Provinsi Tujuan
          </p>
          <div>
            <select className="select select-bordered w-full max-w-xs">
              <option>KK</option>
            </select>
          </div>
        </div>
        <Bar data={data} options={config} />
      </div>
    </div>
  );
}

export default ChartProvinsiTujuan;
