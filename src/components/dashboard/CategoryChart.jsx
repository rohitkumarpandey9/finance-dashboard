import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { getCategoryTotals } from '../../utils/finance';
import { CATEGORY_COLORS } from '../../data/transactions';
import { formatCurrency } from '../../utils/finance';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CategoryChart({ transactions }) {
  const totals = getCategoryTotals(transactions).slice(0, 6);
  const total  = totals.reduce((s, [, v]) => s + v, 0);

  if (!totals.length) {
    return (
      <div className="card border-0 shadow-sm h-100 d-flex align-items-center justify-content-center" style={{ borderRadius: 16, minHeight: 300 }}>
        <div className="text-center text-muted py-5">
          <i className="bi bi-pie-chart fs-1 d-block mb-2 opacity-25"></i>
          <p className="mb-0">No expense data</p>
        </div>
      </div>
    );
  }

  const data = {
    labels: totals.map(([cat]) => cat),
    datasets: [{
      data: totals.map(([, v]) => v),
      backgroundColor: totals.map(([cat]) => CATEGORY_COLORS[cat] || '#94a3b8'),
      borderWidth: 3,
      borderColor: 'transparent',
      hoverOffset: 6,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => ` ${ctx.label}: ₹${ctx.parsed.toLocaleString('en-IN')} (${Math.round(ctx.parsed / total * 100)}%)`,
        },
      },
    },
  };

  return (
    <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 16 }}>
      <div className="card-body p-4">
        <div className="mb-3">
          <h6 className="fw-bold mb-0">Spending Breakdown</h6>
          <small className="text-muted">By category</small>
        </div>
        <div className="d-flex align-items-center gap-3" style={{ flexWrap: 'wrap' }}>
          <div style={{ width: 160, height: 160, flexShrink: 0, margin: '0 auto' }}>
            <Doughnut data={data} options={options} />
          </div>
          <div className="flex-grow-1" style={{ minWidth: 120 }}>
            {totals.map(([cat, val]) => (
              <div key={cat} className="d-flex align-items-center justify-content-between mb-2">
                <div className="d-flex align-items-center gap-2">
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: CATEGORY_COLORS[cat] || '#94a3b8', flexShrink: 0 }}></span>
                  <span className="small text-muted">{cat}</span>
                </div>
                <span className="small fw-semibold">{Math.round(val / total * 100)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
