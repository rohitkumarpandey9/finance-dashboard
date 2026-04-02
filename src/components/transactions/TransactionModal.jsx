import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/transactions';

const EMPTY = { description: '', amount: '', category: 'Food', type: 'Expense', date: new Date().toISOString().split('T')[0] };

export default function TransactionModal({ show, onClose, editTx }) {
  const { addTransaction, updateTransaction } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTx) setForm({ ...editTx, amount: String(editTx.amount) });
    else setForm(EMPTY);
    setErrors({});
  }, [editTx, show]);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.amount || isNaN(+form.amount) || +form.amount <= 0) e.amount = 'Enter a valid positive amount';
    if (!form.date) e.date = 'Date is required';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const payload = { ...form, amount: parseFloat(form.amount) };
    if (editTx) updateTransaction(payload);
    else addTransaction(payload);
    onClose();
  };

  const set = (field, val) => { setForm(f => ({ ...f, [field]: val })); setErrors(e => ({ ...e, [field]: undefined })); };

  if (!show) return null;

  return (
    <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg" style={{ borderRadius: 20 }}>
          <div className="modal-header border-0 px-4 pt-4 pb-0">
            <h5 className="modal-title fw-bold">{editTx ? 'Edit Transaction' : 'Add Transaction'}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body px-4 py-3">
              <div className="mb-3">
                <label className="form-label small fw-semibold">Description</label>
                <input className={`form-control ${errors.description ? 'is-invalid' : ''}`} placeholder="e.g. Monthly Salary"
                  value={form.description} onChange={e => set('description', e.target.value)} />
                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
              </div>
              <div className="row g-3 mb-3">
                <div className="col-6">
                  <label className="form-label small fw-semibold">Amount (₹)</label>
                  <input className={`form-control ${errors.amount ? 'is-invalid' : ''}`} type="number" min="0" step="0.01" placeholder="0"
                    value={form.amount} onChange={e => set('amount', e.target.value)} />
                  {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
                </div>
                <div className="col-6">
                  <label className="form-label small fw-semibold">Date</label>
                  <input className={`form-control ${errors.date ? 'is-invalid' : ''}`} type="date"
                    value={form.date} onChange={e => set('date', e.target.value)} />
                  {errors.date && <div className="invalid-feedback">{errors.date}</div>}
                </div>
              </div>
              <div className="row g-3 mb-3">
                <div className="col-6">
                  <label className="form-label small fw-semibold">Category</label>
                  <select className="form-select" value={form.category} onChange={e => set('category', e.target.value)}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="col-6">
                  <label className="form-label small fw-semibold">Type</label>
                  <select className="form-select" value={form.type} onChange={e => set('type', e.target.value)}>
                    <option>Expense</option>
                    <option>Income</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer border-0 px-4 pb-4 pt-0 gap-2">
              <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary rounded-pill px-4">
                {editTx ? 'Update' : 'Add Transaction'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
