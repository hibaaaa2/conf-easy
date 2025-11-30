import React from 'react';
import { speakers } from '../data/mockData';

export default function Speakers() {
  return (
    <div
      className="section"
      style={{
        background:
          'linear-gradient(180deg, rgba(15,23,42,0.04) 0%, rgba(15,23,42,0.02) 40%, transparent 100%)',
      }}
    >
      <div className="container" style={{ maxWidth: 1100 }}>
        {/* Header */}
        <div
          style={{
            marginBottom: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <h1
            style={{
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            Meet the speakers
          </h1>
          <p
            style={{
              fontSize: 14,
              color: 'var(--muted)',
            }}
          >
            {speakers.length} experts from top companies and startups.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            background: 'rgba(255,255,255,0.9)',
            borderRadius: 24,
            padding: 20,
            border: '1px solid rgba(148,163,184,0.35)',
            boxShadow: '0 24px 60px rgba(15,23,42,0.12)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 20,
            }}
          >
            {speakers.map((sp) => (
              <div
                key={sp.id}
                className="card"
                style={{
                  borderRadius: 16,
                  padding: 16,
                  textAlign: 'center',
                  border: '1px solid rgba(148,163,184,0.35)',
                  boxShadow: '0 16px 30px rgba(15,23,42,0.08)',
                  background:
                    'linear-gradient(180deg, #ffffff 0%, #f9fafb 65%, #ffffff 100%)',
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    margin: '0 auto 10px',
                    border: '2px solid #bfdbfe',
                  }}
                >
                  <img
                    src={sp.image}
                    alt={sp.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    marginBottom: 2,
                  }}
                >
                  {sp.name}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: 'var(--muted)',
                    marginBottom: 4,
                  }}
                >
                  {sp.title}, {sp.company}
                </p>
                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--muted)',
                    marginBottom: 8,
                  }}
                >
                  ⭐ {sp.rating} · {sp.expertise.slice(0, 2).join(' · ')}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 6,
                    justifyContent: 'center',
                    marginBottom: 10,
                  }}
                >
                  {sp.expertise.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: 11,
                        padding: '4px 8px',
                        borderRadius: 999,
                        background: '#eff6ff',
                        color: '#1d4ed8',
                        fontWeight: 500,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--muted)',
                    minHeight: 32,
                  }}
                >
                  {sp.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
