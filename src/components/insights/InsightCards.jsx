import React from 'react';
import { getCategoryTotals, getSummary, getMonthSummary, formatCurrency } from '../../utils/finance';

export default function InsightCards({ transactions }) {
  const catTotals = getCategoryTotals(transactions);
  const topCat    = catTotals[0];
  const { income, expense, balance } = getSummary(transactions);
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;
  const marSummary  = getMonthSummary(transactions, '2026-03');
  const febSummary  = getMonthSummary(transactions, '2026-02');
  const expChange   = febSummary.expense > 0 ? Math.round(((marSummary.expense - febSummary.expense) / febSummary.expense) * 100) : 0;

  const cards = [
    {
      icon: 'trophy-fill',
      color: 'warning',
      title: 'Highest Spending Category',
      value: topCat ? topCat[0] : '—',
      sub: topCat ? `${formatCurrency(topCat[1])} total spent` : 'No expenses yet',
    },
    {
      icon: 'piggy-bank-fill',
      color: 'success',
      title: 'Overall Savings Rate',
      value: `${savingsRate}%`,
      sub: savingsRate > 30 ? 'Excellent! Keep it up 🎉' : savingsRate > 15 ? 'Good progress 👍' : 'Try to cut expenses',
    },
    {
      icon: 'arrow-left-right',
      color: 'info',
      title: 'Mar vs Feb Expenses',
      value: `${expChange > 0 ? '+' : ''}${expChange}%`,
      sub: expChange > 0 ? 'Expenses rose this month' : 'You spent less this month 🎉',
      valueColor: expChange > 0 ? 'text-danger' : 'text-success',
    },
    {
      icon: 'cash-stack',
      color: 'primary',
      title: 'Total Net Savings',
      value: formatCurrency(balance),
      sub: `From ${transactions.length} transactions`,
    },
    {
      icon: 'bar-chart-line-fill',
      color: 'purple',
      title: 'Avg Monthly Income',
      value: formatCurrency(Math.round(income / 3)),
      sub: 'Based on last 3 months',
    },
    {
      icon: 'receipt',
      color: 'secondary',
      title: 'Total Transactions',
      value: transactions.length,
      sub: `${transactions.filter(t => t.type === 'Income').length} income · ${transactions.filter(t => t.type === 'Expense').length} expenses`,
    },
  ];

  return (
    <div className="row g-3">
      {cards.map((c, i) => (
        <div key={i} className="col-12 col-sm-6 col-lg-4">
          <div className="card border-0 shadow-sm h-100 insight-card" style={{ borderRadius: 16, transition: 'transform 0.2s, box-shadow 0.2s' }}>
            <div className="card-body p-4">
              <div className={`rounded-3 d-inline-flex align-items-center justify-content-center mb-3 bg-${c.color} bg-opacity-10`} style={{ width: 44, height: 44 }}>
                <i className={`bi bi-${c.icon} text-${c.color} fs-5`}></i>
              </div>
              <p className="text-muted small fw-semibold text-uppercase mb-1" style={{ letterSpacing: '0.05em', fontSize: '0.7rem' }}>{c.title}</p>
              <h4 className={`fw-bold mb-1 ${c.valueColor || ''}`} style={{ letterSpacing: '-0.5px' }}>{c.value}</h4>
              <p className="text-muted mb-0 small">{c.sub}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
