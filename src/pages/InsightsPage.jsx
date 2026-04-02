import React from 'react';
import { useApp } from '../context/AppContext';
import InsightCards from '../components/insights/InsightCards';
import MonthlyComparisonChart from '../components/insights/MonthlyComparisonChart';
import CategoryChart from '../components/dashboard/CategoryChart';

export default function InsightsPage() {
  const { transactions } = useApp();

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Insights</h4>
        <p className="text-muted mb-0 small">Smart analysis of your spending patterns.</p>
      </div>

      <InsightCards transactions={transactions} />

      <div className="row g-3 mt-1">
        <div className="col-12 col-lg-7">
          <MonthlyComparisonChart transactions={transactions} />
        </div>
        <div className="col-12 col-lg-5">
          <CategoryChart transactions={transactions} />
        </div>
      </div>
    </div>
  );
}
