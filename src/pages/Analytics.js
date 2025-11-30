import React from 'react';
import { useAuth } from '../context/AuthContext';
import { conferences } from '../data/mockData';

export default function Analytics() {
  const { currentUser } = useAuth();

  // Admin check
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ color: '#667eea', marginBottom: '20px' }}>🔒 Admin Access Only</h2>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          You don't have permission to view this page
        </p>
      </div>
    );
  }

  // Calculate stats
  const totalRegistrations = conferences.reduce((sum, c) => sum + c.registered, 0);
  const avgRating = (conferences.reduce((sum, c) => sum + c.rating, 0) / conferences.length).toFixed(1);
  const totalRevenue = conferences.reduce((sum, c) => sum + (c.price * c.registered), 0);
  const totalCapacity = conferences.reduce((sum, c) => sum + c.capacity, 0);
  const occupancyRate = ((totalRegistrations / totalCapacity) * 100).toFixed(1);

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📊 Analytics Dashboard</h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>Admin Performance Overview</p>
      </div>

      <div className="container" style={{ padding: '40px 20px' }}>
        
        {/* KPI Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>💰 Total Revenue</h3>
            <p style={{ fontSize: '28px', fontWeight: 'bold' }}>₹{totalRevenue.toLocaleString()}</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>👥 Total Registrations</h3>
            <p style={{ fontSize: '28px', fontWeight: 'bold' }}>{totalRegistrations}</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>⭐ Average Rating</h3>
            <p style={{ fontSize: '28px', fontWeight: 'bold' }}>{avgRating} / 5</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>📅 Total Events</h3>
            <p style={{ fontSize: '28px', fontWeight: 'bold' }}>{conferences.length}</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>📊 Occupancy Rate</h3>
            <p style={{ fontSize: '28px', fontWeight: 'bold' }}>{occupancyRate}%</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '25px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>🎯 Total Capacity</h3>
            <p style={{ fontSize: '28px', fontWeight: 'bold' }}>{totalCapacity}</p>
          </div>
        </div>

        {/* Performance Table */}
        <h2 style={{ marginBottom: '20px', fontSize: '1.8rem', fontWeight: '600' }}>📈 Conference Performance</h2>
        <div style={{
          background: 'white',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          marginBottom: '40px'
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse'
          }}>
            <thead>
              <tr style={{ background: '#667eea', color: 'white' }}>
                <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Conference Name</th>
                <th style={{ padding: '15px', textAlign: 'left', fontWeight: '600' }}>Category</th>
                <th style={{ padding: '15px', textAlign: 'center', fontWeight: '600' }}>Registrations</th>
                <th style={{ padding: '15px', textAlign: 'center', fontWeight: '600' }}>Rating</th>
                <th style={{ padding: '15px', textAlign: 'center', fontWeight: '600' }}>Price</th>
                <th style={{ padding: '15px', textAlign: 'center', fontWeight: '600' }}>Revenue</th>
                <th style={{ padding: '15px', textAlign: 'center', fontWeight: '600' }}>Occupancy</th>
              </tr>
            </thead>
            <tbody>
              {conferences.map((conf, idx) => (
                <tr key={conf.id} style={{
                  borderBottom: '1px solid #e5e7eb',
                  background: idx % 2 === 0 ? 'white' : '#f9fafb'
                }}>
                  <td style={{ padding: '15px', fontWeight: '500' }}>{conf.title}</td>
                  <td style={{ padding: '15px', color: '#6b7280' }}>{conf.category}</td>
                  <td style={{ padding: '15px', textAlign: 'center' }}>{conf.registered}/{conf.capacity}</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: '#667eea', fontWeight: '600' }}>
                    ⭐ {conf.rating}
                  </td>
                  <td style={{ padding: '15px', textAlign: 'center' }}>₹{conf.price}</td>
                  <td style={{ padding: '15px', textAlign: 'center', fontWeight: '600', color: '#667eea' }}>
                    ₹{(conf.price * conf.registered).toLocaleString()}
                  </td>
                  <td style={{
                    padding: '15px',
                    textAlign: 'center',
                    fontWeight: '600',
                    color: ((conf.registered / conf.capacity) * 100) > 75 ? '#22c55e' : '#f97316'
                  }}>
                    {((conf.registered / conf.capacity) * 100).toFixed(0)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div style={{
          background: '#f3f4f6',
          padding: '20px',
          borderRadius: '12px',
          borderLeft: '4px solid #667eea'
        }}>
          <h3 style={{ marginBottom: '10px', color: '#667eea' }}>📌 Summary</h3>
          <p style={{ color: '#6b7280', lineHeight: '1.8' }}>
            Total {conferences.length} conferences with {totalRegistrations} registrations generating ₹{totalRevenue.toLocaleString()} in revenue. 
            Average rating is {avgRating}/5 with {occupancyRate}% occupancy rate across all events.
          </p>
        </div>
      </div>
    </div>
  );
}
