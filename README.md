# FinSight — Finance Dashboard UI

A clean, modern, fully responsive Finance Dashboard built with **React + Vite**, **Bootstrap 5**, and **Chart.js**. Developed as a Frontend Developer Internship assignment.

---

## Live Features

| Feature | Description |
|---|---|
| Dashboard Overview | Summary cards, Balance Trend (Line chart), Spending Breakdown (Doughnut chart) |
| Transactions | Searchable, filterable, sortable table with 30 mock transactions |
| Role-Based UI | Admin can add/edit/delete; Viewer is read-only |
| Insights | Spending analysis, monthly comparison bar chart, 6 insight cards |
| Dark Mode | Full dark/light toggle, persisted in localStorage |
| Data Persistence | All transactions and settings saved to localStorage |
| CSV Export | One-click export of filtered transactions |
| Empty States | Graceful handling when no data matches filters |
| Responsive | Mobile-first, works on all screen sizes |

---

## Tech Stack

- **React 18** – Functional components, hooks
- **Vite** – Fast development server & build tool
- **Bootstrap 5** – Responsive layout, components
- **Bootstrap Icons** – Icon library
- **Chart.js + react-chartjs-2** – Line, Doughnut, Bar charts
- **Context API** – Global state management
- **localStorage** – Data persistence

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── Navbar.jsx          # Top navigation, role switcher, dark mode
│   ├── dashboard/
│   │   ├── SummaryCards.jsx    # Total Balance / Income / Expenses / Savings Rate
│   │   ├── BalanceTrendChart.jsx # Line chart – 6-month balance trend
│   │   ├── CategoryChart.jsx   # Doughnut chart – spending by category
│   │   └── RecentTransactions.jsx # Latest 6 transactions
│   ├── transactions/
│   │   ├── TransactionTable.jsx # Sortable table with edit/delete (Admin)
│   │   └── TransactionModal.jsx # Add / Edit modal form with validation
│   └── insights/
│       ├── InsightCards.jsx    # 6 smart insight cards
│       └── MonthlyComparisonChart.jsx # Bar chart – income vs expenses by month
├── pages/
│   ├── DashboardPage.jsx
│   ├── TransactionsPage.jsx
│   └── InsightsPage.jsx
├── context/
│   └── AppContext.jsx          # Global state: transactions, role, dark mode
├── hooks/
│   └── useTransactions.js      # Search, filter, sort logic
├── data/
│   └── transactions.js         # 30 mock transactions + category config
├── utils/
│   └── finance.js              # formatCurrency, getSummary, groupByMonth, etc.
├── App.jsx
├── main.jsx
└── index.css                   # Global styles, dark mode overrides, animations
```

---

## Setup & Installation

### Prerequisites
- Node.js **v18+**
- npm **v9+**

### Steps

```bash
# 1. Unzip the project
unzip finsight-dashboard.zip
cd finsight-dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for production

```bash
npm run build
npm run preview
```

---

## Role-Based UI

Switch roles using the **dropdown in the top navigation bar**.

| Role | Permissions |
|---|---|
| **Admin** | View dashboard, add transactions, edit transactions, delete transactions, export CSV |
| **Viewer** | View dashboard and transactions (read-only), export CSV |

Role is stored in `localStorage` so it persists across page refreshes.

When in Viewer mode, the **Add Transaction** button is hidden and the **Edit / Delete** action columns are removed from the table. A blue info banner reminds the user they are in read-only mode.

---

## State Management

State is managed via **React Context API** (`AppContext`):

- `transactions` — Array of all transaction objects
- `role` — Current user role (`'Admin'` | `'Viewer'`)
- `darkMode` — Boolean for dark/light mode

All state is persisted to `localStorage` automatically on every change.

Custom hook `useTransactions` (in `hooks/`) handles search, filter by type/category, and sort by date/amount — keeping the page component clean.

---

## Data

Mock data includes **30 transactions** spanning November 2025 – March 2026, with categories:

`Food · Salary · Shopping · Travel · Health · Entertainment · Utilities · Investment`

To reset data to the original mock set, you can clear `localStorage` in your browser DevTools (`Application → Local Storage → Clear`).

---

## Author

**Rohit Kumar Pandey**  
Frontend Developer Intern Assignment  
Zorvyn FinTech Pvt. Ltd.
