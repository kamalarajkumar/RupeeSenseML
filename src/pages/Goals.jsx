
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

function Goals() {
  const { t } = useLanguage();

  const [goals, setGoals] = useState([]);
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [saved, setSaved] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [progressInputs, setProgressInputs] = useState({});

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchGoals();
    fetchExpenses();
  }, []);

  async function fetchGoals() {
    try {
      const response = await fetch(
        'https://rupeesenseml.onrender.com/api/goals',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t('unableToLoadGoals'));
      }

      setGoals(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function fetchExpenses() {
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

      if (response.ok) {
        setExpenses(data.filter(item => item.type === 'expense'));
      }
    } catch (error) {
      console.log('Expense loading error:', error.message);
    }
  }

  async function addGoal(e) {
    e.preventDefault();
    setMessage('');

    if (Number(saved) > Number(target)) {
      setMessage(t('savedAmountCannotExceed'));
      return;
    }

    try {
      const response = await fetch(
        'https://rupeesenseml.onrender.com/api/goals',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            name,
            targetAmount: Number(target),
            savedAmount: Number(saved)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t('unableToAddGoal'));
      }

      setGoals(prev => [data, ...prev]);
      setName('');
      setTarget('');
      setSaved('');
      setMessage(t('goalAdded'));
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function updateProgress(id, targetAmount) {
    const newAmount = Number(progressInputs[id]);

    if (
      progressInputs[id] === undefined ||
      !Number.isFinite(newAmount) ||
      newAmount < 0 ||
      newAmount > targetAmount
    ) {
      setMessage(t('validSavingsAmount'));
      return;
    }

    try {
      const response = await fetch(
        `https://rupeesenseml.onrender.com/api/goals/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            savedAmount: newAmount
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t('unableToUpdateProgress'));
      }

      setGoals(prev =>
        prev.map(goal => goal._id === id ? data : goal)
      );

      setProgressInputs(prev => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });

      setMessage(t('progressUpdated'));
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteGoal(id) {
    if (!window.confirm(t('deleteSavingsGoal'))) return;

    try {
      const response = await fetch(
        `https://rupeesenseml.onrender.com/api/goals/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t('unableToDeleteGoal'));
      }

      setGoals(prev => prev.filter(goal => goal._id !== id));
      setMessage(t('goalDeleted'));
    } catch (error) {
      setMessage(error.message);
    }
  }

  const categoryTotals = {};

  expenses.forEach(item => {
    categoryTotals[item.category] =
      (categoryTotals[item.category] || 0) +
      Number(item.amount);
  });

  const highestCategory = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])[0];

  const categoryLabel = name => {
    const key = name?.toLowerCase();
    const translated = t(key);
    return translated === key ? name : translated;
  };

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">{t('financialFuture')}</span>

        <h1 style={{ marginTop: 20 }}>
          {t('savingsGoalsAlerts')}
        </h1>

        <p style={{ marginTop: 10 }}>
          {t('goalsDescription')}
        </p>

        <form
          onSubmit={addGoal}
          className="feature-card"
          style={{ maxWidth: 600, margin: '30px auto' }}
        >
          <h2>{t('createSavingsGoal')}</h2>

          <label>{t('goalName')}</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={t('exampleGoal')}
            required
          />

          <label>{t('targetAmount')} (₹)</label>
          <input
            type="number"
            min="1"
            value={target}
            onChange={e => setTarget(e.target.value)}
            placeholder={t('enterTargetAmount')}
            required
          />

          <label>{t('alreadySaved')} (₹)</label>
          <input
            type="number"
            min="0"
            value={saved}
            onChange={e => setSaved(e.target.value)}
            placeholder={t('enterSavedAmount')}
            required
          />

          <button
            type="submit"
            className="primary-btn"
            style={{ width: '100%', marginTop: 20 }}
          >
            {t('addSavingsGoal')}
          </button>
        </form>

        {message && (
          <p style={{ marginTop: 15, color: '#0f7043' }}>
            {message}
          </p>
        )}

        <h2 style={{ marginTop: 35 }}>{t('yourGoals')}</h2>

        {loading ? (
          <p>{t('loadingGoals')}</p>
        ) : goals.length === 0 ? (
          <p style={{ marginTop: 15 }}>
            {t('noSavingsGoals')}
          </p>
        ) : (
          <div className="feature-grid" style={{ marginTop: 20 }}>
            {goals.map(goal => {
              const percentage = Math.min(
                100,
                (goal.savedAmount / goal.targetAmount) * 100
              );

              return (
                <article className="feature-card" key={goal._id}>
                  <h3>{goal.name}</h3>

                  <h2 style={{ marginTop: 12 }}>
                    ₹{goal.savedAmount.toLocaleString('en-IN')}
                  </h2>

                  <p>
                    {t('target')}: ₹{goal.targetAmount.toLocaleString('en-IN')}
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
                    {percentage.toFixed(1)}% {t('completed')}
                  </p>

                  {percentage >= 100 ? (
                    <p>{t('goalCompleted')}</p>
                  ) : (
                    <>
                      <label>{t('updateSavedAmount')} (₹)</label>

                      <input
                        type="number"
                        min="0"
                        max={goal.targetAmount}
                        placeholder={t('enterNewSavings')}
                        value={progressInputs[goal._id] ?? ''}
                        onChange={e =>
                          setProgressInputs(prev => ({
                            ...prev,
                            [goal._id]: e.target.value
                          }))
                        }
                      />

                      <button
                        className="primary-btn"
                        style={{ marginTop: 10 }}
                        onClick={() =>
                          updateProgress(
                            goal._id,
                            goal.targetAmount
                          )
                        }
                      >
                        {t('updateProgress')}
                      </button>
                    </>
                  )}

                  <button
                    className="secondary-btn"
                    style={{ marginTop: 15 }}
                    onClick={() => deleteGoal(goal._id)}
                  >
                    {t('deleteGoal')}
                  </button>
                </article>
              );
            })}
          </div>
        )}

        <article className="preview-card" style={{ marginTop: 35 }}>
          <h2>{t('spendingAlert')}</h2>

          {highestCategory ? (
            <p style={{ marginTop: 15 }}>
              {t('highestSpendingCategory')}
              {' '}<strong>{categoryLabel(highestCategory[0])}</strong>
              {' '}at ₹{highestCategory[1].toLocaleString('en-IN')}.
              {' '}{t('reviewCategory')}
            </p>
          ) : (
            <p style={{ marginTop: 15 }}>
              {t('addExpensesInsights')}
            </p>
          )}
        </article>
      </main>
    </div>
  );
}

export default Goals;

