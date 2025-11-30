import React, { useState } from 'react';
import { conferences as initialConfs } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

export default function AdminConferenceManager() {
  const { currentUser } = useAuth();
  const [confs, setConfs] = useState(initialConfs);
  const [form, setForm] = useState({
    title: '',
    date: '',
    location: '',
    category: 'Technology',
    capacity: 100,
    price: 999,
  });

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>🔒 Admin access only</h2>
          <p className="text-muted" style={{ marginTop: 8 }}>
            You need an admin account to manage conferences.
          </p>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    const newConf = {
      id: confs.length + 1,
      title: form.title,
      description: 'Admin‑created conference.',
      category: form.category,
      date: form.date,
      location: form.location,
      venue: '',
      price: Number(form.price),
      originalPrice: null,
      image:
        'https://images.unsplash.com/photo-1551836022-deb4988cc6c7?w=800',
      capacity: Number(form.capacity),
      registered: 0,
      rating: 0,
      reviews: 0,
      featured: false,
      reviews_list: [],
      speakers: [],
      tags: [],
      highlights: ['Scheduled by admin'],
      ticketTypes: [],
    };
    setConfs((prev) => [...prev, newConf]);
    setForm({
      title: '',
      date: '',
      location: '',
      category: 'Technology',
      capacity: 100,
      price: 999,
    });
    alert('✅ Conference created (frontend only)');
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this conference?')) return;
    setConfs((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 1100 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 16 }}>
          Admin – Conference Management
        </h1>
        <p className="text-muted" style={{ marginBottom: 24 }}>
          Schedule new conferences, update details and manage capacity.
        </p>

        {/* Create form */}
        <div
          className="card"
          style={{ marginBottom: 24, padding: 20, borderRadius: 20 }}
        >
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
            Create / schedule conference
          </h2>
          <form
            onSubmit={handleCreate}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12,
              alignItems: 'flex-end',
            }}
          >
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                Title
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  fontSize: 14,
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                Date
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  fontSize: 14,
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                Location
              </label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  fontSize: 14,
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  fontSize: 14,
                  background: '#ffffff',
                }}
              >
                <option>Technology</option>
                <option>AI/ML</option>
                <option>Business</option>
                <option>Data Science</option>
                <option>Security</option>
                <option>Marketing</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                Capacity
              </label>
              <input
                type="number"
                name="capacity"
                value={form.capacity}
                onChange={handleChange}
                min="10"
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  fontSize: 14,
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                Ticket price (₹)
              </label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                min="0"
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  fontSize: 14,
                }}
              />
            </div>
            <button
              type="submit"
              className="btn-primary"
              style={{ marginTop: 10 }}
            >
              + Schedule conference
            </button>
          </form>
        </div>

        {/* Simple table of conferences */}
        <div
          className="card"
          style={{ padding: 16, borderRadius: 20, overflowX: 'auto' }}
        >
          <h2
            style={{
              fontSize: 18,
              fontWeight: 600,
              marginBottom: 12,
            }}
          >
            Scheduled conferences
          </h2>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 13,
            }}
          >
            <thead>
              <tr style={{ background: '#f3f4f6' }}>
                <th style={{ padding: 8, textAlign: 'left' }}>Title</th>
                <th style={{ padding: 8, textAlign: 'left' }}>Date</th>
                <th style={{ padding: 8, textAlign: 'left' }}>Location</th>
                <th style={{ padding: 8, textAlign: 'center' }}>Capacity</th>
                <th style={{ padding: 8, textAlign: 'center' }}>Registered</th>
                <th style={{ padding: 8, textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {confs.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: 8 }}>{c.title}</td>
                  <td style={{ padding: 8 }}>{c.date}</td>
                  <td style={{ padding: 8 }}>{c.location}</td>
                  <td style={{ padding: 8, textAlign: 'center' }}>
                    {c.capacity}
                  </td>
                  <td style={{ padding: 8, textAlign: 'center' }}>
                    {c.registered}
                  </td>
                  <td
                    style={{
                      padding: 8,
                      textAlign: 'center',
                    }}
                  >
                    <button
                      onClick={() => handleDelete(c.id)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        border: 'none',
                        background: '#fee2e2',
                        color: '#b91c1c',
                        fontSize: 12,
                        cursor: 'pointer',
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p
            className="text-muted"
            style={{ marginTop: 8, fontSize: 12 }}
          >
            Note: These changes are stored in React state only (no real
            database).
          </p>
        </div>
      </div>
    </div>
  );
}
