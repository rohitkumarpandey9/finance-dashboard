import React from 'react';
import { formatCurrency } from '../../utils/finance';

function StatCard({ title, value, icon, colorClass, bgClass, delta }) {
  return (
    <div className="col-12 col-sm-6 col-xl-3">
      <div className={`card h-100 border-0 shadow-sm stat-card`} style={{ borderRadius: 16, overflow: 'hidden' }}>
        <div className="card-body d-flex align-items-center gap-3 p-4">
          <div className={`rounded-3 d-flex align-items-center justify-content-center ${bgClass}`} style={{ width: 52, height: 52, flexShrink: 0 }}>
            <i className={`bi bi-${icon} ${colorClass} fs-4`}></i>
          </div>
          <div className="flex-grow-1">
            <p className="text-muted mb-1 small fw-semibold text-uppercase" style={{ letterSpacing: '0.05em', fontSize: '0.7rem' }}>{title}</p>
            <h4 className="mb-0 fw-bold" style={{ letterSpacing: '-0.5px' }}>{formatCurrency(value)}</h4>
            {delta !== undefined && (
              <p className={`mb-0 mt-1 small ${delta >= 0 ? 'text-success' : 'text-danger'}`}>
                <i className={`bi bi-arrow-${delta >= 0 ? 'up' : 'down'}-right`}></i> {Math.abs(delta)}% vs last month
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SummaryCards({ transactions }) {
  const income  = transactions.filter(t => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  return (
    <div className="row g-3 mb-4">
      <StatCard title="Total Balance"  value={balance}  icon="wallet2"            colorClass="text-primary"  bgClass="bg-primary bg-opacity-10" />
      <StatCard title="Total Income"   value={income}   icon="arrow-down-circle-fill" colorClass="text-success"  bgClass="bg-success bg-opacity-10" delta={8}  />
      <StatCard title="Total Expenses" value={expense}  icon="arrow-up-circle-fill"   colorClass="text-danger"   bgClass="bg-danger bg-opacity-10"  delta={-3} />
      <StatCard title="Savings Rate"   value={0}        icon="piggy-bank-fill"     colorClass="text-warning"  bgClass="bg-warning bg-opacity-10"
        renderValue={() => `${savingsRate}%`}
      />
    </div>
  );
}

// Override value for savings rate
SummaryCards.defaultProps = {};

export function SummaryCardsAlt({ transactions }) {
  const income  = transactions.filter(t => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  const cards = [
    { title: 'Total Balance',  value: formatCurrency(balance),     icon: 'wallet2',                colorClass: 'text-primary', bgClass: 'bg-primary bg-opacity-10' },
    { title: 'Total Income',   value: formatCurrency(income),      icon: 'arrow-down-circle-fill', colorClass: 'text-success', bgClass: 'bg-success bg-opacity-10', delta: 8 },
    { title: 'Total Expenses', value: formatCurrency(expense),     icon: 'arrow-up-circle-fill',   colorClass: 'text-danger',  bgClass: 'bg-danger bg-opacity-10',  delta: -3 },
    { title: 'Savings Rate',   value: `${savingsRate}%`,           icon: 'piggy-bank-fill',        colorClass: 'text-warning', bgClass: 'bg-warning bg-opacity-10' },
  ];

  return (
    <div className="row g-3 mb-4">
      {cards.map(c => (
        <div key={c.title} className="col-12 col-sm-6 col-xl-3">
          <div className="card h-100 border-0 shadow-sm stat-card" style={{ borderRadius: 16 }}>
            <div className="card-body d-flex align-items-center gap-3 p-4">
              <div className={`rounded-3 d-flex align-items-center justify-content-center ${c.bgClass}`} style={{ width: 52, height: 52, flexShrink: 0 }}>
                <i className={`bi bi-${c.icon} ${c.colorClass} fs-4`}></i>
              </div>
              <div className="flex-grow-1 min-w-0">
                <p className="text-muted mb-1 fw-semibold text-uppercase" style={{ letterSpacing: '0.05em', fontSize: '0.7rem' }}>{c.title}</p>
                <h4 className="mb-0 fw-bold text-truncate" style={{ letterSpacing: '-0.5px' }}>{c.value}</h4>
                {c.delta !== undefined && (
                  <p className={`mb-0 mt-1 small ${c.delta >= 0 ? 'text-success' : 'text-danger'}`}>
                    <i className={`bi bi-arrow-${c.delta >= 0 ? 'up' : 'down'}-right`}></i> {Math.abs(c.delta)}% vs last month
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
