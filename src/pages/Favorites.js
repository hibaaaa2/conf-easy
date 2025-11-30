import React from 'react';
import { useAuth } from '../context/AuthContext';
import { conferences } from '../data/mockData';
import { Link } from 'react-router-dom';

export default function Favorites() {
  const { favorites } = useAuth();
  const favoriteConferences = conferences.filter(c => favorites.includes(c.id));

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1>❤️ My Wishlist</h1>

      {favoriteConferences.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Your wishlist is empty</h2>
          <p style={{ color: '#6b7280', marginBottom: '20px' }}>Add conferences to your wishlist!</p>
          <Link to="/conferences" style={{
            display: 'inline-block',
            padding: '10px 20px',
            background: '#667eea',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '600'
          }}>
            Browse Conferences
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
          marginTop: '30px'
        }}>
          {favoriteConferences.map(conf => (
            <div key={conf.id} style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              border: '2px solid #667eea'
            }}>
              <img src={conf.image} alt={conf.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
              <div style={{ padding: '15px' }}>
                <h3>{conf.title}</h3>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '10px' }}>
                  ⭐ {conf.rating} | 💰 ₹{conf.price}
                </p>
                <Link to={`/conference/${conf.id}`} style={{
                  display: 'inline-block',
                  padding: '8px 16px',
                  background: '#667eea',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  fontWeight: '600',
                  fontSize: '14px'
                }}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
