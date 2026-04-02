import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import InsightsPage from './pages/InsightsPage';

function AppContent() {
  const [activePage, setActivePage] = useState('dashboard');

  const pages = {
    dashboard:    <DashboardPage setActivePage={setActivePage} />,
    transactions: <TransactionsPage />,
    insights:     <InsightsPage />,
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="container-fluid px-3 px-md-4 py-4" style={{ maxWidth: 1400 }}>
        {pages[activePage]}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
