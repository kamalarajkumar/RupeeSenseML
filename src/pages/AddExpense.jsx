
import { useState } from 'react';
import Navbar from '../components/Navbar';

function AddExpense() {
  const [type, setType] = useState('Expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  function handleSubmit(e) {
    e.preventDefault();

    const transaction = {
      id: Date.now(),
      type,
      amount: Number(amount),
      category,
      note,
      date
    };

    const existing = JSON.parse(
      localStorage.getItem('transactions') || '[]'
    );

    localStorage.setItem(
      'transactions',
      JSON.stringify([...existing, transaction])
    );

    alert(`${type} added successfully!`);

    setAmount('');
    setNote('');
  }

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">TRANSACTION MANAGEMENT</span>
        <h1 style={{ marginTop: 20 }}>Add Transaction</h1>
        <p style={{ marginTop: 10 }}>
          Record your income and expenses easily.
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
              onClick={() => setType('Expense')}
            >
              Expense
            </button>

            <button
              type="button"
              className={type === 'Income' ? 'primary-btn' : 'secondary-btn'}
              onClick={() => setType('Income')}
            >
              Income
            </button>
          </div>

          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            required
          />

          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {(
              type === 'Expense'
                ? ['Food', 'Shopping', 'Travel', 'Bills', 'Health', 'Education', 'Other']
                : ['Salary', 'Freelance', 'Business', 'Investment', 'Other']
            ).map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <label>Description</label>
          <input
            type="text"
            placeholder="Enter merchant or note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <button
            type="submit"
            className="primary-btn"
            style={{ width: '100%', marginTop: 25 }}
          >
            Save Transaction
          </button>
        </form>
      </main>
    </div>
  );
}

export default AddExpense;
