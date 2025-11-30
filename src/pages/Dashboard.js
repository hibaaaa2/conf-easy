import React from 'react';
import { useAuth } from '../context/AuthContext';
import { conferences } from '../data/mockData';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Please login first</h2>
      <Link to="/login">Go to Login</Link>
    </div>;
  }

  const registered = conferences.filter(c => currentUser.registeredEvents?.includes(c.id));

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1>👤 My Dashboard</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        margin: '40px 0'
      }}>
        <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
          <h3 style={{ color: '#667eea' }}>{registered.length}</h3>
          <p>Registered Events</p>
        </div>
        <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
          <h3 style={{ color: '#667eea' }}>Welcome!</h3>
          <p>{currentUser.name}</p>
        </div>
      </div>

      <h2 style={{ marginTop: '40px', marginBottom: '20px' }}>📋 My Registrations</h2>
      
      {registered.length === 0 ? (
        <div style={{ background: '#f9fafb', padding: '40px', textAlign: 'center', borderRadius: '12px' }}>
          <p style={{ color: '#6b7280', marginBottom: '20px' }}>You haven't registered for any conferences yet</p>
          <Link to="/conferences" style={{
            display: 'inline-block',
            padding: '10px 20px',
            background: '#667eea',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '600'
          }}>
            Explore Conferences
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {registered.map(conf => (
            <div key={conf.id} style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              border: '2px solid #667eea'
            }}>
              <img src={conf.image} alt={conf.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
              <div style={{ padding: '15px' }}>
                <h3 style={{ marginBottom: '10px' }}>{conf.title}</h3>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '10px' }}>
                  📍 {conf.location}
                </p>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '10px' }}>
                  📅 {conf.date}
                </p>
                <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#667eea' }}>
                  ✅ Registered
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
