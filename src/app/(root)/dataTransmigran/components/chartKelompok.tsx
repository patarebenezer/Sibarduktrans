"use client";
import React from 'react'
import { Doughnut } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";

import {
  Chart as ChartJS,
  CategoryScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  DoughnutController,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  DoughnutController,
  ChartDataLabels
);

function ChartKelompok() {
  const labels = [
    "Masa Dewasa Akhir (36-45 tahun)",
    "Massa Lansia Awal (46-55 tahun)",
    "Masa Manula (56-200 tahun)",
    "Masa Dewasa Awal (26-35 tahun)",
    "Masa Remaja Akhir (17-25 tahun)",
    "Masa Balita (0 sd 5 tahun)",
  ];
  const data = {
    labels: labels,
    datasets: [
      {
        labels: "Masa Dewasa Akhir (36-45 tahun)",
        data: [29, 19, 15, 10, 9, 5],
        backgroundColor: [
          "rgba(81, 230, 175, 1)",
          "rgba(253, 191, 36, 1)",
          "rgba(252, 15, 12, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(167, 139, 250, 1)",
          "rgba(255, 99, 132, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const config = {
    responsive: true,
    categoryPercentage: 0.2,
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
        grid: {
          drawOnChartArea: false,
        },
        display: false,
      },
      x:{
        grid: {
          drawOnChartArea: false,
        },
        display: false,
      }
    },
  };
  return (
    <div>
      <div>
      <div className="pb-36 px-5 lg:px-28">
        <div className="py-10 flex flex-col md:flex-row lg:flex-row justify-between">
          <p className="text-3xl font-bold mb-2 lg:mb-0">
            Statistik Jumlah Transmigran Per Kelompok Umur
          </p>
          <div>
            <select className="select select-bordered w-full max-w-xs">
              <option>KK</option>
            </select>
          </div>
        </div>
        <div className='flex flex-col lg:flex-row items-center'>
          <div className='w-72 ml-0 lg:ml-10'>
            <Doughnut data={data} options={config}/>
          </div>
          <div className="ml-0 lg:ml-20 mt-5 lg:mt-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 md:gap-10 lg:gap-10">
            {labels.map((label, index) => (
              <div key={index} className="flex items-center mb-2">
                <div
                  className="w-4 h-4 mr-2 rounded-full"
                  style={{
                    backgroundColor: data.datasets[0].backgroundColor[index],
                  }}
                ></div>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default ChartKelompok