
import { useState } from 'react';
import Navbar from '../components/Navbar';

function Goals() {
  const [goals, setGoals] = useState(() =>
    JSON.parse(localStorage.getItem('savingsGoals') || '[]')
  );

  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [saved, setSaved] = useState('');

  function addGoal(e) {
    e.preventDefault();

    const newGoal = {
      id: Date.now(),
      name,
      target: Number(target),
      saved: Number(saved)
    };

    const updated = [...goals, newGoal];
    setGoals(updated);
    localStorage.setItem('savingsGoals', JSON.stringify(updated));

    setName('');
    setTarget('');
    setSaved('');
  }

  function deleteGoal(id) {
    const updated = goals.filter(goal => goal.id !== id);
    setGoals(updated);
    localStorage.setItem('savingsGoals', JSON.stringify(updated));
  }

  const expenses = JSON.parse(
    localStorage.getItem('transactions') || '[]'
  ).filter(item => item.type === 'Expense');

  const categoryTotals = {};

  expenses.forEach(item => {
    categoryTotals[item.category] =
      (categoryTotals[item.category] || 0) + Number(item.amount);
  });

  const highestCategory = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">BUILD YOUR FINANCIAL FUTURE</span>
        <h1 style={{ marginTop: 20 }}>Savings Goals & Alerts</h1>
        <p style={{ marginTop: 10 }}>
          Set targets and monitor your savings progress.
        </p>

        <form
          onSubmit={addGoal}
          className="feature-card"
          style={{ maxWidth: 600, margin: '30px auto' }}
        >
          <h2>Create a Savings Goal</h2>

          <label>Goal Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Example: Buy a Laptop"
            required
          />

          <label>Target Amount (₹)</label>
          <input
            type="number"
            min="1"
            value={target}
            onChange={e => setTarget(e.target.value)}
            placeholder="Enter target amount"
            required
          />

          <label>Already Saved (₹)</label>
          <input
            type="number"
            min="0"
            value={saved}
            onChange={e => setSaved(e.target.value)}
            placeholder="Enter saved amount"
            required
          />

          <button className="primary-btn" style={{ width: '100%', marginTop: 20 }}>
            Add Savings Goal
          </button>
        </form>

        <h2 style={{ marginTop: 35 }}>Your Goals</h2>

        {goals.length === 0 ? (
          <p style={{ marginTop: 15 }}>No savings goals yet.</p>
        ) : (
          <div className="feature-grid" style={{ marginTop: 20 }}>
            {goals.map(goal => {
              const percentage = Math.min(
                100,
                (goal.saved / goal.target) * 100
              );

              return (
                <article className="feature-card" key={goal.id}>
                  <h3>{goal.name}</h3>
                  <h2 style={{ marginTop: 12 }}>
                    ₹{goal.saved.toLocaleString('en-IN')}
                  </h2>
                  <p>
                    Target: ₹{goal.target.toLocaleString('en-IN')}
                  </p>

                  <div style={{
                    height: 12,
                    background: '#e7eee9',
                    borderRadius: 20,
                    marginTop: 15,
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${percentage}%`,
                      height: '100%',
                      background: '#0f7043'
                    }} />
                  </div>

                  <p style={{ marginTop: 8 }}>
                    {percentage.toFixed(1)}% completed
                  </p>

                  <button
                    className="secondary-btn"
                    style={{ marginTop: 15 }}
                    onClick={() => deleteGoal(goal.id)}
                  >
                    Delete Goal
                  </button>
                </article>
              );
            })}
          </div>
        )}

        <article className="preview-card" style={{ marginTop: 35 }}>
          <h2>Spending Alert</h2>

          {highestCategory ? (
            <p style={{ marginTop: 15 }}>
              Your highest spending category is
              {' '}<strong>{highestCategory[0]}</strong>
              {' '}at ₹{highestCategory[1].toLocaleString('en-IN')}.
              Review this category to identify possible savings.
            </p>
          ) : (
            <p style={{ marginTop: 15 }}>
              Add expenses to receive spending insights.
            </p>
          )}
        </article>
      </main>
    </div>
  );
}

export default Goals;
