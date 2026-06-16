import React from 'react';
import './StatsCard.css';

const StatsCard = ({ icon, label, value, sub, accent = false, loading = false }) => (
  <div className={`stats-card ${accent ? 'stats-card--accent' : ''}`}>
    {loading ? (
      <>
        <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 8 }} />
        <div style={{ flex: 1 }}>
          <div className="skeleton" style={{ width: '60%', height: 12, marginBottom: 8 }} />
          <div className="skeleton" style={{ width: '80%', height: 20 }} />
        </div>
      </>
    ) : (
      <>
        <div className="stats-card__icon">{icon}</div>
        <div className="stats-card__info">
          <span className="stats-card__label">{label}</span>
          <span className="stats-card__value">{value}</span>
          {sub && <span className="stats-card__sub">{sub}</span>}
        </div>
      </>
    )}
  </div>
);

export default StatsCard;
