export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const getMonthLabel = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
};

export const groupByMonth = (transactions) => {
  const map = {};
  transactions.forEach(t => {
    const key = t.date.slice(0, 7);
    if (!map[key]) map[key] = { income: 0, expense: 0 };
    if (t.type === 'Income') map[key].income += t.amount;
    else map[key].expense += t.amount;
  });
  return map;
};

export const getCategoryTotals = (transactions) => {
  const map = {};
  transactions.filter(t => t.type === 'Expense').forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
};

export const getSummary = (transactions) => {
  const income  = transactions.filter(t => t.type === 'Income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'Expense').reduce((s, t) => s + t.amount, 0);
  return { income, expense, balance: income - expense };
};

export const getMonthSummary = (transactions, monthPrefix) => {
  const filtered = transactions.filter(t => t.date.startsWith(monthPrefix));
  return getSummary(filtered);
};
