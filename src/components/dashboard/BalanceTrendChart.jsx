import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { groupByMonth } from '../../utils/finance';
import { useApp } from '../../context/AppContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function BalanceTrendChart({ transactions }) {
  const { darkMode } = useApp();
  const grouped = groupByMonth(transactions);
  const months  = Object.keys(grouped).sort().slice(-6);

  let running = 0;
  const balances = months.map(m => {
    running += grouped[m].income - grouped[m].expense;
    return running;
  });

  const labels = months.map(m => {
    const [y, mo] = m.split('-');
    return new Date(+y, +mo - 1).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
  });

  const textColor = darkMode ? '#adb5bd' : '#6c757d';
  const gridColor = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

  const data = {
    labels,
    datasets: [{
      label: 'Net Balance',
      data: balances,
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59,130,246,0.08)',
      fill: true,
      tension: 0.45,
      pointBackgroundColor: '#3b82f6',
      pointRadius: 5,
      pointHoverRadius: 7,
      borderWidth: 2.5,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => `₹${ctx.parsed.y.toLocaleString('en-IN')}`,
        },
      },
    },
    scales: {
      x: { ticks: { color: textColor, font: { size: 11 } }, grid: { color: gridColor } },
      y: {
        ticks: {
          color: textColor,
          font: { size: 11 },
          callback: v => `₹${Math.round(v / 1000)}k`,
        },
        grid: { color: gridColor },
      },
    },
  };

  return (
    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 16 }}>
      <div className="card-body p-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h6 className="fw-bold mb-0">Balance Trend</h6>
            <small className="text-muted">Last 6 months</small>
          </div>
          <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2">
            <i className="bi bi-graph-up me-1"></i> Net worth
          </span>
        </div>
        <div style={{ height: 220 }}>
          <Line data={data} options={options} />
        </div>
      </div>
    </div>
  );
}
