
import Navbar from '../components/Navbar';

function Prediction() {
  const suggestions = [
    { name: 'Food & Dining', current: 6500, saving: 1500 },
    { name: 'Shopping', current: 5000, saving: 1200 },
    { name: 'Travel', current: 3500, saving: 800 },
    { name: 'Entertainment', current: 2500, saving: 500 }
  ];

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">✦ MACHINE LEARNING ANALYSIS</span>
        <h1 style={{ marginTop: 20 }}>Expense Prediction</h1>
        <p style={{ marginTop: 10 }}>
          Understand your future spending and plan smarter.
        </p>

        <article className="preview-card" style={{ marginTop: 30 }}>
          <span className="tag">NEXT MONTH FORECAST</span>
          <h1 style={{ fontSize: 42, marginTop: 20 }}>₹23,150</h1>
          <p>Predicted expenses for January 2027</p>
          <div className="saving-tip" style={{ marginTop: 20 }}>
            ✦ Potential savings: ₹3,500
          </div>
          <p style={{ marginTop: 15 }}>
            Prediction method: Linear Regression
          </p>
        </article>

        <h2 style={{ marginTop: 40 }}>Smart Saving Suggestions</h2>
        <p style={{ marginTop: 8 }}>
          Suggested spending reductions by category.
        </p>

        <div className="feature-grid" style={{ marginTop: 25 }}>
          {suggestions.map(item => (
            <article className="feature-card" key={item.name}>
              <h3>{item.name}</h3>
              <p style={{ marginTop: 12 }}>
                Current spending: ₹{item.current.toLocaleString('en-IN')}
              </p>
              <h2 style={{ color: '#0f7043', marginTop: 15 }}>
                Save ₹{item.saving.toLocaleString('en-IN')}
              </h2>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Prediction;
