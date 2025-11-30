import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';

import Home from './pages/Home';
import Conferences from './pages/Conferences';
import ConferenceDetail from './pages/ConferenceDetail';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Favorites from './pages/Favorites';
import Speakers from './pages/Speakers';
import TopRated from './pages/TopRated';
import Analytics from './pages/Analytics';
import Calendar from './pages/Calendar';
import Badges from './pages/Badges';
import TicketBooking from './pages/TicketBooking';
import AdminConferenceManager from './pages/AdminConferenceManager';
import PaperSubmission from './pages/PaperSubmission';
import ReviewManager from './pages/ReviewManager';
import { ToastProvider } from './context/ToastContext';



function NavBar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(255,255,255,0.92)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 0',
          gap: '16px',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
          }}
        >
          <span
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              background:
                'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #0ea5e9 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontSize: 18,
            }}
          >
            🎉
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--dark)',
            }}
          >
            ConfEasy
          </span>
        </Link>

        {/* Links */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
          }}
        >
          {[
            { to: '/', label: 'Home' },
            { to: '/conferences', label: 'Conferences' },
            { to: '/speakers', label: 'Speakers' },
            { to: '/top-rated', label: 'Top Rated' },
            { to: '/calendar', label: 'Calendar' },
            { to: '/submit-paper', label: 'Submit Paper' }, // users ke liye paper submission
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              style={{
                color: 'var(--dark)',
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: 14,
                padding: '6px 12px',
                borderRadius: 999,
                transition: 'background 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#e5edff';
                e.currentTarget.style.color = '#1e40af';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--dark)';
              }}
            >
              {item.label}
            </Link>
          ))}

          {currentUser && (
            <>
              {/* Common user links */}
              <Link
                to="/favorites"
                style={{
                  color: 'var(--dark)',
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: 14,
                  padding: '6px 12px',
                  borderRadius: 999,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>❤️</span> <span>Wishlist</span>
              </Link>

              <Link
                to="/badges"
                style={{
                  color: 'var(--dark)',
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: 14,
                  padding: '6px 12px',
                  borderRadius: 999,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>🏅</span> <span>Badges</span>
              </Link>

              <Link
                to="/dashboard"
                style={{
                  color: 'var(--dark)',
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: 14,
                  padding: '6px 12px',
                  borderRadius: 999,
                }}
              >
                Dashboard
              </Link>

              {/* ADMIN‑ONLY LINKS */}
              {currentUser.role === 'admin' && (
                <>
                  <Link
                    to="/analytics"
                    style={{
                      color: 'var(--dark)',
                      textDecoration: 'none',
                      fontWeight: 500,
                      fontSize: 14,
                      padding: '6px 12px',
                      borderRadius: 999,
                    }}
                  >
                    📊 Analytics
                  </Link>

                  <Link
                    to="/admin/conferences"
                    style={{
                      color: 'var(--dark)',
                      textDecoration: 'none',
                      fontWeight: 500,
                      fontSize: 14,
                      padding: '6px 12px',
                      borderRadius: 999,
                    }}
                  >
                    🗓 Manage Conferences
                  </Link>

                  <Link
                    to="/admin/review"
                    style={{
                      color: 'var(--dark)',
                      textDecoration: 'none',
                      fontWeight: 500,
                      fontSize: 14,
                      padding: '6px 12px',
                      borderRadius: 999,
                    }}
                  >
                    🧪 Peer Review
                  </Link>
                </>
              )}

              {/* User info + logout */}
              <span
                style={{
                  fontSize: 13,
                  color: 'var(--muted)',
                }}
              >
                👤 {currentUser.name}
              </span>

              <button
                onClick={logout}
                style={{
                  padding: '8px 18px',
                  borderRadius: 999,
                  border: 'none',
                  background: 'var(--primary)',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: 'pointer',
                  boxShadow: '0 8px 18px rgba(37, 99, 235, 0.35)',
                }}
              >
                Logout
              </button>
            </>
          )}

          {!currentUser && (
            <Link
              to="/login"
              style={{
                padding: '8px 18px',
                borderRadius: 999,
                background: 'var(--primary)',
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: 14,
                boxShadow: '0 8px 18px rgba(37, 99, 235, 0.35)',
              }}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}


function AppContent() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-main" style={{ minHeight: 'calc(100vh - 220px)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/conferences" element={<Conferences />} />
          <Route path="/conference/:id" element={<ConferenceDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/speakers" element={<Speakers />} />
          <Route path="/top-rated" element={<TopRated />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/badges" element={<Badges />} />
          <Route path="/book-ticket/:id" element={<TicketBooking />} />
          <Route path="/submit-paper" element={<PaperSubmission />} />
          <Route path="/admin/conferences" element={<AdminConferenceManager />} />
          <Route path="/admin/review" element={<ReviewManager />} />

        </Routes>
      </main>
      <footer
        style={{
          background: '#020617',
          color: '#9ca3af',
          textAlign: 'center',
          padding: '28px 16px',
          marginTop: '40px',
          fontSize: 13,
        }}
      >
        <p>
          © {new Date().getFullYear()} ConfEasy · Crafted for professional conference experiences.
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <AppContent />
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}


export default App;
