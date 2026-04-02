import React from 'react';
import { formatCurrency, formatDate } from '../../utils/finance';
import { CATEGORY_COLORS } from '../../data/transactions';

const PILL_STYLES = {
  Food:          { bg: '#fef9c3', color: '#854d0e' },
  Salary:        { bg: '#dbeafe', color: '#1e40af' },
  Shopping:      { bg: '#fce7f3', color: '#9d174d' },
  Travel:        { bg: '#f3e8ff', color: '#6b21a8' },
  Health:        { bg: '#dcfce7', color: '#166534' },
  Entertainment: { bg: '#ffedd5', color: '#9a3412' },
  Utilities:     { bg: '#f1f5f9', color: '#334155' },
  Investment:    { bg: '#cffafe', color: '#155e75' },
};

export default function RecentTransactions({ transactions, onViewAll }) {
  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  return (
    <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
      <div className="card-body p-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h6 className="fw-bold mb-0">Recent Transactions</h6>
            <small className="text-muted">Latest activity</small>
          </div>
          <button className="btn btn-sm btn-outline-primary rounded-pill px-3" onClick={onViewAll}>
            View All <i className="bi bi-arrow-right ms-1"></i>
          </button>
        </div>

        {recent.length === 0 ? (
          <div className="text-center text-muted py-4">
            <i className="bi bi-receipt fs-1 d-block mb-2 opacity-25"></i>
            <p className="mb-0">No transactions yet</p>
          </div>
        ) : (
          <div className="d-flex flex-column gap-2">
            {recent.map(t => {
              const pill = PILL_STYLES[t.category] || { bg: '#f1f5f9', color: '#334155' };
              return (
                <div key={t.id} className="d-flex align-items-center gap-3 p-2 rounded-3 tx-row" style={{ transition: 'background 0.15s' }}>
                  <div className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: 40, height: 40, background: CATEGORY_COLORS[t.category] + '22', flexShrink: 0 }}>
                    <span style={{ fontSize: 16 }}>{categoryEmoji(t.category)}</span>
                  </div>
                  <div className="flex-grow-1 min-w-0">
                    <p className="mb-0 fw-semibold text-truncate small">{t.description}</p>
                    <div className="d-flex align-items-center gap-2 mt-1">
                      <span className="badge rounded-pill small" style={{ background: pill.bg, color: pill.color, fontWeight: 600 }}>{t.category}</span>
                      <span className="text-muted" style={{ fontSize: '0.72rem' }}>{formatDate(t.date)}</span>
                    </div>
                  </div>
                  <div className={`fw-bold small ${t.type === 'Income' ? 'text-success' : 'text-danger'}`} style={{ whiteSpace: 'nowrap' }}>
                    {t.type === 'Income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function categoryEmoji(cat) {
  const map = { Food: '🍔', Salary: '💼', Shopping: '🛍️', Travel: '🚗', Health: '💊', Entertainment: '🎬', Utilities: '⚡', Investment: '📈' };
  return map[cat] || '💳';
}
