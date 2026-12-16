
import { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import { Link, Navigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const BUDGET_LIMIT = 25000;

const money = value =>
  `₹${Math.round(value).toLocaleString('en-IN')}`;

function linearRegression(values) {
  if (!values.length) return 0;

  const n = values.length;
  const xMean = (n - 1) / 2;
  const yMean = values.reduce((sum, value) => sum + value, 0) / n;

  let numerator = 0;
  let denominator = 0;

  values.forEach((value, index) => {
    numerator += (index - xMean) * (value - yMean);
    denominator += (index - xMean) ** 2;
  });

  const slope = denominator ? numerator / denominator : 0;
  const intercept = yMean - slope * xMean;

  return Math.max(0, intercept + slope * n);
}

function Prediction() {
  const { t, language } = useLanguage();
  const token = localStorage.getItem('token');

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const locale = language === 'te' ? 'te-IN' : 'en-IN';

  useEffect(() => {
    if (!token) return;

    async function fetchTransactions() {
      try {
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
          throw new Error(data.message || t('unableToLoadPrediction'));
        }

        setTransactions(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTransactions();
  }, [token]);

  const expenses = transactions.filter(
    item => item.type === 'expense'
  );

  const analytics = useMemo(() => {
    const now = new Date();
    const months = [];

    for (let i = 3; i >= 0; i--) {
      months.push(
        new Date(now.getFullYear(), now.getMonth() - i, 1)
      );
    }

    const monthlyTotals = months.map(month => {
      return expenses
        .filter(item => {
          const date = new Date(item.date);

          return (
            date.getFullYear() === month.getFullYear() &&
            date.getMonth() === month.getMonth()
          );
        })
        .reduce((sum, item) => sum + Number(item.amount), 0);
    });

    const forecast = Math.round(linearRegression(monthlyTotals));

    const currentMonthExpenses = expenses.filter(item => {
      const date = new Date(item.date);

      return (
        date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth()
      );
    });

    const currentSpent = currentMonthExpenses.reduce(
      (sum, item) => sum + Number(item.amount), 0
    );

    const daysElapsed = now.getDate();
    const daysInMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0
    ).getDate();

    const dailyBurn = currentSpent / daysElapsed;
    const safeDailyPace = BUDGET_LIMIT / daysInMonth;

    let risk = 'On Track';

    if (dailyBurn > safeDailyPace * 1.15) {
      risk = 'High Risk';
    } else if (dailyBurn > safeDailyPace) {
      risk = 'Moderate Risk';
    }

    const categoryTotals = {};

    currentMonthExpenses.forEach(item => {
      categoryTotals[item.category] =
        (categoryTotals[item.category] || 0) + Number(item.amount);
    });

    const suggestions = Object.entries(categoryTotals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, amount]) => ({
        name,
        current: amount,
        saving: Math.round(amount * 0.20),
        cap: Math.round(amount * 0.80)
      }));

    return {
      months,
      monthlyTotals,
      forecast,
      currentSpent,
      dailyBurn,
      safeDailyPace,
      risk,
      suggestions,
      totalSavings: suggestions.reduce(
        (sum, item) => sum + item.saving, 0
      )
    };
  }, [transactions]);

  const chartValues = [
    ...analytics.monthlyTotals,
    analytics.forecast
  ];

  const maxChartValue = Math.max(...chartValues, 1);

  const nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1);

  const forecastMonth = nextMonth.toLocaleDateString(locale, {
    month: 'long',
    year: 'numeric'
  });

  const monthLabels = analytics.months.map(month =>
    month.toLocaleDateString(locale, { month: 'short' })
  );

  const riskColor =
    analytics.risk === 'High Risk' ? '#f28b24' :
    analytics.risk === 'Moderate Risk' ? '#d49b45' :
    '#0f7043';

  const riskLabel = {
    'High Risk': t('highRisk'),
    'Moderate Risk': t('moderateRisk'),
    'On Track': t('onTrack')
  }[analytics.risk];

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app prediction-page">
      <Navbar />

      <main className="prediction-container">
        <div className="prediction-heading">
          <div>
            <span className="tag">✦ {t('machineLearning')}</span>
            <h1>{t('mlPredictions')}</h1>
            <p>
              {new Date().toLocaleDateString(locale, {
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </div>
          <span className="prediction-icon">✦</span>
        </div>

        {loading ? (
          <p>{t('loadingPredictions')}</p>
        ) : error ? (
          <p className="prediction-error">{error}</p>
        ) : (
          <>
            <section className="prediction-card forecast-card">
              <div className="forecast-top">
                <div>
                  <p>{t('nextMonthExpense')}</p>
                  <h2>{money(analytics.forecast)}</h2>
                </div>
                <span className="model-label">
                  {t('linearRegression')}
                </span>
              </div>

              <div className="forecast-chart">
                {chartValues.map((value, index) => {
                  const isForecast = index === 4;
                  const height = Math.max(
                    8,
                    (value / maxChartValue) * 100
                  );

                  return (
                    <div className="chart-column" key={index}>
                      <span className="chart-value">
                        {value >= 1000
                          ? `${(value / 1000).toFixed(1)}k`
                          : Math.round(value)}
                      </span>

                      <div className="chart-bar-area">
                        <div
                          className={`chart-bar ${isForecast ? 'forecast-bar' : ''}`}
                          style={{ height: `${height}%` }}
                        />
                      </div>

                      <small>
                        {isForecast ? t('next') : monthLabels[index]}
                      </small>
                    </div>
                  );
                })}
              </div>

              <p className="forecast-caption">
                {t('estimatedFor')} {forecastMonth}
              </p>
            </section>

            <section className="prediction-card risk-card">
              <div className="risk-heading">
                <h3>{t('budgetRisk')}</h3>
                <span style={{ background: riskColor }}>
                  {analytics.risk === 'High Risk' ? '⚠ ' : ''}
                  {riskLabel}
                </span>
              </div>

              <p>
                {t('dailySpending')} {money(analytics.dailyBurn)}/day
                {' '}{t('againstSafePace')} {money(analytics.safeDailyPace)}/day
                {' '}for your {money(BUDGET_LIMIT)} {t('monthlyLimit')}
              </p>

              <div className="budget-progress">
                <div
                  style={{
                    width: `${Math.min(
                      100,
                      (analytics.currentSpent / BUDGET_LIMIT) * 100
                    )}%`
                  }}
                />
              </div>

              <small>
                {t('thisMonthSpent')}: {money(analytics.currentSpent)} / {money(BUDGET_LIMIT)}
              </small>
            </section>

            <section className="suggestion-section">
              <div className="suggestion-heading">
                <div>
                  <h2>{t('smartSuggestions')}</h2>
                  <p>{t('reduceBy20')}</p>
                </div>
                <strong>+{money(analytics.totalSavings)}/mo</strong>
              </div>

              {analytics.suggestions.length === 0 ? (
                <article className="prediction-card">
                  {t('noExpenses')}
                  {' '}
                  {t('addTransactionsForSuggestions')}
                </article>
              ) : (
                analytics.suggestions.map(item => (
                  <article
                    className="prediction-card suggestion-card"
                    key={item.name}
                  >
                    <div>
                      <h3>
                        {t('reduce')} {t(item.name.toLowerCase()) === item.name.toLowerCase()
                          ? item.name
                          : t(item.name.toLowerCase())} {t('by20')}
                      </h3>
                      <p>{t('currentSpend')}: {money(item.current)}</p>
                    </div>

                    <div className="suggestion-action">
                      <strong>+{money(item.saving)}</strong>
                      <span>{t('potentialSavings')}</span>
                      <small>{t('targetCap')}: {money(item.cap)}</small>
                    </div>
                  </article>
                ))
              )}
            </section>
          </>
        )}
      </main>

      <nav className="prediction-bottom-nav">
        <Link to="/dashboard">⌂<span>{t('home')}</span></Link>
        <Link to="/add-expense">⊕<span>{t('addExpense')}</span></Link>
        <Link className="active" to="/prediction">▣<span>{t('predict')}</span></Link>
        <Link to="/history">▤<span>{t('history')}</span></Link>
      </nav>
    </div>
  );
}

export default Prediction;

