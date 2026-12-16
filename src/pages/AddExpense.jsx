
import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

function AddExpense() {
  const { t } = useLanguage();

  const [type, setType] = useState('Expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [note, setNote] = useState('');
  const [merchant, setMerchant] = useState('');
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const expenseCategories = [
    ['Food', 'food'],
    ['Shopping', 'shopping'],
    ['Travel', 'travel'],
    ['Bills', 'bills'],
    ['Health', 'health'],
    ['Education', 'education'],
    ['Other', 'other']
  ];

  const incomeCategories = [
    ['Salary', 'salary'],
    ['Freelance', 'freelance'],
    ['Business', 'business'],
    ['Investment', 'investment'],
    ['Other', 'other']
  ];

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      if (!token) {
        throw new Error(t('pleaseLogin'));
      }

      const response = await fetch(
        'https://rupeesenseml.onrender.com/api/expenses',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            type: type.toLowerCase(),
            amount: Number(amount),
            category,
            merchant,
            note,
            date
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t('failedToSave'));
      }

      setMessage(`${t(type === 'Expense' ? 'expense' : 'income')} ${t('addedSuccessfully')}`);
      setAmount('');
      setNote('');
      setMerchant('');

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  const categories = type === 'Expense'
    ? expenseCategories
    : incomeCategories;

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">
          {t('transactionManagement')}
        </span>

        <h1 style={{ marginTop: 20 }}>
          {t('addTransactionTitle')}
        </h1>

        <p style={{ marginTop: 10 }}>
          {t('transactionDescription')}
        </p>

        <form
          onSubmit={handleSubmit}
          className="feature-card"
          style={{ maxWidth: 600, margin: '30px auto' }}
        >
          <div className="hero-actions">
            <button
              type="button"
              className={type === 'Expense' ? 'primary-btn' : 'secondary-btn'}
              onClick={() => {
                setType('Expense');
                setCategory('Food');
              }}
            >
              {t('expense')}
            </button>

            <button
              type="button"
              className={type === 'Income' ? 'primary-btn' : 'secondary-btn'}
              onClick={() => {
                setType('Income');
                setCategory('Salary');
              }}
            >
              {t('income')}
            </button>
          </div>

          <label>{t('amount')} (₹)</label>
          <input
            type="number"
            placeholder={t('enterAmount')}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0.01"
            step="0.01"
            required
          />

          <label>{t('category')}</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map(([value, key]) => (
              <option key={value} value={value}>
                {t(key)}
              </option>
            ))}
          </select>

          <label>{t('merchant')}</label>
          <input
            type="text"
            placeholder={t('enterMerchant')}
            value={merchant}
            onChange={(e) => setMerchant(e.target.value)}
          />

          <label>{t('description')}</label>
          <input
            type="text"
            placeholder={t('enterNote')}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <label>{t('date')}</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          {message && (
            <p style={{ marginTop: 15, color: '#0f5132' }}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
            style={{ width: '100%', marginTop: 25 }}
          >
            {loading ? t('saving') : t('saveTransaction')}
          </button>
        </form>
      </main>
    </div>
  );
}

export default AddExpense;

