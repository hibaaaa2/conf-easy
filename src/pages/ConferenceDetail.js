import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { conferences } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

export default function ConferenceDetail() {
  const { id } = useParams();
  const { currentUser, registerForEvent } = useAuth();
  const navigate = useNavigate();
  const conf = conferences.find(c => c.id === parseInt(id));

  if (!conf) return <div className="container"><h2>Conference not found</h2></div>;

  const handleRegister = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    registerForEvent(conf.id);
    alert('✅ Registered successfully!');
  };

  return (
    <div>
      <div className="container" style={{ marginTop: '30px' }}>
        
        {/* Back Link */}
        <Link to="/conferences" style={{ 
          color: '#667eea', 
          textDecoration: 'none', 
          fontWeight: '600', 
          marginBottom: '20px', 
          display: 'inline-block' 
        }}>
          ← Back to Conferences
        </Link>

        {/* Conference Image */}
        <img 
          src={conf.image} 
          alt={conf.title} 
          style={{ 
            width: '100%', 
            maxWidth: '600px', 
            height: '400px', 
            objectFit: 'cover', 
            borderRadius: '12px', 
            margin: '20px 0' 
          }} 
        />

        {/* Conference Title & Description */}
        <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
          {conf.title}
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          color: '#6b7280', 
          lineHeight: '1.6', 
          marginBottom: '30px' 
        }}>
          {conf.description}
        </p>

        {/* Conference Details Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px', 
          marginBottom: '30px' 
        }}>
          <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
            <strong>📍 Location:</strong> {conf.location}
          </div>
          <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
            <strong>📅 Date:</strong> {conf.date}
          </div>
          <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
            <strong>💰 Price:</strong> ₹{conf.price}
          </div>
          <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
            <strong>⭐ Rating:</strong> {conf.rating}
          </div>
          <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
            <strong>📌 Category:</strong> {conf.category}
          </div>
          <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
            <strong>👥 Seats:</strong> {conf.capacity - conf.registered}/{conf.capacity}
          </div>
        </div>

        {/* Highlights */}
        {conf.highlights && (
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '1.3rem' }}>🎯 Highlights</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {conf.highlights.map((highlight, idx) => (
                <span key={idx} style={{
                  background: '#ede9fe',
                  color: '#667eea',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontWeight: '600'
                }}>
                  ✓ {highlight}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Book Ticket Card */}
        <div style={{ 
          background: '#f9fafb', 
          padding: '30px', 
          borderRadius: '12px', 
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <h3 style={{ marginBottom: '20px' }}>🎫 {conf.capacity - conf.registered} Seats Available</h3>
          <Link
            to={`/book-ticket/${conf.id}`}
            style={{
              display: 'inline-block',
              padding: '15px 40px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: '600',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}
            onMouseEnter={(e) => e.target.style.opacity = '0.9'}
            onMouseLeave={(e) => e.target.style.opacity = '1'}
          >
            🎫 Book Ticket
          </Link>
          {currentUser && (
            <p style={{ marginTop: '15px', color: '#667eea', fontWeight: '600' }}>
              ✓ Logged in as: {currentUser.name}
            </p>
          )}
        </div>

        {/* Reviews Section */}
        {conf.reviews_list && conf.reviews_list.length > 0 && (
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '20px', fontSize: '1.3rem' }}>
              ⭐ Reviews ({conf.reviews})
            </h3>
            <div style={{ display: 'grid', gap: '15px' }}>
              {conf.reviews_list.map((review, idx) => (
                <div key={idx} style={{
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  padding: '15px',
                  borderRadius: '8px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <strong>{review.name}</strong>
                    <span style={{ color: '#FFD700' }}>
                      {'⭐'.repeat(review.rating)}
                    </span>
                  </div>
                  <p style={{ color: '#6b7280' }}>{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificate Download Section */}
        {currentUser && currentUser.registeredEvents && currentUser.registeredEvents.includes(conf.id) && (
          <div style={{
            background: 'linear-gradient(135deg, #FFD700, #FFA500)',
            padding: '30px',
            borderRadius: '12px',
            textAlign: 'center',
            marginTop: '30px',
            border: '3px solid #FFD700'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: '#333' }}>
              🎓 Certificate of Attendance
            </h3>
            <p style={{ marginBottom: '20px', color: '#555' }}>
              Download your official certificate after attending this conference
            </p>
            <button
              onClick={() => {
                const certificateContent = `
╔════════════════════════════════════════════════════════════════╗
║                    CERTIFICATE OF ATTENDANCE                   ║
║                                                                ║
║  This is to certify that                                       ║
║  ${currentUser?.name?.toUpperCase()}
║                                                                ║
║  has successfully completed and attended the                   ║
║  ${conf.title}
║                                                                ║
║  Date: ${conf.date}                                            ║
║                                                                ║
║  🏆 Certificate ID: CONF-${Math.random().toString(36).substring(7).toUpperCase()}  ║
║                                                                ║
║  ConfEasy - Professional Conference Management Platform       ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
                `;
                const element = document.createElement('a');
                const file = new Blob([certificateContent], {type: 'text/plain'});
                element.href = URL.createObjectURL(file);
                element.download = `Certificate_${currentUser?.name?.replace(/\s+/g, '_')}.txt`;
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
                alert(`🎓 Certificate downloaded!\n\nAward to: ${currentUser?.name}\nEvent: ${conf.title}`);
              }}
              style={{
                padding: '15px 40px',
                background: '#333',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '18px',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
              }}
              onMouseEnter={(e) => e.target.style.background = '#555'}
              onMouseLeave={(e) => e.target.style.background = '#333'}
            >
              📥 Download Certificate
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
