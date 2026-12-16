
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { Link, Navigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

function Dashboard() {
  const { t } = useLanguage();
  const token = localStorage.getItem('token');

  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    savings: 0,
    transactionCount: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchSummary() {
      if (!token) return;

      try {
        const response = await fetch(
          'https://rupeesenseml.onrender.com/api/dashboard/summary',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load dashboard');
        }

        setSummary(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchSummary();
  }, [token]);

  const formatMoney = (amount) =>
    `₹${Number(amount).toLocaleString('en-IN')}`;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">DECEMBER 2026 · OVERVIEW</span>

        <h1 style={{ marginTop: 20 }}>{t('welcome')}</h1>

        <p style={{ marginTop: 10 }}>
          {t('financeSummary')}
        </p>

        {loading ? (
          <p style={{ marginTop: 25 }}>{t('loadingDashboard')}</p>
        ) : error ? (
          <p style={{ marginTop: 25, color: 'red' }}>{error}</p>
        ) : (
          <>
            <div className="feature-grid dashboard-grid">
              <article className="feature-card">
                <p>{t('currentBalance')}</p>
                <h2>{formatMoney(summary.balance)}</h2>
                <span>{t('incomeMinusExpenses')}</span>
              </article>

              <article className="feature-card">
                <p>{t('totalIncome')}</p>
                <h2>{formatMoney(summary.totalIncome)}</h2>
                <span>{t('recordedIncome')}</span>
              </article>

              <article className="feature-card">
                <p>{t('totalExpenses')}</p>
                <h2>{formatMoney(summary.totalExpenses)}</h2>
                <span>{t('recordedExpenses')}</span>
              </article>

              <article className="feature-card">
                <p>{t('totalSavings')}</p>
                <h2>{formatMoney(summary.savings)}</h2>
                <span>{t('incomeMinusExpenses')}</span>
              </article>
            </div>

            <p style={{ marginTop: 20 }}>
              {t('totalTransactions')}: {summary.transactionCount}
            </p>
          </>
        )}

        <article className="preview-card" style={{ marginTop: 30 }}>
          <span className="tag">✦ {t('mlForecast')}</span>
          <h2 style={{ marginTop: 15 }}>
            {t('nextMonthPrediction')}
          </h2>
          <h1 style={{ fontSize: 40, marginTop: 15 }}>₹23,150</h1>
          <p>{t('estimatedExpenses')}</p>

          <Link
            to="/prediction"
            className="primary-btn"
            style={{ marginTop: 20 }}
          >
            {t('viewPrediction')} →
          </Link>
        </article>

        <div className="hero-actions" style={{ marginTop: 30 }}>
          <Link to="/add-expense" className="primary-btn">
            + {t('addTransaction')}
          </Link>

          <Link to="/history" className="secondary-btn">
            {t('viewHistory')}
          </Link>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;

