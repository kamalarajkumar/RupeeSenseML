
import Navbar from '../components/Navbar';

function Landing() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="tag">✦ SMART PERSONAL FINANCE</span>

            <h1>
              Track every rupee.
              <br />
              <span>Predict next month.</span>
            </h1>

            <p>
              Take control of your money with intelligent expense tracking,
              machine learning predictions and personalized saving insights.
            </p>

            <div className="hero-actions">
              <a href="/dashboard" className="primary-btn">
                Open Dashboard →
              </a>
              <a href="#features" className="secondary-btn">
                Explore Features
              </a>
            </div>

            <div className="landing-stats">
              <div>
                <h3>Smart</h3>
                <p>Expense Tracking</p>
              </div>
              <div>
                <h3>ML Based</h3>
                <p>Expense Forecast</p>
              </div>
              <div>
                <h3>Personal</h3>
                <p>Saving Insights</p>
              </div>
            </div>
          </div>

          <div className="preview-card landing-preview">
            <small>YOUR FINANCIAL PREVIEW</small>
            <p>Predicted Next Month Expenses</p>
            <h2>₹23,150</h2>

            <div className="saving-tip">
              ✦ You could save ₹3,500 next month.
            </div>

            <div className="landing-mini-card">
              <span>Monthly Income</span>
              <strong>₹57,650</strong>
            </div>

            <div className="landing-mini-card">
              <span>Monthly Expenses</span>
              <strong>₹19,200</strong>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span className="tag">WHAT RUPEESENSE DOES</span>
            <h2>Your money, made smarter.</h2>
            <p>Everything you need to understand and improve your finances.</p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <h3>₹ Expense Tracking</h3>
              <p>Record daily income and expenses in one place.</p>
            </article>

            <article className="feature-card">
              <h3>✦ ML Predictions</h3>
              <p>Forecast upcoming expenses using spending patterns.</p>
            </article>

            <article className="feature-card">
              <h3>↗ Smart Savings</h3>
              <p>Discover personalized ways to save more money.</p>
            </article>

            <article className="feature-card">
              <h3>▤ Analytics</h3>
              <p>Understand your spending through category insights.</p>
            </article>

            <article className="feature-card">
              <h3>◎ Savings Goals</h3>
              <p>Set financial goals and monitor your progress.</p>
            </article>

            <article className="feature-card">
              <h3>◷ Budget Simulator</h3>
              <p>Try different budgets and compare possible savings.</p>
            </article>
          </div>
        </section>

        <section className="landing-cta">
          <h2>Ready to manage your money smarter?</h2>
          <p>Start tracking your finances with RupeeSense ML.</p>
          <a href="/dashboard" className="primary-btn">
            Get Started →
          </a>
        </section>
      </main>
    </div>
  );
}

export default Landing;
