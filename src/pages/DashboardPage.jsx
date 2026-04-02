import React from 'react';
import { useApp } from '../context/AppContext';
import { SummaryCardsAlt } from '../components/dashboard/SummaryCards';
import BalanceTrendChart from '../components/dashboard/BalanceTrendChart';
import CategoryChart from '../components/dashboard/CategoryChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';

export default function DashboardPage({ setActivePage }) {
  const { transactions } = useApp();

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Dashboard</h4>
        <p className="text-muted mb-0 small">Welcome back! Here's your financial overview.</p>
      </div>

      <SummaryCardsAlt transactions={transactions} />

      <div className="row g-3 mb-4">
        <div className="col-12 col-lg-7">
          <BalanceTrendChart transactions={transactions} />
        </div>
        <div className="col-12 col-lg-5">
          <CategoryChart transactions={transactions} />
        </div>
      </div>

      <RecentTransactions transactions={transactions} onViewAll={() => setActivePage('transactions')} />
    </div>
  );
}
