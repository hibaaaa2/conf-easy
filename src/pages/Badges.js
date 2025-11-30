import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Badges() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>
      <h2>🔒 Please login to view your badges</h2>
    </div>;
  }

  const registeredCount = currentUser.registeredEvents?.length || 0;
  
  const allBadges = [
    { name: '🥉 Bronze', icon: '🥉', requirement: 3, description: 'Attended 3 conferences' },
    { name: '🥈 Silver', icon: '🥈', requirement: 5, description: 'Attended 5 conferences' },
    { name: '🥇 Gold', icon: '🥇', requirement: 10, description: 'Attended 10 conferences' },
    { name: '💎 Platinum', icon: '💎', requirement: 15, description: 'Attended 15 conferences' }
  ];

  const unlockedBadges = allBadges.filter(b => registeredCount >= b.requirement);
  const nextBadge = allBadges.find(b => registeredCount < b.requirement);

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.5rem' }}>🏅 Your Achievements</h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>Keep attending conferences to unlock more badges!</p>
      </div>

      <div className="container" style={{ padding: '40px 20px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '3rem', color: '#667eea', marginBottom: '10px' }}>
            {registeredCount}
          </h2>
          <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>
            Conferences Attended
          </p>
        </div>

        <h2 style={{ marginBottom: '20px', fontSize: '1.8rem' }}>🎖️ Unlocked Badges</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {unlockedBadges.length > 0 ? (
            unlockedBadges.map(badge => (
              <div key={badge.name} style={{
                background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                padding: '30px',
                borderRadius: '12px',
                textAlign: 'center',
                boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>{badge.icon}</div>
                <h3 style={{ marginBottom: '10px', color: '#333' }}>{badge.name}</h3>
                <p style={{ color: '#555', marginBottom: '10px' }}>{badge.description}</p>
                <p style={{ color: '#333', fontWeight: 'bold', fontSize: '12px' }}>✓ UNLOCKED</p>
              </div>
            ))
          ) : (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <p>No badges unlocked yet. Attend more conferences!</p>
            </div>
          )}
        </div>

        {nextBadge && (
          <div>
            <h2 style={{ marginBottom: '20px', fontSize: '1.8rem' }}>🔜 Next Badge</h2>
            <div style={{
              background: '#f3f4f6',
              padding: '30px',
              borderRadius: '12px',
              textAlign: 'center',
              border: '2px dashed #667eea'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '10px', opacity: 0.5 }}>
                {nextBadge.icon}
              </div>
              <h3 style={{ marginBottom: '10px', color: '#667eea' }}>
                {nextBadge.name}
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '15px' }}>
                {nextBadge.description}
              </p>
              <div style={{
                background: 'white',
                padding: '15px',
                borderRadius: '8px',
                color: '#667eea',
                fontWeight: '600'
              }}>
                Attend {nextBadge.requirement - registeredCount} more to unlock!
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
