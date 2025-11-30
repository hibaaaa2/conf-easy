import React, { useState } from 'react';
import { conferences } from '../data/mockData';

export default function Calendar() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [selectedMonth, setSelectedMonth] = useState(10); // November

  const getEventsForMonth = (monthIndex) => {
    return conferences.filter(conf => {
      const confMonth = new Date(conf.date).getMonth();
      return confMonth === monthIndex;
    });
  };

  const monthEvents = getEventsForMonth(selectedMonth);

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.5rem' }}>📅 Event Calendar</h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>Browse conferences by month</p>
      </div>

      <div className="container" style={{ padding: '40px 20px' }}>
        {/* Month Selector */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
          gap: '10px',
          marginBottom: '40px'
        }}>
          {months.map((month, idx) => (
            <button
              key={month}
              onClick={() => setSelectedMonth(idx)}
              style={{
                padding: '12px',
                background: selectedMonth === idx ? '#667eea' : '#f3f4f6',
                color: selectedMonth === idx ? 'white' : '#1f2937',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {month}
            </button>
          ))}
        </div>

        {/* Events List */}
        <h2 style={{ marginBottom: '20px' }}>
          Events in {months[selectedMonth]} 2025
        </h2>

        {monthEvents.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
            <p>No events scheduled for {months[selectedMonth]}</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '20px' }}>
            {monthEvents.map(conf => (
              <div
                key={conf.id}
                style={{
                  background: 'white',
                  padding: '20px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  borderLeft: '4px solid #667eea',
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr',
                  gap: '20px',
                  alignItems: 'center'
                }}
              >
                <div style={{
                  background: '#667eea',
                  color: 'white',
                  padding: '20px',
                  borderRadius: '8px',
                  textAlign: 'center',
                  minWidth: '100px'
                }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                    {new Date(conf.date).getDate()}
                  </div>
                  <div style={{ fontSize: '12px', opacity: 0.9 }}>
                    {months[new Date(conf.date).getMonth()]}
                  </div>
                </div>
                <div>
                  <h3 style={{ marginBottom: '10px' }}>{conf.title}</h3>
                  <p style={{ color: '#6b7280', marginBottom: '10px' }}>
                    📍 {conf.location}
                  </p>
                  <p style={{ color: '#6b7280', marginBottom: '10px' }}>
                    💰 ₹{conf.price} | ⭐ {conf.rating}
                  </p>
                  <span style={{
                    background: '#667eea',
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {conf.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
