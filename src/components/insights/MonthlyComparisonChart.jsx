import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { groupByMonth } from '../../utils/finance';
import { useApp } from '../../context/AppContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function MonthlyComparisonChart({ transactions }) {
  const { darkMode } = useApp();
  const grouped = groupByMonth(transactions);
  const months  = Object.keys(grouped).sort().slice(-4);

  const labels = months.map(m => {
    const [y, mo] = m.split('-');
    return new Date(+y, +mo - 1).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
  });

  const textColor = darkMode ? '#adb5bd' : '#6c757d';
  const gridColor = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

  const data = {
    labels,
    datasets: [
      { label: 'Income', data: months.map(m => grouped[m]?.income || 0), backgroundColor: 'rgba(34,197,94,0.8)', borderRadius: 8, borderSkipped: false },
      { label: 'Expenses', data: months.map(m => grouped[m]?.expense || 0), backgroundColor: 'rgba(239,68,68,0.8)', borderRadius: 8, borderSkipped: false },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => ` ${ctx.dataset.label}: ₹${ctx.parsed.y.toLocaleString('en-IN')}` } },
    },
    scales: {
      x: { ticks: { color: textColor, font: { size: 11 } }, grid: { color: gridColor } },
      y: { ticks: { color: textColor, font: { size: 11 }, callback: v => `₹${Math.round(v / 1000)}k` }, grid: { color: gridColor } },
    },
  };

  return (
    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 16 }}>
      <div className="card-body p-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h6 className="fw-bold mb-0">Monthly Comparison</h6>
            <small className="text-muted">Income vs Expenses</small>
          </div>
          <div className="d-flex gap-3">
            <span className="d-flex align-items-center gap-1 small text-muted">
              <span style={{ width: 10, height: 10, borderRadius: 3, background: 'rgba(34,197,94,0.8)', display: 'inline-block' }}></span> Income
            </span>
            <span className="d-flex align-items-center gap-1 small text-muted">
              <span style={{ width: 10, height: 10, borderRadius: 3, background: 'rgba(239,68,68,0.8)', display: 'inline-block' }}></span> Expenses
            </span>
          </div>
        </div>
        <div style={{ height: 240 }}>
          <Bar data={data} options={options} />
        </div>
      </div>
    </div>
  );
}
