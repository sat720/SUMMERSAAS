"use client";

import { useState, useEffect } from 'react';

export default function SalesPage() {
  const [sales, setSales] = useState([]);
  const [formData, setFormData] = useState({ amount: '', description: '', customerName: '' });
  const [loading, setLoading] = useState(false);

  const fetchSales = async () => {
    const res = await fetch('/api/sales');
    const data = await res.json();
    if (data.success) {
      setSales(data.data);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/sales', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData,
        amount: Number(formData.amount)
      })
    });
    setFormData({ amount: '', description: '', customerName: '' });
    fetchSales();
    setLoading(false);
  };

  return (
    <div>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Sales Entry</h1>
        <p style={{ color: 'var(--text-muted)' }}>Log your new sales and track historical revenue.</p>
      </header>

      <div className="grid grid-cols-3">
        <div className="card animate-fade-in" style={{ gridColumn: 'span 1' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Add New Sale</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Amount ($)</label>
              <input 
                type="number" 
                required 
                className="input-field" 
                value={formData.amount}
                onChange={e => setFormData({...formData, amount: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <input 
                type="text" 
                required 
                className="input-field" 
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Customer Name (Optional)</label>
              <input 
                type="text" 
                className="input-field" 
                value={formData.customerName}
                onChange={e => setFormData({...formData, customerName: e.target.value})}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Adding...' : 'Add Sale'}
            </button>
          </form>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Recent Sales</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '1rem 0' }}>Date</th>
                  <th>Description</th>
                  <th>Customer</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((sale: any) => (
                  <tr key={sale._id} style={{ borderBottom: '1px solid rgba(51, 65, 85, 0.5)' }}>
                    <td style={{ padding: '1rem 0' }}>{new Date(sale.date).toLocaleDateString()}</td>
                    <td>{sale.description}</td>
                    <td>{sale.customerName || '-'}</td>
                    <td style={{ textAlign: 'right', fontWeight: 600, color: 'var(--secondary)' }}>
                      ${sale.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
                {sales.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No sales logged yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
