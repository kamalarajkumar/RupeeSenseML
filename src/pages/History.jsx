
import { useState } from 'react';
import Navbar from '../components/Navbar';

function History() {
  const [transactions, setTransactions] = useState(() =>
    JSON.parse(localStorage.getItem('transactions') || '[]')
  );
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  function deleteTransaction(id) {
    const updated = transactions.filter(item => item.id !== id);
    setTransactions(updated);
    localStorage.setItem('transactions', JSON.stringify(updated));
  }

  const filtered = transactions.filter(item => {
    const matchesSearch =
      item.note?.toLowerCase().includes(search.toLowerCase()) ||
      item.category?.toLowerCase().includes(search.toLowerCase());

    const matchesType = filter === 'All' || item.type === filter;

    return matchesSearch && matchesType;
  });

  function exportCSV() {
    const rows = [
      ['Date', 'Type', 'Category', 'Description', 'Amount'],
      ...filtered.map(item => [
        item.date,
        item.type,
        item.category,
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

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">TRANSACTION RECORDS</span>
        <h1 style={{ marginTop: 20 }}>Expense History</h1>
        <p style={{ marginTop: 10 }}>
          Search, filter and manage your transactions.
        </p>

        <div className="hero-actions" style={{ marginTop: 25 }}>
          <input
            type="text"
            placeholder="Search category or description..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Transactions</option>
            <option value="Expense">Expenses</option>
            <option value="Income">Income</option>
          </select>

          <button className="primary-btn" onClick={exportCSV}>
            Export CSV
          </button>
        </div>

        <div style={{ marginTop: 30 }}>
          {filtered.length === 0 ? (
            <article className="feature-card">
              <h3>No transactions found</h3>
              <p style={{ marginTop: 10 }}>
                Add a transaction to see it here.
              </p>
            </article>
          ) : (
            filtered.map(item => (
              <article
                className="feature-card"
                key={item.id}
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
                  <h3>{item.category}</h3>
                  <p>{item.note || 'No description'}</p>
                  <small>{item.date}</small>
                </div>

                <div>
                  <h3 style={{
                    color: item.type === 'Income' ? '#0f7043' : '#b45309'
                  }}>
                    {item.type === 'Income' ? '+' : '-'}
                    ₹{Number(item.amount).toLocaleString('en-IN')}
                  </h3>

                  <button
                    className="secondary-btn"
                    style={{ marginTop: 10 }}
                    onClick={() => deleteTransaction(item.id)}
                  >
                    Delete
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
