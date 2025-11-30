import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { conferences } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { currentUser } = useAuth();
  const featured = conferences.filter((c) => c.featured).slice(0, 3);

  // API articles state
  const [articles, setArticles] = useState([]);
  const [articlesLoading, setArticlesLoading] = useState(false);
  const [articlesError, setArticlesError] = useState('');

  useEffect(() => {
    setArticlesLoading(true);
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setArticlesError('');
      })
      .catch(() => {
        setArticlesError('Could not load latest articles right now.');
      })
      .finally(() => {
        setArticlesLoading(false);
      });
  }, []);

  return (
    <div>
      {/* HERO */}
      <section
        style={{
          background:
            'radial-gradient(circle at top left, #0ea5e9 0%, #1e40af 35%, #020617 100%)',
          color: '#ffffff',
          padding: '80px 0 72px',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          <div>
            <p
              style={{
                textTransform: 'uppercase',
                letterSpacing: '0.22em',
                fontSize: 11,
                opacity: 0.8,
                marginBottom: 12,
              }}
            >
              Smart conference management
            </p>
            <h1
              style={{
                fontSize: 40,
                lineHeight: 1.1,
                marginBottom: 16,
                fontWeight: 800,
              }}
            >
              Discover, register and track conferences in one place.
            </h1>
            <p
              style={{
                fontSize: 15,
                opacity: 0.92,
                marginBottom: 24,
                maxWidth: 520,
              }}
            >
              ConfEasy helps students and professionals find curated tech and
              business events, manage tickets, earn badges and download
              certificates with a polished, modern interface.
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <Link to="/conferences" className="btn-primary">
                Browse Conferences
              </Link>

              {!currentUser && (
                <Link to="/login" className="btn-outline">
                  Create your account
                </Link>
              )}
            </div>
            <p
              style={{
                marginTop: 16,
                fontSize: 12,
                color: 'rgba(248, 250, 252, 0.8)',
              }}
            >
              ✨ 10 curated events · 30+ expert speakers · badges & certificates
            </p>
          </div>

          {/* Simple hero preview */}
          <div
            className="card"
            style={{
              background: 'rgba(15, 23, 42, 0.9)',
              borderColor: 'rgba(148, 163, 184, 0.4)',
              color: '#e5e7eb',
              padding: 20,
            }}
          >
            <h3 style={{ fontSize: 16, marginBottom: 12, fontWeight: 600 }}>
              Upcoming highlights
            </h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {featured.map((conf) => (
                <div
                  key={conf.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(51, 65, 85, 0.9)',
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        marginBottom: 4,
                      }}
                    >
                      {conf.title}
                    </p>
                    <p
                      style={{
                        fontSize: 12,
                        color: '#9ca3af',
                      }}
                    >
                      {conf.location} · {conf.date}
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      padding: '4px 9px',
                      borderRadius: 999,
                      background: 'rgba(56, 189, 248, 0.15)',
                      color: '#7dd3fc',
                      fontWeight: 500,
                    }}
                  >
                    ⭐ {conf.rating}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section" style={{ background: 'var(--light)' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 24,
          }}
        >
          {[
            { label: 'Conferences', value: '10+' },
            { label: 'Expert Speakers', value: '30+' },
            { label: 'Badges & Rewards', value: '4 tiers' },
            { label: 'Avg. Rating', value: '4.8 / 5' },
          ].map((item) => (
            <div
              key={item.label}
              className="card"
              style={{
                padding: '20px 18px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  color: 'var(--primary)',
                  marginBottom: 4,
                }}
              >
                {item.value}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: 'var(--muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED EVENTS PANEL */}
      <section className="section" style={{ background: 'transparent' }}>
        <div className="container" style={{ maxWidth: 1100 }}>
          <div
            style={{
              marginBottom: 20,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                Featured conferences
              </h2>
              <p
                style={{
                  fontSize: 14,
                  color: 'var(--muted)',
                }}
              >
                Handpicked events with top ratings and rich networking.
              </p>
            </div>
            <Link
              to="/conferences"
              style={{
                fontSize: 13,
                color: 'var(--primary)',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              View all conferences →
            </Link>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.92)',
              borderRadius: 24,
              padding: 20,
              border: '1px solid rgba(148,163,184,0.35)',
              boxShadow: '0 24px 60px rgba(15,23,42,0.12)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 20,
              }}
            >
              {featured.map((conf) => (
                <div
                  key={conf.id}
                  className="card"
                  style={{
                    borderRadius: 16,
                    overflow: 'hidden',
                    boxShadow: '0 16px 32px rgba(15,23,42,0.08)',
                    border: '1px solid rgba(148,163,184,0.35)',
                  }}
                >
                  <div style={{ height: 160, overflow: 'hidden' }}>
                    <img
                      src={conf.image}
                      alt={conf.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </div>
                  <div style={{ padding: 16 }}>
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
                        🌟 Featured
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: 'var(--muted)',
                        }}
                      >
                        ⭐ {conf.rating} · {conf.reviews} reviews
                      </span>
                    </div>
                    <h3
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        marginBottom: 4,
                      }}
                    >
                      {conf.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 13,
                        color: 'var(--muted)',
                        marginBottom: 8,
                      }}
                    >
                      {conf.location} · {conf.date}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          color: 'var(--primary)',
                          fontSize: 14,
                        }}
                      >
                        ₹{conf.price.toLocaleString('en-IN')}
                      </span>
                      <Link
                        to={`/conference/${conf.id}`}
                        style={{
                          fontSize: 13,
                          color: 'var(--primary)',
                          textDecoration: 'none',
                          fontWeight: 600,
                        }}
                      >
                        View details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* API Articles Section */}
      <section className="section" style={{ background: 'transparent' }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 700,
              marginBottom: 10,
            }}
          >
            Latest tech articles (API)
          </h2>
          <p
            style={{
              fontSize: 13,
              color: 'var(--muted)',
              marginBottom: 16,
            }}
          >
            Fetched live using a public API with loading and error handling.
          </p>

          {articlesLoading && (
            <div style={{ display: 'grid', gap: 10 }}>
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="card"
                  style={{
                    padding: 12,
                    borderRadius: 14,
                    background: '#e5e7eb',
                    opacity: 0.6,
                    height: 60,
                  }}
                />
              ))}
            </div>
          )}

          {articlesError && !articlesLoading && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: '#fee2e2',
                color: '#b91c1c',
                fontSize: 13,
              }}
            >
              {articlesError}
            </div>
          )}

          {!articlesLoading && !articlesError && (
            <div style={{ display: 'grid', gap: 10 }}>
              {articles.map((a) => (
                <div
                  key={a.id}
                  className="card"
                  style={{
                    padding: 12,
                    borderRadius: 14,
                  }}
                >
                  <h3
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      marginBottom: 4,
                    }}
                  >
                    {a.title.slice(0, 60)}…
                  </h3>
                  <p
                    style={{
                      fontSize: 12,
                      color: 'var(--muted)',
                    }}
                  >
                    {a.body.slice(0, 100)}…
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section
        className="section"
        style={{
          background:
            'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #0ea5e9 100%)',
          color: '#ffffff',
        }}
      >
        <div className="container">
          <div
            className="card"
            style={{
              background: 'transparent',
              borderColor: 'rgba(191, 219, 254, 0.5)',
              padding: 28,
              maxWidth: 720,
              margin: '0 auto',
              textAlign: 'center',
            }}
          >
            <h2
              style={{
                fontSize: 24,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              Stay in the loop
            </h2>
            <p
              style={{
                fontSize: 14,
                marginBottom: 20,
                color: 'rgba(226,232,240,0.9)',
              }}
            >
              Get occasional updates about new conferences, speaker line-ups and
              early-bird offers.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 12,
                justifyContent: 'center',
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  minWidth: 0,
                  flex: '1 1 220px',
                  padding: '10px 12px',
                  borderRadius: 999,
                  border: 'none',
                  fontSize: 14,
                }}
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2
            style={{
              fontSize: 26,
              fontWeight: 700,
              marginBottom: 10,
            }}
          >
            Ready to level up your conference experience?
          </h2>
          <p
            style={{
              fontSize: 14,
              color: 'var(--muted)',
              marginBottom: 22,
            }}
          >
            Start exploring events now and build your personal badge and
            certificate collection.
          </p>
          <Link to="/conferences" className="btn-primary">
            Start exploring
          </Link>
        </div>
      </section>
    </div>
  );
}
