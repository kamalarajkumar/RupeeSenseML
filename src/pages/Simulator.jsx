
import { useState } from 'react';
import Navbar from '../components/Navbar';

function Simulator() {
  const [income, setIncome] = useState(57650);
  const [food, setFood] = useState(6500);
  const [shopping, setShopping] = useState(5000);
  const [travel, setTravel] = useState(3500);
  const [bills, setBills] = useState(4200);

  const totalExpenses = food + shopping + travel + bills;
  const remaining = income - totalExpenses;
  const savingsPercentage = income > 0
    ? (remaining / income) * 100
    : 0;

  const categories = [
    { name: 'Food & Dining', value: food, setter: setFood },
    { name: 'Shopping', value: shopping, setter: setShopping },
    { name: 'Travel', value: travel, setter: setTravel },
    { name: 'Bills', value: bills, setter: setBills }
  ];

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">✦ SMART BUDGET PLANNER</span>
        <h1 style={{ marginTop: 20 }}>What-If Budget Simulator</h1>
        <p style={{ marginTop: 10 }}>
          Adjust your spending and see how much you could save.
        </p>

        <article className="feature-card" style={{ marginTop: 30 }}>
          <label>Monthly Income (₹)</label>
          <input
            type="number"
            min="0"
            value={income}
            onChange={e => setIncome(Math.max(0, Number(e.target.value)))}
          />

          <h2 style={{ marginTop: 30 }}>Adjust Your Expenses</h2>

          {categories.map(item => (
            <div key={item.name} style={{ marginTop: 25 }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 10
              }}>
                <strong>{item.name}</strong>
                <strong>₹{item.value.toLocaleString('en-IN')}</strong>
              </div>

              <input
                type="range"
                min="0"
                max="20000"
                step="100"
                value={item.value}
                onChange={e => item.setter(Number(e.target.value))}
                style={{ width: '100%', marginTop: 12 }}
              />
            </div>
          ))}
        </article>

        <div className="feature-grid" style={{ marginTop: 30 }}>
          <article className="feature-card">
            <p>Estimated Expenses</p>
            <h2>₹{totalExpenses.toLocaleString('en-IN')}</h2>
          </article>

          <article className="feature-card">
            <p>Remaining Balance</p>
            <h2 style={{
              color: remaining >= 0 ? '#0f7043' : '#c0392b'
            }}>
              ₹{remaining.toLocaleString('en-IN')}
            </h2>
          </article>

          <article className="feature-card">
            <p>Potential Savings</p>
            <h2>{savingsPercentage.toFixed(1)}%</h2>
          </article>
        </div>

        <article className="preview-card" style={{ marginTop: 30 }}>
          <h2>Simulation Result</h2>
          <p style={{ marginTop: 12 }}>
            {remaining >= 0
              ? `Your estimated remaining balance is ₹${remaining.toLocaleString('en-IN')}.`
              : `Your expenses exceed your income by ₹${Math.abs(remaining).toLocaleString('en-IN')}. Consider reducing your spending.`
            }
          </p>
        </article>
      </main>
    </div>
  );
}

export default Simulator;
