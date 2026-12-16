
import { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

function Charts() {
  const { t } = useLanguage();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const token = localStorage.getItem('token');

        if (!token) {
          throw new Error(t('pleaseLogin'));
        }

        const response = await fetch(
          'https://rupeesenseml.onrender.com/api/expenses',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || t('unableToLoadAnalytics'));
        }

        setTransactions(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTransactions();
  }, []);

  const expenses = transactions.filter(
    item => item.type === 'expense'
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
  }, [transactions]);

  const colors = ['#0f5132', '#fe932c', '#4b8b68', '#d49b45', '#78a68b'];

  const categoryLabel = name => {
    const key = name?.toLowerCase();
    const translated = t(key);
    return translated === key ? name : translated;
  };

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">{t('financialInsights')}</span>

        <h1 style={{ marginTop: 20 }}>{t('chartsAnalytics')}</h1>

        <p style={{ marginTop: 10 }}>
          {t('moneyGoes')}
        </p>

        {loading ? (
          <p style={{ marginTop: 30 }}>{t('loadingAnalytics')}</p>
        ) : error ? (
          <p style={{ color: 'red', marginTop: 30 }}>{error}</p>
        ) : (
          <>
            <div className="feature-grid" style={{ marginTop: 30 }}>
              <article className="feature-card">
                <p>{t('totalExpenses')}</p>
                <h2>
                  ₹{totalExpenses.toLocaleString('en-IN')}
                </h2>
              </article>

              <article className="feature-card">
                <p>{t('categories')}</p>
                <h2>{categoryData.length}</h2>
              </article>
            </div>

            <article className="preview-card" style={{ marginTop: 30 }}>
              <h2>{t('spendingByCategory')}</h2>

              {categoryData.length === 0 ? (
                <p style={{ marginTop: 20 }}>
                  {t('addExpensesAnalytics')}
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
                        <strong>{categoryLabel(category)}</strong>
                        <span>
                          ₹{amount.toLocaleString('en-IN')}
                        </span>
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

                      <small>
                        {percentage.toFixed(1)}% {t('ofExpenses')}
                      </small>
                    </div>
                  );
                })
              )}
            </article>
          </>
        )}
      </main>
    </div>
  );
}

export default Charts;

