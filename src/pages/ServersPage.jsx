import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { mockServers } from '../services/mockData';
import './ServersPage.css';

const ServersPage = () => {
  const { selectedServer, setSelectedServer, favoriteServers, toggleFavorite, connect, isConnected } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all | favorites | recommended | recent

  const { recentServers } = useApp();

  const filtered = useMemo(() => {
    let list = mockServers;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(s => s.country.toLowerCase().includes(q) || s.city.toLowerCase().includes(q) || s.code.toLowerCase().includes(q));
    }
    if (filter === 'favorites')    list = list.filter(s => favoriteServers.includes(s.id));
    if (filter === 'recommended')  list = list.filter(s => s.featured);
    if (filter === 'recent')       list = list.filter(s => recentServers.includes(s.id));
    return list;
  }, [search, filter, favoriteServers, recentServers]);

  const handleConnect = (server) => {
    setSelectedServer(server);
    connect(server);
  };

  return (
    <div className="servers-page">
      {/* Search + filters */}
      <div className="servers-page__toolbar">
        <div className="servers-page__search">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search countries or cities…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button onClick={() => setSearch('')}>✕</button>}
        </div>

        <div className="servers-page__filters">
          {['all', 'recommended', 'favorites', 'recent'].map(f => (
            <button
              key={f}
              className={`servers-page__filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {f === 'favorites' && favoriteServers.length > 0 && (
                <span className="servers-page__filter-count">{favoriteServers.length}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="servers-page__count">
        {filtered.length} server{filtered.length !== 1 ? 's' : ''} available
      </p>

      {/* Server grid */}
      {filtered.length === 0 ? (
        <div className="servers-page__empty">
          <span>🔍</span>
          <p>No servers found for "{search}"</p>
        </div>
      ) : (
        <div className="servers-page__grid">
          {filtered.map(server => (
            <ServerCard
              key={server.id}
              server={server}
              isSelected={selectedServer.id === server.id}
              isConnected={isConnected && selectedServer.id === server.id}
              isFavorite={favoriteServers.includes(server.id)}
              onFavorite={() => toggleFavorite(server.id)}
              onConnect={() => handleConnect(server)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ServerCard = ({ server, isSelected, isConnected, isFavorite, onFavorite, onConnect }) => (
  <div className={`server-card ${isSelected ? 'server-card--selected' : ''} ${isConnected ? 'server-card--connected' : ''}`}>
    <div className="server-card__header">
      <span className="server-card__flag">{server.flag}</span>
      <div className="server-card__info">
        <span className="server-card__country">{server.country}</span>
        <span className="server-card__city">{server.city}</span>
      </div>
      {server.featured && <span className="server-card__badge">⭐</span>}
      <button
        className={`server-card__fav ${isFavorite ? 'server-card__fav--on' : ''}`}
        onClick={e => { e.stopPropagation(); onFavorite(); }}
        title={isFavorite ? 'Remove favorite' : 'Add favorite'}
      >
        ♥
      </button>
    </div>

    <div className="server-card__stats">
      <div className="server-card__stat">
        <span className="server-card__stat-label">Ping</span>
        <span className={`server-card__stat-val ${server.ping < 50 ? 'low' : server.ping < 100 ? 'mid' : 'high'}`}>
          {server.ping} ms
        </span>
      </div>
      <div className="server-card__stat">
        <span className="server-card__stat-label">Load</span>
        <LoadBar load={server.load} />
      </div>
      <div className="server-card__stat">
        <span className="server-card__stat-label">Protocol</span>
        <span className="server-card__stat-val neutral">{server.protocol}</span>
      </div>
    </div>

    <button
      className={`server-card__connect ${isConnected ? 'server-card__connect--on' : ''}`}
      onClick={onConnect}
    >
      {isConnected ? '● Connected' : isSelected ? 'Reconnect' : 'Connect'}
    </button>
  </div>
);

const LoadBar = ({ load }) => {
  const color = load < 40 ? '#00d4aa' : load < 70 ? '#f59e0b' : '#ef4444';
  return (
    <div className="load-bar">
      <div className="load-bar__track">
        <div className="load-bar__fill" style={{ width: `${load}%`, background: color }} />
      </div>
      <span style={{ color }}>{load}%</span>
    </div>
  );
};

export default ServersPage;
