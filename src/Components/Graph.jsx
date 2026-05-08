import React, { useState } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Scatter } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip
);

const Graph = ({ star }) => {
  if (!star) return null;

  const data = {
    labels: star.time,

    datasets: [
      {
        data:  star.flux,
        borderColor: "#ff4444",
        borderWidth: 1,
        pointRadius: 1,
        tension: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    animation: false,

    scales: {
      y: {
        min: 0.99,
        max: 1.01
      },
      x: {
        ticks: {
          maxTicksLimit: 6,
          callback: function (value, index, ticks) {
            return value.toFixed(2);
          },
        },
      },
    },
  };

  return <Scatter data={data} options={options} />;
};

export default Graph;
