import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

export function useTransactions() {
  const { transactions } = useApp();
  const [search, setSearch]     = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterCat, setFilterCat]   = useState('');
  const [sortKey, setSortKey]   = useState('date');
  const [sortDir, setSortDir]   = useState('desc');

  const filtered = useMemo(() => {
    let data = [...transactions];
    if (search)     data = data.filter(t => t.description.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()));
    if (filterType) data = data.filter(t => t.type === filterType);
    if (filterCat)  data = data.filter(t => t.category === filterCat);
    data.sort((a, b) => {
      let va = sortKey === 'amount' ? a.amount : new Date(a.date);
      let vb = sortKey === 'amount' ? b.amount : new Date(b.date);
      return sortDir === 'asc' ? va - vb : vb - va;
    });
    return data;
  }, [transactions, search, filterType, filterCat, sortKey, sortDir]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  return { filtered, search, setSearch, filterType, setFilterType, filterCat, setFilterCat, sortKey, sortDir, toggleSort };
}
