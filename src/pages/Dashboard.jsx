
import Navbar from '../components/Navbar';

function Dashboard() {
  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">DECEMBER 2026 · OVERVIEW</span>
        <h1 style={{ marginTop: 20 }}>Welcome Back!</h1>
        <p style={{ marginTop: 10 }}>
          Here's your personal finance summary.
        </p>

        <div className="feature-grid dashboard-grid">
          <article className="feature-card">
            <p>Current Balance</p>
            <h2>₹38,450</h2>
            <span>Available balance</span>
          </article>

          <article className="feature-card">
            <p>Total Income</p>
            <h2>₹57,650</h2>
            <span>This month</span>
          </article>

          <article className="feature-card">
            <p>Total Expenses</p>
            <h2>₹19,200</h2>
            <span>This month</span>
          </article>

          <article className="feature-card">
            <p>Total Savings</p>
            <h2>₹14,250</h2>
            <span>Saved this month</span>
          </article>
        </div>

        <article className="preview-card" style={{ marginTop: 30 }}>
          <span className="tag">✦ MACHINE LEARNING FORECAST</span>
          <h2 style={{ marginTop: 15 }}>Next Month Prediction</h2>
          <h1 style={{ fontSize: 40, marginTop: 15 }}>₹23,150</h1>
          <p>Estimated expenses for next month.</p>

          <a href="/prediction" className="primary-btn"
            style={{ marginTop: 20 }}>
            View Prediction →
          </a>
        </article>

        <div className="hero-actions" style={{ marginTop: 30 }}>
          <a href="/add-expense" className="primary-btn">
            + Add Transaction
          </a>
          <a href="/history" className="secondary-btn">
            View History
          </a>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
