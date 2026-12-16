
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

function History() {
  const { t, language } = useLanguage();

  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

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
        throw new Error(data.message || t('unableToLoadTransactions'));
      }

      setTransactions(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function deleteTransaction(id) {
    const confirmDelete = window.confirm(t('confirmDelete'));

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem('token');

      const response = await fetch(
        `https://rupeesenseml.onrender.com/api/expenses/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t('deleteFailed'));
      }

      setTransactions(prev =>
        prev.filter(item => item._id !== id)
      );

      setMessage(t('transactionDeleted'));
    } catch (error) {
      setMessage(error.message);
    }
  }

  const filtered = transactions.filter(item => {
    const matchesSearch =
      item.note?.toLowerCase().includes(search.toLowerCase()) ||
      item.category?.toLowerCase().includes(search.toLowerCase()) ||
      item.merchant?.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      filter === 'All' ||
      item.type === filter.toLowerCase();

    return matchesSearch && matchesType;
  });

  function exportCSV() {
    const rows = [
      ['Date', 'Type', 'Category', 'Merchant', 'Description', 'Amount'],
      ...filtered.map(item => [
        item.date,
        item.type,
        item.category,
        item.merchant,
        item.note,
        item.amount
      ])
    ];

    const csv = rows
      .map(row => row.map(value =>
        `"${String(value ?? '').replace(/"/g, '""')}"`
      ).join(','))
      .join('\n');

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rupeesense-transactions.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  const categoryLabel = name => {
    const key = name?.toLowerCase();
    const translated = t(key);
    return translated === key ? name : translated;
  };

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">{t('transactionRecords')}</span>

        <h1 style={{ marginTop: 20 }}>{t('expenseHistory')}</h1>

        <p style={{ marginTop: 10 }}>
          {t('historyDescription')}
        </p>

        <div className="hero-actions" style={{ marginTop: 25 }}>
          <input
            type="text"
            placeholder={t('searchTransactions')}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">{t('allTransactions')}</option>
            <option value="Expense">{t('expenses')}</option>
            <option value="Income">{t('income')}</option>
          </select>

          <button
            className="primary-btn"
            onClick={exportCSV}
            disabled={filtered.length === 0}
          >
            {t('exportCSV')}
          </button>
        </div>

        {message && (
          <p style={{ marginTop: 15, color: '#0f5132' }}>
            {message}
          </p>
        )}

        <div style={{ marginTop: 30 }}>
          {loading ? (
            <p>{t('loadingTransactions')}</p>
          ) : filtered.length === 0 ? (
            <article className="feature-card">
              <h3>{t('noTransactions')}</h3>
              <p style={{ marginTop: 10 }}>
                {t('addTransactionToSee')}
              </p>
            </article>
          ) : (
            filtered.map(item => (
              <article
                className="feature-card"
                key={item._id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 15,
                  marginBottom: 15,
                  flexWrap: 'wrap'
                }}
              >
                <div>
                  <h3>{categoryLabel(item.category)}</h3>
                  <p>{item.merchant || item.note || t('noDescription')}</p>
                  <small>
                    {new Date(item.date).toLocaleDateString(
                      language === 'te' ? 'te-IN' : 'en-IN'
                    )}
                  </small>
                </div>

                <div>
                  <h3 style={{
                    color: item.type === 'income' ? '#0f7043' : '#b45309'
                  }}>
                    {item.type === 'income' ? '+' : '-'}
                    ₹{Number(item.amount).toLocaleString('en-IN')}
                  </h3>

                  <button
                    className="secondary-btn"
                    style={{ marginTop: 10 }}
                    onClick={() => deleteTransaction(item._id)}
                  >
                    {t('delete')}
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default History;

