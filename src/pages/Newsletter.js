import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '60px 20px',
      textAlign: 'center',
      borderRadius: '12px',
      margin: '40px 0'
    }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>📧 Subscribe to Newsletter</h2>
      <p style={{ marginBottom: '30px', opacity: 0.9 }}>
        Get updates about new conferences, speakers, and exclusive offers
      </p>

      <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px'
            }}
            required
          />
          <button
            type="submit"
            style={{
              padding: '12px 30px',
              background: 'white',
              color: '#667eea',
              border: 'none',
              borderRadius: '6px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Subscribe
          </button>
        </div>
      </form>

      {submitted && (
        <p style={{ marginTop: '20px', fontSize: '16px', fontWeight: '600' }}>
          ✅ Thanks for subscribing!
        </p>
      )}
    </div>
  );
}
