import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockTransactions } from '../data/transactions';

const AppContext = createContext(null);

const LS_KEY_TX   = 'finsight_transactions';
const LS_KEY_ROLE = 'finsight_role';
const LS_KEY_DARK = 'finsight_dark';

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(LS_KEY_TX);
      return saved ? JSON.parse(saved) : mockTransactions;
    } catch {
      return mockTransactions;
    }
  });

  const [role, setRole] = useState(() => localStorage.getItem(LS_KEY_ROLE) || 'Admin');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem(LS_KEY_DARK) === 'true');

  useEffect(() => {
    localStorage.setItem(LS_KEY_TX, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(LS_KEY_ROLE, role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem(LS_KEY_DARK, darkMode);
    document.documentElement.setAttribute('data-bs-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const addTransaction = (tx) => {
    const newTx = { ...tx, id: Date.now() };
    setTransactions(prev => [newTx, ...prev]);
  };

  const updateTransaction = (updated) => {
    setTransactions(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const resetData = () => setTransactions(mockTransactions);

  return (
    <AppContext.Provider value={{
      transactions, role, darkMode,
      setRole, setDarkMode,
      addTransaction, updateTransaction, deleteTransaction, resetData,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
