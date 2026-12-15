
import { useMemo } from 'react';
import Navbar from '../components/Navbar';

function Charts() {
  const transactions = JSON.parse(
    localStorage.getItem('transactions') || '[]'
  );

  const expenses = transactions.filter(
    item => item.type === 'Expense'
  );

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + Number(item.amount), 0
  );

  const categoryData = useMemo(() => {
    const totals = {};

    expenses.forEach(item => {
      totals[item.category] =
        (totals[item.category] || 0) + Number(item.amount);
    });

    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, []);

  const colors = ['#0f5132', '#fe932c', '#4b8b68', '#d49b45', '#78a68b'];

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">FINANCIAL INSIGHTS</span>
        <h1 style={{ marginTop: 20 }}>Charts & Analytics</h1>
        <p style={{ marginTop: 10 }}>
          Understand where your money goes.
        </p>

        <div className="feature-grid" style={{ marginTop: 30 }}>
          <article className="feature-card">
            <p>Total Expenses</p>
            <h2>₹{totalExpenses.toLocaleString('en-IN')}</h2>
          </article>

          <article className="feature-card">
            <p>Categories</p>
            <h2>{categoryData.length}</h2>
          </article>
        </div>

        <article className="preview-card" style={{ marginTop: 30 }}>
          <h2>Spending by Category</h2>

          {categoryData.length === 0 ? (
            <p style={{ marginTop: 20 }}>
              Add expenses to view your analytics.
            </p>
          ) : (
            categoryData.map(([category, amount], index) => {
              const percentage = totalExpenses
                ? (amount / totalExpenses) * 100
                : 0;

              return (
                <div key={category} style={{ marginTop: 22 }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 10
                  }}>
                    <strong>{category}</strong>
                    <span>₹{amount.toLocaleString('en-IN')}</span>
                  </div>

                  <div style={{
                    height: 12,
                    background: '#e7eee9',
                    borderRadius: 20,
                    marginTop: 9,
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${percentage}%`,
                      height: '100%',
                      background: colors[index % colors.length],
                      borderRadius: 20
                    }} />
                  </div>

                  <small>{percentage.toFixed(1)}% of expenses</small>
                </div>
              );
            })
          )}
        </article>
      </main>
    </div>
  );
}

export default Charts;
