
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

function Recurring() {
  const { t, language } = useLanguage();

  const [bills, setBills] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('Monthly');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchBills();
  }, []);

  async function fetchBills() {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        throw new Error(t('pleaseLogin'));
      }

      const response = await fetch(
        'https://rupeesenseml.onrender.com/api/recurring',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t('unableToLoadBills'));
      }

      setBills(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function addBill(e) {
    e.preventDefault();
    setMessage('');

    try {
      const token = localStorage.getItem('token');

      const response = await fetch(
        'https://rupeesenseml.onrender.com/api/recurring',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            name,
            amount: Number(amount),
            frequency
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t('unableToAddBill'));
      }

      setBills(prev => [data, ...prev]);
      setName('');
      setAmount('');
      setMessage(t('billAdded'));
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteBill(id) {
    if (!window.confirm(t('deleteRecurringBill'))) return;

    try {
      const token = localStorage.getItem('token');

      const response = await fetch(
        `https://rupeesenseml.onrender.com/api/recurring/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t('unableToDeleteBill'));
      }

      setBills(prev => prev.filter(bill => bill._id !== id));
      setMessage(t('billDeleted'));
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function importCSV(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = async event => {
      try {
        const lines = event.target.result
          .split(/\r?\n/)
          .filter(line => line.trim());

        const headers = lines[0]
          .split(',')
          .map(h => h.trim().toLowerCase());

        const required = [
          'date',
          'type',
          'category',
          'merchant',
          'description',
          'amount'
        ];

        if (!required.every(header => headers.includes(header))) {
          throw new Error(t('invalidCSV'));
        }

        const token = localStorage.getItem('token');
        let imported = 0;

        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(',');
          const row = {};

          headers.forEach((header, index) => {
            row[header] = values[index]?.trim() || '';
          });

          const type = row.type.toLowerCase();

          if (!['expense', 'income'].includes(type)) continue;

          const response = await fetch(
            'https://rupeesenseml.onrender.com/api/expenses',
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
              },
              body: JSON.stringify({
                date: row.date || new Date().toISOString(),
                type,
                category: row.category,
                merchant: row.merchant,
                note: row.description,
                amount: Number(row.amount)
              })
            }
          );

          if (response.ok) imported++;
        }

        setMessage(`${imported} ${t('transactionsImported')}`);
      } catch (error) {
        setMessage(error.message);
      }
    };

    reader.readAsText(file);
  }

  const frequencyLabel = value => {
    const key = value.toLowerCase();
    return t(key);
  };

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">{t('automatedMoney')}</span>

        <h1 style={{ marginTop: 20 }}>{t('recurringPayments')}</h1>

        <p style={{ marginTop: 10 }}>
          {t('recurringDescription')}
        </p>

        <form
          onSubmit={addBill}
          className="feature-card"
          style={{ maxWidth: 600, margin: '30px auto' }}
        >
          <h2>{t('addRecurringBill')}</h2>

          <label>{t('billName')}</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={t('exampleBill')}
            required
          />

          <label>{t('amount')} (₹)</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder={t('enterAmount')}
            required
          />

          <label>{t('frequency')}</label>
          <select
            value={frequency}
            onChange={e => setFrequency(e.target.value)}
          >
            <option value="Monthly">{t('monthly')}</option>
            <option value="Weekly">{t('weekly')}</option>
            <option value="Yearly">{t('yearly')}</option>
          </select>

          <button
            type="submit"
            className="primary-btn"
            style={{ width: '100%', marginTop: 20 }}
          >
            {t('addBill')}
          </button>
        </form>

        <h2 style={{ marginTop: 35 }}>{t('yourRecurringBills')}</h2>

        {message && (
          <p style={{ marginTop: 15, color: '#0f5132' }}>
            {message}
          </p>
        )}

        {loading ? (
          <p style={{ marginTop: 15 }}>{t('loadingBills')}</p>
        ) : bills.length === 0 ? (
          <p style={{ marginTop: 15 }}>
            {t('noRecurringBills')}
          </p>
        ) : (
          <div className="feature-grid" style={{ marginTop: 20 }}>
            {bills.map(bill => (
              <article className="feature-card" key={bill._id}>
                <h3>{bill.name}</h3>

                <h2 style={{ marginTop: 12 }}>
                  ₹{Number(bill.amount).toLocaleString('en-IN')}
                </h2>

                <p>{frequencyLabel(bill.frequency)}</p>

                <button
                  className="secondary-btn"
                  style={{ marginTop: 15 }}
                  onClick={() => deleteBill(bill._id)}
                >
                  {t('delete')}
                </button>
              </article>
            ))}
          </div>
        )}

        <article className="preview-card" style={{ marginTop: 35 }}>
          <h2>{t('importTransactions')}</h2>

          <p style={{ marginTop: 10 }}>
            {t('selectCSV')}
          </p>

          <input
            type="file"
            accept=".csv"
            onChange={importCSV}
            style={{ marginTop: 20 }}
          />
        </article>
      </main>
    </div>
  );
}

export default Recurring;

