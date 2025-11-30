import React from 'react';
import { conferences } from '../data/mockData';
import { Link } from 'react-router-dom';

export default function TopRated() {
  const sorted = [...conferences].sort((a, b) => b.rating - a.rating);

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center'
      }}>
        <h1>🏆 Top Rated Conferences</h1>
        <p>Most loved by our community</p>
      </div>

      <div className="container" style={{ padding: '60px 20px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {sorted.map(conf => (
            <div key={conf.id} style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              border: '3px solid #FFD700',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: '#FFD700',
                color: '#333',
                padding: '8px 12px',
                borderRadius: '50%',
                fontWeight: 'bold'
              }}>
                ⭐ {conf.rating}
              </div>
              <img src={conf.image} alt={conf.title} style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover'
              }} />
              <div style={{ padding: '20px' }}>
                <h3>{conf.title}</h3>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '10px' }}>
                  {conf.reviews} reviews | ₹{conf.price}
                </p>
                <Link to={`/conference/${conf.id}`} style={{
                  display: 'inline-block',
                  padding: '8px 16px',
                  background: '#667eea',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  fontWeight: '600'
                }}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
