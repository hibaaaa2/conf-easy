import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { conferences } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

export default function TicketBooking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, registerForEvent } = useAuth();
  const conf = conferences.find(c => c.id === parseInt(id));
  const [selectedTicket, setSelectedTicket] = useState(null);

  if (!conf) return <div className="container"><h2>Conference not found</h2></div>;

  const handleBooking = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    if (!selectedTicket) {
      alert('Please select a ticket type');
      return;
    }
    registerForEvent(conf.id);
    alert(`✅ Booked ${selectedTicket.name} ticket for ₹${selectedTicket.price}!\n\nTicket ID: TKT-${Math.random().toString(36).substring(7).toUpperCase()}`);
    navigate('/dashboard');
  };

  return (
    <div className="container" style={{ marginTop: '30px', marginBottom: '40px' }}>
      
      <Link to={`/conference/${conf.id}`} style={{ 
        color: '#667eea', 
        textDecoration: 'none', 
        fontWeight: '600', 
        marginBottom: '20px', 
        display: 'inline-block' 
      }}>
        ← Back to Conference
      </Link>

      <h1 style={{ marginBottom: '10px' }}>{conf.title}</h1>
      <p style={{ color: '#6b7280', marginBottom: '40px' }}>🎫 Select your ticket type</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {conf.ticketTypes?.map(ticket => (
          <div
            key={ticket.id}
            onClick={() => setSelectedTicket(ticket)}
            style={{
              background: selectedTicket?.id === ticket.id 
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                : 'white',
              color: selectedTicket?.id === ticket.id ? 'white' : '#1f2937',
              border: selectedTicket?.id === ticket.id 
                ? '3px solid #667eea' 
                : '2px solid #e5e7eb',
              padding: '30px',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: selectedTicket?.id === ticket.id 
                ? '0 8px 16px rgba(0,0,0,0.2)' 
                : 'none'
            }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>
              {ticket.name}
            </h3>
            <p style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>
              ₹{ticket.price}
            </p>
            <p style={{
              marginBottom: '15px',
              opacity: 0.9,
              lineHeight: '1.6'
            }}>
              {ticket.perks}
            </p>
            <p style={{ fontSize: '12px', opacity: 0.8 }}>
              {ticket.seats} seats available
            </p>
            <button
              style={{
                width: '100%',
                padding: '10px',
                background: selectedTicket?.id === ticket.id ? 'white' : '#667eea',
                color: selectedTicket?.id === ticket.id ? '#667eea' : 'white',
                border: 'none',
                borderRadius: '6px',
                fontWeight: '600',
                cursor: 'pointer',
                marginTop: '15px'
              }}
            >
              {selectedTicket?.id === ticket.id ? '✓ Selected' : 'Select'}
            </button>
          </div>
        ))}
      </div>

      {selectedTicket && (
        <div style={{
          background: '#f9fafb',
          padding: '20px',
          borderRadius: '12px',
          marginBottom: '20px'
        }}>
          <h3>📋 Order Summary</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
            <span>{selectedTicket.name} Ticket</span>
            <span>₹{selectedTicket.price}</span>
          </div>
          <div style={{
            borderTop: '1px solid #e5e7eb',
            paddingTop: '10px',
            marginTop: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 'bold'
          }}>
            <span>Total:</span>
            <span>₹{selectedTicket.price}</span>
          </div>
        </div>
      )}

      <button
        onClick={handleBooking}
        style={{
          width: '100%',
          padding: '15px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '18px',
          fontWeight: '600',
          cursor: 'pointer'
        }}
      >
        ✓ Complete Booking
      </button>

    </div>
  );
}
