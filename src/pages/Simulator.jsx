
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

function Simulator() {
  const { t, language } = useLanguage();

  const [income, setIncome] = useState(0);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

  async function fetchTransactions() {
    try {
      const token = localStorage.getItem('token');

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
        throw new Error(data.message || t('unableToLoadTransactions'));
      }

      const incomeTotal = data
        .filter(item => item.type === 'income')
        .reduce((sum, item) => sum + Number(item.amount), 0);

      const expenseTotals = {};

      data
        .filter(item => item.type === 'expense')
        .forEach(item => {
          expenseTotals[item.category] =
            (expenseTotals[item.category] || 0) +
            Number(item.amount);
        });

      setIncome(incomeTotal);

      setCategories(
        Object.entries(expenseTotals).map(([name, value]) => ({
          name,
          value,
          original: value
        }))
      );

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  function updateCategory(index, newValue) {
    setCategories(prev =>
      prev.map((item, i) =>
        i === index ? { ...item, value: newValue } : item
      )
    );
  }

  const totalExpenses = categories.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const originalExpenses = categories.reduce(
    (sum, item) => sum + item.original,
    0
  );

  const remaining = income - totalExpenses;

  const savingsPercentage = income > 0
    ? (remaining / income) * 100
    : 0;

  const savingsDifference = originalExpenses - totalExpenses;

  const categoryLabel = name => {
    const key = name?.toLowerCase();
    const translated = t(key);
    return translated === key ? name : translated;
  };

  const formatAmount = amount =>
    amount.toLocaleString(language === 'te' ? 'te-IN' : 'en-IN');

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">✦ {t('budgetPlanner')}</span>

        <h1 style={{ marginTop: 20 }}>
          {t('budgetSimulator')}
        </h1>

        <p style={{ marginTop: 10 }}>
          {t('simulatorDescription')}
        </p>

        {loading ? (
          <p style={{ marginTop: 30 }}>
            {t('loadingFinancialData')}
          </p>
        ) : (
          <>
            {message && (
              <p style={{ marginTop: 15, color: '#c0392b' }}>
                {message}
              </p>
            )}

            <article className="feature-card" style={{ marginTop: 30 }}>
              <label>{t('actualMonthlyIncome')} (₹)</label>

              <h2 style={{ marginTop: 10 }}>
                ₹{formatAmount(income)}
              </h2>

              <h2 style={{ marginTop: 30 }}>
                {t('adjustExpenses')}
              </h2>

              {categories.length === 0 ? (
                <p style={{ marginTop: 20 }}>
                  {t('noExpenseTransactions')}
                </p>
              ) : (
                categories.map((item, index) => (
                  <div key={item.name} style={{ marginTop: 25 }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 10
                    }}>
                      <strong>{categoryLabel(item.name)}</strong>

                      <strong>
                        ₹{formatAmount(item.value)}
                      </strong>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max={Math.max(20000, item.original)}
                      step="100"
                      value={item.value}
                      onChange={e =>
                        updateCategory(index, Number(e.target.value))
                      }
                      style={{
                        width: '100%',
                        marginTop: 12
                      }}
                    />

                    <p style={{ fontSize: 13, marginTop: 5 }}>
                      {t('actual')}: ₹{formatAmount(item.original)}
                    </p>
                  </div>
                ))
              )}
            </article>

            <div className="feature-grid" style={{ marginTop: 30 }}>
              <article className="feature-card">
                <p>{t('estimatedExpenses')}</p>
                <h2>₹{formatAmount(totalExpenses)}</h2>
              </article>

              <article className="feature-card">
                <p>{t('remainingBalance')}</p>
                <h2 style={{
                  color: remaining >= 0 ? '#0f7043' : '#c0392b'
                }}>
                  ₹{formatAmount(remaining)}
                </h2>
              </article>

              <article className="feature-card">
                <p>{t('potentialSavings')}</p>
                <h2>{savingsPercentage.toFixed(1)}%</h2>
              </article>
            </div>

            <article className="preview-card" style={{ marginTop: 30 }}>
              <h2>{t('simulationResult')}</h2>

              <p style={{ marginTop: 12 }}>
                {remaining >= 0
                  ? `${t('estimatedRemaining')} ₹${formatAmount(remaining)}.`
                  : `${t('expensesExceed')} ₹${formatAmount(Math.abs(remaining))}. ${t('considerReducing')}`
                }
              </p>

              <p style={{ marginTop: 12 }}>
                {savingsDifference > 0
                  ? `${t('additionalSavings')} ₹${formatAmount(savingsDifference)} ${t('comparedWithActual')}`
                  : savingsDifference < 0
                    ? `${t('expensesIncreased')} ₹${formatAmount(Math.abs(savingsDifference))}.`
                    : t('expensesMatch')
                }
              </p>

              <button
                className="secondary-btn"
                style={{ marginTop: 20 }}
                onClick={() =>
                  setCategories(prev =>
                    prev.map(item => ({
                      ...item,
                      value: item.original
                    }))
                  )
                }
              >
                {t('resetSimulation')}
              </button>
            </article>
          </>
        )}
      </main>
    </div>
  );
}

export default Simulator;

