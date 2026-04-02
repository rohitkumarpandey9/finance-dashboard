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

export default function TransactionTable({ transactions, isAdmin, onEdit, onDelete, sortKey, sortDir, toggleSort }) {
  if (!transactions.length) {
    return (
      <div className="text-center py-5 text-muted">
        <i className="bi bi-search fs-1 d-block mb-3 opacity-25"></i>
        <h6>No transactions found</h6>
        <p className="small mb-0">Try adjusting your search or filters</p>
      </div>
    );
  }

  const SortIcon = ({ field }) => (
    <span className="ms-1 opacity-50" style={{ cursor: 'pointer' }} onClick={() => toggleSort(field)}>
      {sortKey === field ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
    </span>
  );

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <th className="text-muted fw-semibold border-0 py-3" onClick={() => toggleSort('date')} style={{ cursor: 'pointer' }}>
              Date <SortIcon field="date" />
            </th>
            <th className="text-muted fw-semibold border-0 py-3">Description</th>
            <th className="text-muted fw-semibold border-0 py-3">Category</th>
            <th className="text-muted fw-semibold border-0 py-3">Type</th>
            <th className="text-muted fw-semibold border-0 py-3" onClick={() => toggleSort('amount')} style={{ cursor: 'pointer' }}>
              Amount <SortIcon field="amount" />
            </th>
            {isAdmin && <th className="text-muted fw-semibold border-0 py-3">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map(t => {
            const pill = PILL_STYLES[t.category] || { bg: '#f1f5f9', color: '#334155' };
            return (
              <tr key={t.id} className="tx-row" style={{ transition: 'background 0.1s' }}>
                <td className="text-muted small py-3" style={{ whiteSpace: 'nowrap' }}>{formatDate(t.date)}</td>
                <td className="py-3">
                  <div className="d-flex align-items-center gap-2">
                    <div className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: 34, height: 34, background: (CATEGORY_COLORS[t.category] || '#94a3b8') + '22', flexShrink: 0, fontSize: 14 }}>
                      {catEmoji(t.category)}
                    </div>
                    <span className="fw-semibold small">{t.description}</span>
                  </div>
                </td>
                <td className="py-3">
                  <span className="badge rounded-pill small px-3 py-2" style={{ background: pill.bg, color: pill.color, fontWeight: 600 }}>
                    {t.category}
                  </span>
                </td>
                <td className="py-3">
                  <span className={`badge rounded-pill small px-3 py-2 ${t.type === 'Income' ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'}`}>
                    {t.type}
                  </span>
                </td>
                <td className={`py-3 fw-bold small ${t.type === 'Income' ? 'text-success' : 'text-danger'}`} style={{ whiteSpace: 'nowrap' }}>
                  {t.type === 'Income' ? '+' : '-'}{formatCurrency(t.amount)}
                </td>
                {isAdmin && (
                  <td className="py-3">
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary rounded-pill px-3" onClick={() => onEdit(t)}>
                        <i className="bi bi-pencil me-1"></i> Edit
                      </button>
                      <button className="btn btn-sm btn-outline-danger rounded-pill px-3" onClick={() => onDelete(t.id)}>
                        <i className="bi bi-trash me-1"></i>
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function catEmoji(cat) {
  const map = { Food: '🍔', Salary: '💼', Shopping: '🛍️', Travel: '🚗', Health: '💊', Entertainment: '🎬', Utilities: '⚡', Investment: '📈' };
  return map[cat] || '💳';
}
