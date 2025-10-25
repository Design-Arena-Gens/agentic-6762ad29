"use client";
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function SalesChart(){
  const labels = Array.from({ length: 12 }).map((_, i)=> `W${i+1}`);
  const data = {
    labels,
    datasets: [
      {
        label: 'Orders',
        data: labels.map(()=> Math.floor(20 + Math.random()*40)),
        borderColor: '#E1BEE7',
        backgroundColor: 'rgba(225,190,231,.3)'
      },
      {
        label: 'Revenue',
        data: labels.map(()=> Math.floor(400 + Math.random()*800)),
        borderColor: '#BBDEFB',
        backgroundColor: 'rgba(187,222,251,.3)'
      }
    ]
  };
  return (
    <div className="h-56">
      <Line data={data} options={{ responsive: true, maintainAspectRatio: false }} />
    </div>
  );
}
