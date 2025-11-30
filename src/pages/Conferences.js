import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { conferences } from '../data/mockData';

export default function Conferences() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date');

  const filtered = useMemo(() => {
    return conferences
      .filter((conf) => {
        const matchSearch =
          conf.title.toLowerCase().includes(search.toLowerCase()) ||
          conf.location.toLowerCase().includes(search.toLowerCase());
        const matchCategory =
          category === 'All' ? true : conf.category === category;
        return matchSearch && matchCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'date') {
          return new Date(a.date) - new Date(b.date);
        }
        if (sortBy === 'price-low') {
          return a.price - b.price;
        }
        if (sortBy === 'price-high') {
          return b.price - a.price;
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        return 0;
      });
  }, [search, category, sortBy]);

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
            Explore conferences
          </h1>
          <p
            style={{
              fontSize: 14,
              color: 'var(--muted)',
            }}
          >
            Found {filtered.length} conferences
          </p>
        </div>

        {/* Filters */}
        <div
          className="card"
          style={{
            marginBottom: 24,
            padding: 16,
            display: 'grid',
            gridTemplateColumns:
              'minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr)',
            gap: 12,
          }}
        >
          <input
            type="text"
            placeholder="Search by name or location…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: '10px 12px',
              borderRadius: 999,
              border: '1px solid var(--border)',
              fontSize: 14,
            }}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              padding: '10px 12px',
              borderRadius: 999,
              border: '1px solid var(--border)',
              fontSize: 14,
              background: '#ffffff',
            }}
          >
            <option value="All">All categories</option>
            <option value="Technology">Technology</option>
            <option value="AI/ML">AI/ML</option>
            <option value="Business">Business</option>
            <option value="Data Science">Data Science</option>
            <option value="Security">Security</option>
            <option value="Marketing">Marketing</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '10px 12px',
              borderRadius: 999,
              border: '1px solid var(--border)',
              fontSize: 14,
              background: '#ffffff',
            }}
          >
            <option value="date">Sort by date</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Rating: high to low</option>
          </select>
        </div>

        {/* Outer panel for cards */}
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 20,
            }}
          >
            {filtered.map((conf) => {
              const seatsLeft = conf.capacity - conf.registered;
              const fillPercent = Math.min(
                100,
                Math.max(0, (conf.registered / conf.capacity) * 100)
              );

              return (
                <div
                  key={conf.id}
                  className="card"
                  style={{
                    borderRadius: 16,
                    border: '1px solid rgba(148, 163, 184, 0.35)',
                    boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)',
                    overflow: 'hidden',
                    background:
                      'linear-gradient(180deg, #ffffff 0%, #f9fafb 60%, #ffffff 100%)',
                  }}
                >
                  {/* IMAGE – smaller & controlled */}
                  <div
                    style={{
                      height: 180,
                      overflow: 'hidden',
                      borderTopLeftRadius: 16,
                      borderTopRightRadius: 16,
                    }}
                  >
                    <img
                      src={conf.image}
                      alt={conf.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </div>

                  {/* CONTENT */}
                  <div style={{ padding: 16 }}>
                    {/* Category & rating */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 11,
                          padding: '4px 8px',
                          borderRadius: 999,
                          background: '#eff6ff',
                          color: '#1d4ed8',
                          fontWeight: 600,
                        }}
                      >
                        {conf.category}
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: 'var(--muted)',
                        }}
                      >
                        ⭐ {conf.rating}
                      </span>
                    </div>

                    {/* Title */}
                    <h2
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        marginBottom: 4,
                      }}
                    >
                      {conf.title}
                    </h2>

                    {/* Subtitle */}
                    <p
                      style={{
                        fontSize: 13,
                        color: 'var(--muted)',
                        marginBottom: 8,
                      }}
                    >
                      {conf.description.length > 70
                        ? conf.description.slice(0, 70) + '…'
                        : conf.description}
                    </p>

                    {/* Location + date */}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 8,
                        fontSize: 12,
                        color: 'var(--muted)',
                        marginBottom: 10,
                      }}
                    >
                      <span>📍 {conf.location}</span>
                      <span>📅 {conf.date}</span>
                    </div>

                    {/* Seats progress */}
                    <div style={{ marginBottom: 6 }}>
                      <div
                        style={{
                          height: 4,
                          borderRadius: 999,
                          background: '#e5e7eb',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${fillPercent}%`,
                            height: '100%',
                            background:
                              'linear-gradient(90deg, #22c55e 0%, #16a34a 100%)',
                          }}
                        />
                      </div>
                    </div>
                    <p
                      style={{
                        fontSize: 11,
                        color: 'var(--muted)',
                        marginBottom: 10,
                      }}
                    >
                      {seatsLeft} seats left
                    </p>

                    {/* Price + CTA */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 4,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: 14,
                            fontWeight: 700,
                            color: 'var(--primary)',
                          }}
                        >
                          ₹{conf.price.toLocaleString('en-IN')}
                        </div>
                        {conf.originalPrice && (
                          <div
                            style={{
                              fontSize: 11,
                              color: 'var(--muted)',
                              textDecoration: 'line-through',
                            }}
                          >
                            ₹{conf.originalPrice.toLocaleString('en-IN')}
                          </div>
                        )}
                      </div>

                      <Link
                        to={`/conference/${conf.id}`}
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: 'var(--primary)',
                          textDecoration: 'none',
                          padding: '8px 14px',
                          borderRadius: 999,
                          border: '1px solid #bfdbfe',
                          background: '#eff6ff',
                        }}
                      >
                        View details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 && (
          <p
            style={{
              marginTop: 32,
              textAlign: 'center',
              fontSize: 14,
              color: 'var(--muted)',
            }}
          >
            No conferences matched your filters.
          </p>
        )}
      </div>
    </div>
  );
}
