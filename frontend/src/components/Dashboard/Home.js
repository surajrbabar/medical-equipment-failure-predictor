import React from 'react';
import { useNavigate } from 'react-router-dom';

const cards = [
  { title: 'Profile', link: '/profile', color: '#4caf50' },
  { title: 'Add Device', link: '/add-device', color: '#2196f3' },
  { title: 'Devices', link: '/devices', color: '#fbc02d' },
  { title: 'Reports', link: '/reports', color: '#7b1fa2' },
  { title: 'Notifications', link: '/notifications', color: '#e53935' },
];

function Home() {
  const navigate = useNavigate();
  return (
    <div style={{padding: '2rem'}}>
      <h2>Hospital Dashboard</h2>
      <div style={{display: 'flex', gap: '2rem', flexWrap: 'wrap'}}>
        {cards.map(card => (
          <div
            key={card.title}
            style={{
              background: card.color,
              color: '#fff',
              padding: '2rem',
              borderRadius: '8px',
              cursor: 'pointer',
              minWidth: '180px',
              textAlign: 'center'
            }}
            onClick={() => navigate(card.link)}
          >
            <h3>{card.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;