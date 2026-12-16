
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

function Landing() {
  const { t, language } = useLanguage();

  const [summary, setSummary] = useState(null);

  const token = localStorage.getItem('token');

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

        if (response.ok) {
          const data = await response.json();
          setSummary(data);
        }
      } catch (error) {
        console.log('Landing data error:', error.message);
      }
    }

    fetchSummary();
  }, [token]);

  const formatMoney = value =>
    `₹${Number(value || 0).toLocaleString(
      language === 'te' ? 'te-IN' : 'en-IN'
    )}`;

  return (
    <div className="app">
      <Navbar />

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="tag">
              ✦ {t('smartPersonalFinance')}
            </span>

            <h1>
              {t('trackEveryRupee')}
              <br />
              <span>{t('predictNextMonth')}</span>
            </h1>

            <p>
              {t('landingDescription')}
            </p>

            <div className="hero-actions">
              <Link
                to={token ? '/dashboard' : '/login'}
                className="primary-btn"
              >
                {token ? t('openDashboard') : t('getStarted')}
              </Link>

              <a href="#features" className="secondary-btn">
                {t('exploreFeatures')}
              </a>
            </div>

            <div className="landing-stats">
              <div>
                <h3>{t('smartTracking')}</h3>
                <p>{t('expenseTracking')}</p>
              </div>

              <div>
                <h3>Forecast</h3>
                <p>{t('expenseAnalysis')}</p>
              </div>

              <div>
                <h3>Personal</h3>
                <p>{t('savingInsights')}</p>
              </div>
            </div>
          </div>

          <div className="preview-card landing-preview">
            <small>{t('financialPreview')}</small>

            {token && summary ? (
              <>
                <p>{t('yourCurrentBalance')}</p>
                <h2>{formatMoney(summary.balance)}</h2>

                <div className="saving-tip">
                  ✦ {t('savingTip')}
                </div>

                <div className="landing-mini-card">
                  <span>{t('totalIncome')}</span>
                  <strong>{formatMoney(summary.totalIncome)}</strong>
                </div>

                <div className="landing-mini-card">
                  <span>{t('totalExpenses')}</span>
                  <strong>{formatMoney(summary.totalExpenses)}</strong>
                </div>
              </>
            ) : (
              <>
                <p>{t('startFinancialJourney')}</p>
                <h2>RupeeSense ML</h2>

                <div className="saving-tip">
                  ✦ {t('trackPlanSave')}
                </div>

                <div className="landing-mini-card">
                  <span>{t('smartTracking')}</span>
                  <strong>{t('available')}</strong>
                </div>

                <div className="landing-mini-card">
                  <span>{t('personalInsights')}</span>
                  <strong>{t('available')}</strong>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span className="tag">
              {t('whatRupeeSenseDoes')}
            </span>

            <h2>{t('moneyMadeSmarter')}</h2>

            <p>{t('landingFeaturesDescription')}</p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <h3>₹ {t('expenseTracking')}</h3>
              <p>{t('recordIncomeExpenses')}</p>
            </article>

            <article className="feature-card">
              <h3>✦ {t('expensePredictions')}</h3>
              <p>{t('expensePredictionDescription')}</p>
            </article>

            <article className="feature-card">
              <h3>↗ {t('smartSavings')}</h3>
              <p>{t('discoverSavings')}</p>
            </article>

            <article className="feature-card">
              <h3>▤ {t('analytics')}</h3>
              <p>{t('analyticsDescription')}</p>
            </article>

            <article className="feature-card">
              <h3>◎ {t('savingsGoals')}</h3>
              <p>{t('savingsGoalsDescription')}</p>
            </article>

            <article className="feature-card">
              <h3>◷ {t('budgetSimulator')}</h3>
              <p>{t('budgetSimulatorDescription')}</p>
            </article>

            <article className="feature-card">
              <h3>↻ {t('recurringPayments')}</h3>
              <p>{t('recurringDescription')}</p>
            </article>

            <article className="feature-card">
              <h3>⇧ {t('csvImport')}</h3>
              <p>{t('csvImportDescription')}</p>
            </article>
          </div>
        </section>

        <section className="landing-cta">
          <h2>{t('readyManageMoney')}</h2>
          <p>{t('startTrackingFinances')}</p>

          <Link
            to={token ? '/dashboard' : '/login'}
            className="primary-btn"
          >
            {token ? t('goToDashboard') : t('getStarted')}
          </Link>
        </section>
      </main>
    </div>
  );
}

export default Landing;

