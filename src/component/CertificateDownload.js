import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function CertificateDownload({ conferenceName, conferenceDate }) {
  const { currentUser } = useAuth();

  const handleDownload = () => {
    const certificateContent = `
╔════════════════════════════════════════════════════════════════╗
║                    CERTIFICATE OF ATTENDANCE                   ║
║                                                                ║
║  This is to certify that                                       ║
║  ${currentUser?.name?.toUpperCase().padEnd(47, ' ')}║
║                                                                ║
║  has successfully completed and attended the                   ║
║  ${conferenceName.substring(0, 50).padEnd(50, ' ')}║
║                                                                ║
║  Date: ${conferenceDate}                                  ║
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

    alert(`🎓 Certificate downloaded!\n\nAward to: ${currentUser?.name}\nEvent: ${conferenceName}`);
  };

  return (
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
        onClick={handleDownload}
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
  );
}
