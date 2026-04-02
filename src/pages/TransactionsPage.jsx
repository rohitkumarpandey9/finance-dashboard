import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTransactions } from '../hooks/useTransactions';
import { CATEGORIES } from '../data/transactions';
import TransactionTable from '../components/transactions/TransactionTable';
import TransactionModal from '../components/transactions/TransactionModal';
import { getSummary, formatCurrency } from '../utils/finance';

export default function TransactionsPage() {
  const { role, deleteTransaction } = useApp();
  const { filtered, search, setSearch, filterType, setFilterType, filterCat, setFilterCat, sortKey, sortDir, toggleSort } = useTransactions();
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const isAdmin = role === 'Admin';

  const { income, expense } = getSummary(filtered);

  const handleEdit = (tx) => { setEditTx(tx); setShowModal(true); };
  const handleAdd  = () => { setEditTx(null); setShowModal(true); };
  const handleDelete = (id) => { if (window.confirm('Delete this transaction?')) deleteTransaction(id); };
  const handleClose  = () => { setShowModal(false); setEditTx(null); };

  const exportCSV = () => {
    const header = 'Date,Description,Category,Type,Amount\n';
    const rows   = filtered.map(t => `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`).join('\n');
    const blob   = new Blob([header + rows], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'finsight_transactions.csv';
    a.click();
  };

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3">
        <div>
          <h4 className="fw-bold mb-1">Transactions</h4>
          <p className="text-muted mb-0 small">{filtered.length} transactions found</p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <button className="btn btn-outline-secondary rounded-pill px-3 small" onClick={exportCSV}>
            <i className="bi bi-download me-1"></i> Export CSV
          </button>
          {isAdmin && (
            <button className="btn btn-primary rounded-pill px-4" onClick={handleAdd}>
              <i className="bi bi-plus-lg me-1"></i> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Summary strips */}
      <div className="row g-3 mb-4">
        <div className="col-4">
          <div className="card border-0 shadow-sm text-center p-3" style={{ borderRadius: 12 }}>
            <p className="text-muted mb-1" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Filtered Income</p>
            <h6 className="fw-bold text-success mb-0">{formatCurrency(income)}</h6>
          </div>
        </div>
        <div className="col-4">
          <div className="card border-0 shadow-sm text-center p-3" style={{ borderRadius: 12 }}>
            <p className="text-muted mb-1" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Filtered Expense</p>
            <h6 className="fw-bold text-danger mb-0">{formatCurrency(expense)}</h6>
          </div>
        </div>
        <div className="col-4">
          <div className="card border-0 shadow-sm text-center p-3" style={{ borderRadius: 12 }}>
            <p className="text-muted mb-1" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Net</p>
            <h6 className={`fw-bold mb-0 ${income - expense >= 0 ? 'text-success' : 'text-danger'}`}>{formatCurrency(income - expense)}</h6>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: 16 }}>
        <div className="card-body p-4">
          <div className="row g-3">
            <div className="col-12 col-md-4">
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0"><i className="bi bi-search text-muted"></i></span>
                <input className="form-control border-start-0 ps-0" placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
            </div>
            <div className="col-6 col-md-3">
              <select className="form-select" value={filterType} onChange={e => setFilterType(e.target.value)}>
                <option value="">All Types</option>
                <option>Income</option>
                <option>Expense</option>
              </select>
            </div>
            <div className="col-6 col-md-3">
              <select className="form-select" value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                <option value="">All Categories</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="col-12 col-md-2">
              <button className="btn btn-outline-secondary w-100" onClick={() => { setSearch(''); setFilterType(''); setFilterCat(''); }}>
                <i className="bi bi-x-circle me-1"></i> Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
        <div className="card-body p-0 p-md-2">
          <TransactionTable
            transactions={filtered}
            isAdmin={isAdmin}
            onEdit={handleEdit}
            onDelete={handleDelete}
            sortKey={sortKey}
            sortDir={sortDir}
            toggleSort={toggleSort}
          />
        </div>
      </div>

      {!isAdmin && (
        <div className="alert alert-info border-0 rounded-3 mt-3 small d-flex align-items-center gap-2" style={{ background: 'rgba(59,130,246,0.08)' }}>
          <i className="bi bi-eye-fill text-info"></i>
          <span><strong>Viewer mode:</strong> Switch to Admin in the top bar to add, edit, or delete transactions.</span>
        </div>
      )}

      <TransactionModal show={showModal} onClose={handleClose} editTx={editTx} />
    </div>
  );
}
