import React, { useState } from 'react';
import { conferences } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

export default function PaperSubmission() {
  const { currentUser } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [form, setForm] = useState({
    conferenceId: conferences[0]?.id || '',
    title: '',
    abstract: '',
    fileName: '',
  });

  if (!currentUser) {
    return (
      <div className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>🔒 Please login</h2>
          <p className="text-muted" style={{ marginTop: 8 }}>
            You must be logged in to submit a paper.
          </p>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const conf = conferences.find(
      (c) => c.id === Number(form.conferenceId)
    );
    const newSub = {
      id: submissions.length + 1,
      conferenceId: Number(form.conferenceId),
      conferenceTitle: conf?.title || 'Unknown',
      author: currentUser.name,
      title: form.title,
      abstract: form.abstract,
      fileName: form.fileName || 'paper.pdf',
      status: 'Submitted', // later admin will move to Under review / Accepted / Rejected
    };
    setSubmissions((prev) => [...prev, newSub]);
    setForm({
      conferenceId: conferences[0]?.id || '',
      title: '',
      abstract: '',
      fileName: '',
    });
    alert('✅ Paper submitted (frontend demo)');
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 900 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>
          Paper submission
        </h1>
        <p className="text-muted" style={{ marginBottom: 24 }}>
          Select a conference and submit your paper for review.
        </p>

        <div
          className="card"
          style={{ marginBottom: 24, padding: 20, borderRadius: 20 }}
        >
          <form
            onSubmit={handleSubmit}
            style={{ display: 'grid', gap: 12 }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  'minmax(0, 1.2fr) minmax(0, 1fr)',
                gap: 12,
              }}
            >
              <div>
                <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                  Conference
                </label>
                <select
                  name="conferenceId"
                  value={form.conferenceId}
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
                  {conferences.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title} – {c.location} ({c.date})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                  Paper file name (demo)
                </label>
                <input
                  name="fileName"
                  value={form.fileName}
                  onChange={handleChange}
                  placeholder="paper.pdf"
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: '1px solid var(--border)',
                    fontSize: 14,
                  }}
                />
              </div>
            </div>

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
                Abstract
              </label>
              <textarea
                name="abstract"
                value={form.abstract}
                onChange={handleChange}
                required
                rows={4}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  fontSize: 14,
                  resize: 'vertical',
                }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: 4 }}>
              Submit paper
            </button>
          </form>
        </div>

        {/* List of submissions */}
        {submissions.length > 0 && (
          <div className="card" style={{ padding: 16, borderRadius: 20 }}>
            <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 10 }}>
              Your submissions
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {submissions.map((s) => (
                <li
                  key={s.id}
                  style={{
                    padding: '10px 0',
                    borderBottom: '1px solid #e5e7eb',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: 14 }}>{s.title}</strong>
                      <p
                        style={{
                          fontSize: 12,
                          color: 'var(--muted)',
                          marginTop: 2,
                        }}
                      >
                        {s.conferenceTitle} · Status:{' '}
                        <span>{s.status}</span>
                      </p>
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        padding: '4px 8px',
                        borderRadius: 999,
                        background: '#eff6ff',
                        color: '#1d4ed8',
                        fontWeight: 500,
                      }}
                    >
                      {s.fileName}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
