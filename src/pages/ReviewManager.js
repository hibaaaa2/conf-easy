import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * Note: Is demo me submissions ko local state me hi store karenge.
 * Real app me PaperSubmission se data share karne ke liye context / backend chahiye.
 * Yahan sirf UI dikha rahe hain jisse professor ko feature samajh aa jaye.
 */

const initialSubmissions = [
  {
    id: 1,
    conferenceTitle: 'AI & Machine Learning Expo',
    author: 'Demo User',
    title: 'Deep Learning for Conference Management',
    status: 'Submitted',
    reviewer: '',
  },
  {
    id: 2,
    conferenceTitle: 'Tech Summit 2025',
    author: 'Neha Sharma',
    title: 'Scaling Microservices for High‑Traffic Events',
    status: 'Under review',
    reviewer: 'Dr. Rajesh Kumar',
  },
  {
    id: 3,
    conferenceTitle: 'Tech Summit 2025',
    author: 'Aman Verma',
    title: 'Practical Web3 Integrations in Enterprise Apps',
    status: 'Submitted',
    reviewer: '',
  },
  {
    id: 4,
    conferenceTitle: 'Startup & Innovation Summit',
    author: 'Muskan Jain',
    title: 'AI‑First Go‑To‑Market Strategy for SaaS Startups',
    status: 'Accepted',
    reviewer: 'Vikram Kapoor',
  },
  {
    id: 5,
    conferenceTitle: 'Startup & Innovation Summit',
    author: 'Kunal Arora',
    title: 'Designing Founder‑Friendly ESOP Structures',
    status: 'Under review',
    reviewer: 'Anjali Chopra',
  },
  {
    id: 6,
    conferenceTitle: 'Cloud Computing Bootcamp',
    author: 'Rhea Nair',
    title: 'Cost‑Optimized Multi‑Cloud Architecture for SMEs',
    status: 'Submitted',
    reviewer: '',
  },
  {
    id: 7,
    conferenceTitle: 'Data Science Masters',
    author: 'Harshit Mehra',
    title: 'Feature Stores for Real‑Time Recommendation Systems',
    status: 'Under review',
    reviewer: 'Dr. Neha Singh',
  },
  {
    id: 8,
    conferenceTitle: 'Cybersecurity Summit',
    author: 'Zaid Khan',
    title: 'Red‑Team Simulation for Conference Wi‑Fi Networks',
    status: 'Submitted',
    reviewer: '',
  },
  {
    id: 9,
    conferenceTitle: 'Mobile App Development',
    author: 'Anushka Jain',
    title: 'Offline‑First Mobile Experiences for Event Apps',
    status: 'Rejected',
    reviewer: 'Nidhi Agarwal',
  },
  {
    id: 10,
    conferenceTitle: 'Blockchain & Web3',
    author: 'Pallavi Rao',
    title: 'Using Soulbound Tokens for Attendee Credentials',
    status: 'Submitted',
    reviewer: '',
  },
];


export default function ReviewManager() {
  const { currentUser } = useAuth();
  const [subs, setSubs] = useState(initialSubmissions);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>🔒 Admin access only</h2>
          <p className="text-muted" style={{ marginTop: 8 }}>
            Only admins can manage peer review.
          </p>
        </div>
      </div>
    );
  }

  const updateSubmission = (id, changes) => {
    setSubs((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...changes } : s))
    );
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 1000 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>
          Admin – Peer review coordination
        </h1>
        <p className="text-muted" style={{ marginBottom: 20 }}>
          Assign reviewers, track statuses and coordinate decisions.
        </p>

        <div className="card" style={{ padding: 16, borderRadius: 20 }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 13,
            }}
          >
            <thead>
              <tr style={{ background: '#f3f4f6' }}>
                <th style={{ padding: 8, textAlign: 'left' }}>Paper</th>
                <th style={{ padding: 8, textAlign: 'left' }}>Conference</th>
                <th style={{ padding: 8, textAlign: 'left' }}>Author</th>
                <th style={{ padding: 8, textAlign: 'center' }}>Reviewer</th>
                <th style={{ padding: 8, textAlign: 'center' }}>Status</th>
                <th style={{ padding: 8, textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {subs.map((s) => (
                <tr key={s.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: 8, maxWidth: 220 }}>
                    <strong>{s.title}</strong>
                  </td>
                  <td style={{ padding: 8 }}>{s.conferenceTitle}</td>
                  <td style={{ padding: 8 }}>{s.author}</td>
                  <td style={{ padding: 8, textAlign: 'center' }}>
                    <input
                      placeholder="Reviewer name"
                      value={s.reviewer}
                      onChange={(e) =>
                        updateSubmission(s.id, { reviewer: e.target.value })
                      }
                      style={{
                        padding: '4px 6px',
                        borderRadius: 8,
                        border: '1px solid var(--border)',
                        fontSize: 12,
                        minWidth: 120,
                      }}
                    />
                  </td>
                  <td style={{ padding: 8, textAlign: 'center' }}>
                    <span
                      style={{
                        fontSize: 11,
                        padding: '4px 8px',
                        borderRadius: 999,
                        background:
                          s.status === 'Accepted'
                            ? '#dcfce7'
                            : s.status === 'Rejected'
                            ? '#fee2e2'
                            : s.status === 'Under review'
                            ? '#fef9c3'
                            : '#e5e7eb',
                        color:
                          s.status === 'Accepted'
                            ? '#166534'
                            : s.status === 'Rejected'
                            ? '#b91c1c'
                            : s.status === 'Under review'
                            ? '#854d0e'
                            : '#4b5563',
                        fontWeight: 600,
                      }}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td style={{ padding: 8, textAlign: 'center' }}>
                    <div
                      style={{
                        display: 'flex',
                        gap: 6,
                        justifyContent: 'center',
                      }}
                    >
                      <button
                        style={{
                          padding: '4px 8px',
                          borderRadius: 999,
                          border: 'none',
                          background: '#fef9c3',
                          color: '#854d0e',
                          fontSize: 11,
                          cursor: 'pointer',
                        }}
                        onClick={() =>
                          updateSubmission(s.id, { status: 'Under review' })
                        }
                      >
                        Under review
                      </button>
                      <button
                        style={{
                          padding: '4px 8px',
                          borderRadius: 999,
                          border: 'none',
                          background: '#dcfce7',
                          color: '#166534',
                          fontSize: 11,
                          cursor: 'pointer',
                        }}
                        onClick={() =>
                          updateSubmission(s.id, { status: 'Accepted' })
                        }
                      >
                        Accept
                      </button>
                      <button
                        style={{
                          padding: '4px 8px',
                          borderRadius: 999,
                          border: 'none',
                          background: '#fee2e2',
                          color: '#b91c1c',
                          fontSize: 11,
                          cursor: 'pointer',
                        }}
                        onClick={() =>
                          updateSubmission(s.id, { status: 'Rejected' })
                        }
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p
            className="text-muted"
            style={{ marginTop: 8, fontSize: 12 }}
          >
            This is a demo workflow: reviewers and decisions are stored in
            local React state only.
          </p>
        </div>
      </div>
    </div>
  );
}
