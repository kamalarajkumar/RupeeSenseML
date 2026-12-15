
import { useState } from 'react';
import Navbar from '../components/Navbar';

function Recurring() {
  const [bills, setBills] = useState(() =>
    JSON.parse(localStorage.getItem('recurringBills') || '[]')
  );

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState('Monthly');

  function addBill(e) {
    e.preventDefault();

    const newBill = {
      id: Date.now(),
      name,
      amount: Number(amount),
      frequency
    };

    const updated = [...bills, newBill];
    setBills(updated);
    localStorage.setItem('recurringBills', JSON.stringify(updated));

    setName('');
    setAmount('');
  }

  function deleteBill(id) {
    const updated = bills.filter(bill => bill.id !== id);
    setBills(updated);
    localStorage.setItem('recurringBills', JSON.stringify(updated));
  }

  function importCSV(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = event => {
      const lines = event.target.result
        .split(/\r?\n/)
        .filter(line => line.trim());

      alert(`CSV file selected. Found ${Math.max(0, lines.length - 1)} data rows. Full transaction import will be added next.`);
    };

    reader.readAsText(file);
  }

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">AUTOMATED MONEY MANAGEMENT</span>
        <h1 style={{ marginTop: 20 }}>Recurring Payments</h1>
        <p style={{ marginTop: 10 }}>
          Keep track of your regular bills and subscriptions.
        </p>

        <form
          onSubmit={addBill}
          className="feature-card"
          style={{ maxWidth: 600, margin: '30px auto' }}
        >
          <h2>Add a Recurring Bill</h2>

          <label>Bill / Subscription Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Example: Internet Bill"
            required
          />

          <label>Amount (₹)</label>
          <input
            type="number"
            min="1"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="Enter amount"
            required
          />

          <label>Frequency</label>
          <select
            value={frequency}
            onChange={e => setFrequency(e.target.value)}
          >
            <option>Monthly</option>
            <option>Weekly</option>
            <option>Yearly</option>
          </select>

          <button
            className="primary-btn"
            style={{ width: '100%', marginTop: 20 }}
          >
            Add Bill
          </button>
        </form>

        <h2 style={{ marginTop: 35 }}>Your Recurring Bills</h2>

        {bills.length === 0 ? (
          <p style={{ marginTop: 15 }}>No recurring bills added yet.</p>
        ) : (
          <div className="feature-grid" style={{ marginTop: 20 }}>
            {bills.map(bill => (
              <article className="feature-card" key={bill.id}>
                <h3>{bill.name}</h3>
                <h2 style={{ marginTop: 12 }}>
                  ₹{bill.amount.toLocaleString('en-IN')}
                </h2>
                <p>{bill.frequency}</p>
                <button
                  className="secondary-btn"
                  style={{ marginTop: 15 }}
                  onClick={() => deleteBill(bill.id)}
                >
                  Delete
                </button>
              </article>
            ))}
          </div>
        )}

        <article className="preview-card" style={{ marginTop: 35 }}>
          <h2>Import Transactions</h2>
          <p style={{ marginTop: 10 }}>
            Select a CSV file from your computer.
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
