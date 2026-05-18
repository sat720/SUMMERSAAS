"use client";

import { useState, useEffect } from 'react';

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', type: 'Lead' });
  const [loading, setLoading] = useState(false);

  const fetchCustomers = async () => {
    const res = await fetch('/api/customers');
    const data = await res.json();
    if (data.success) {
      setCustomers(data.data);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    setFormData({ name: '', email: '', phone: '', type: 'Lead' });
    fetchCustomers();
    setLoading(false);
  };

  return (
    <div>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Customer Directory</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your leads and active customers.</p>
      </header>

      <div className="grid grid-cols-3">
        <div className="card animate-fade-in" style={{ gridColumn: 'span 1' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Add New Contact</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text" 
                required 
                className="input-field" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Email (Optional)</label>
              <input 
                type="email" 
                className="input-field" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Phone (Optional)</label>
              <input 
                type="text" 
                className="input-field" 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select 
                className="input-field"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
              >
                <option value="Lead">Lead</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', background: 'var(--secondary)' }} disabled={loading}>
              {loading ? 'Adding...' : 'Add Contact'}
            </button>
          </form>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Contacts List</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '1rem 0' }}>Name</th>
                  <th>Contact Info</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Joined</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer: any) => (
                  <tr key={customer._id} style={{ borderBottom: '1px solid rgba(51, 65, 85, 0.5)' }}>
                    <td style={{ padding: '1rem 0', fontWeight: 500 }}>{customer.name}</td>
                    <td>
                      <div style={{ fontSize: '0.875rem' }}>
                        {customer.email && <div>{customer.email}</div>}
                        {customer.phone && <div style={{ color: 'var(--text-muted)' }}>{customer.phone}</div>}
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${customer.type === 'Active' ? 'badge-success' : customer.type === 'Lead' ? 'badge' : 'badge-danger'}`} style={{ 
                        background: customer.type === 'Lead' ? 'rgba(99, 102, 241, 0.2)' : undefined,
                        color: customer.type === 'Lead' ? 'var(--primary)' : undefined
                      }}>
                        {customer.type}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', color: 'var(--text-muted)' }}>
                      {new Date(customer.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
                {customers.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No customers added yet.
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
