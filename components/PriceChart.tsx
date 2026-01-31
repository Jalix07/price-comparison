'use client'

import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface PriceChartProps {
  data: {
    date: string
    price: number
  }[]
}

export default function PriceChart({ data }: PriceChartProps) {
  const chartData = {
    labels: data.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [
      {
        label: 'Price',
        data: data.map(d => d.price),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Price History (Last 90 Days)',
        color: '#1f2937',
        font: {
          size: 16,
          weight: 'bold' as const,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `Price: $${context.parsed.y.toFixed(2)}`
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value: any) {
            return '$' + value
          }
        }
      }
    }
  }

  const currentPrice = data[data.length - 1].price
  const previousPrice = data[0].price
  const priceChange = currentPrice - previousPrice
  const priceChangePercent = ((priceChange / previousPrice) * 100).toFixed(1)

  return (
    <div>
      <div className="h-64 mb-4">
        <Line data={chartData} options={options} />
      </div>
      <div className="flex justify-between items-center text-gray-800">
        <div>
          <span className="text-sm text-gray-600">Current Price: </span>
          <span className="text-xl font-bold">${currentPrice.toFixed(2)}</span>
        </div>
        <div className={`text-lg font-semibold ${priceChange < 0 ? 'text-green-600' : 'text-red-600'}`}>
          {priceChange < 0 ? '↓' : '↑'} ${Math.abs(priceChange).toFixed(2)} ({priceChangePercent}%)
        </div>
      </div>
    </div>
  )
}
