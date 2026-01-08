"use client";
import React from "react";
import { Bar } from "react-chartjs-2";
import ChartDataLabels from 'chartjs-plugin-datalabels';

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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
  ChartDataLabels
);

function ChartProvinsi() {
  const labels = ["Banten", "Bali", "DKI Jakarta", "Jawa Barat", "Jawa Timur", "Riau"];
  const data = {
    labels: labels,
    datasets: [
      {
        data: [65, 21, 80, 81, 56, 55],
        backgroundColor: ["rgba(3, 132, 198, 1)"],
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
          color: 'black', 
          anchor: 'end' as const,
          align: 'top' as const, 
          formatter: (value: number) => `${value}%`, 
        },
      },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };
  return (
    <div>
      <div className="pb-20 lg:pb-36 px-5 lg:px-28">
        <div className="py-10 flex flex-col md:flex-row lg:flex-row justify-between">
          <p className="text-3xl font-bold mb-2 lg:mb-0">
            Statistik Jumlah Transmigran Per Provinsi Asal 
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

export default ChartProvinsi;
