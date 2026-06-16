import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ConnectButton from '../components/dashboard/ConnectButton';
import StatsCard from '../components/dashboard/StatsCard';
import { useSessionTimer } from '../hooks/useSessionTimer';
import { mockServers, mockConnectionLogs } from '../services/mockData';
import './DashboardPage.css';

const DashboardPage = () => {
  const {
    isConnected, isConnecting, selectedServer, setSelectedServer,
    protocol, setProtocol, sessionStart,
    downloadSpeed, uploadSpeed, currentIP, connect,
  } = useApp();

  const sessionTime = useSessionTimer(sessionStart);
  const [showServerPicker, setShowServerPicker] = useState(false);

  const protocols = ['WireGuard', 'OpenVPN', 'IKEv2', 'Auto'];

  return (
    <div className="dashboard">
      {/* ── Top: Connect card ── */}
      <div className="dashboard__hero">
        <div className="dashboard__hero-left">
          <div className="dashboard__connect-card">
            <div className="dashboard__connect-status">
              <div className={`dashboard__connect-indicator ${isConnected ? 'on' : ''} ${isConnecting ? 'connecting' : ''}`} />
              <div>
                <p className="dashboard__connect-label">
                  {isConnecting ? 'Establishing secure tunnel…' : isConnected ? 'Your connection is protected' : 'Your connection is exposed'}
                </p>
                {isConnected && (
                  <p className="dashboard__connect-sub">All traffic encrypted via {protocol}</p>
                )}
              </div>
            </div>
            <ConnectButton />
          </div>

          {/* Server selector */}
          <div className="dashboard__server-selector" onClick={() => setShowServerPicker(p => !p)}>
            <span className="dashboard__server-flag">{selectedServer.flag}</span>
            <div className="dashboard__server-info">
              <span className="dashboard__server-country">{selectedServer.country}</span>
              <span className="dashboard__server-city">{selectedServer.city} · {selectedServer.ping} ms</span>
            </div>
            <div className={`dashboard__server-ping ${selectedServer.ping < 50 ? 'low' : selectedServer.ping < 100 ? 'mid' : 'high'}`}>
              {selectedServer.ping} ms
            </div>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
              style={{ transform: showServerPicker ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>
              <path d="M19 9l-7 7-7-7"/>
            </svg>
          </div>

          {/* Inline server picker */}
          {showServerPicker && (
            <div className="dashboard__server-list">
              {mockServers.slice(0, 6).map(s => (
                <button
                  key={s.id}
                  className={`dashboard__server-option ${selectedServer.id === s.id ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedServer(s);
                    setShowServerPicker(false);
                    if (isConnected) connect(s);
                  }}
                >
                  <span>{s.flag}</span>
                  <span className="dashboard__server-option-name">{s.city}, {s.code}</span>
                  <span className={`dashboard__server-option-ping ${s.ping < 50 ? 'low' : s.ping < 100 ? 'mid' : 'high'}`}>{s.ping}ms</span>
                </button>
              ))}
              <Link to="/servers" className="dashboard__server-all" onClick={() => setShowServerPicker(false)}>
                View all servers →
              </Link>
            </div>
          )}
        </div>

        {/* Map placeholder */}
        <div className="dashboard__map">
          <div className="dashboard__map-bg">
            <MapGrid />
            {isConnected && (
              <div className="dashboard__map-pin" style={{ top: '40%', left: '30%' }}>
                <span className="dashboard__map-pin-dot" />
                <span className="dashboard__map-pin-ring" />
              </div>
            )}
          </div>
          {isConnected && (
            <div className="dashboard__map-label">
              Connected to {selectedServer.city}, {selectedServer.country}
            </div>
          )}
        </div>
      </div>

      {/* ── Stats grid ── */}
      <div className="dashboard__stats">
        <StatsCard
          icon={<IpIcon />}
          label="Your IP Address"
          value={isConnected ? currentIP : '—'}
          sub={isConnected ? `${selectedServer.country}` : 'Not masked'}
        />
        <StatsCard
          icon={<DownIcon />}
          label="Download Speed"
          value={isConnected ? `${downloadSpeed} Mbps` : '—'}
          sub="Current session"
          accent={isConnected}
        />
        <StatsCard
          icon={<UpIcon />}
          label="Upload Speed"
          value={isConnected ? `${uploadSpeed} Mbps` : '—'}
          sub="Current session"
        />
        <StatsCard
          icon={<TimerIcon />}
          label="Session Duration"
          value={isConnected ? sessionTime : '00:00:00'}
          sub={isConnected ? 'Active session' : 'Not connected'}
        />
        <StatsCard
          icon={<ShieldIcon />}
          label="Protocol"
          value={protocol}
          sub="Encryption: AES-256"
        />
        <StatsCard
          icon={<ServerStatIcon />}
          label="Server Load"
          value={isConnected ? `${selectedServer.load}%` : '—'}
          sub={isConnected ? `${selectedServer.city} server` : 'No server selected'}
        />
      </div>

      {/* ── Protocol selector ── */}
      <div className="dashboard__section">
        <h2 className="dashboard__section-title">VPN Protocol</h2>
        <div className="dashboard__protocols">
          {protocols.map(p => (
            <button
              key={p}
              className={`dashboard__protocol-btn ${protocol === p ? 'active' : ''}`}
              onClick={() => setProtocol(p)}
            >
              {p}
              {p === 'WireGuard' && <span className="dashboard__protocol-tag">Fastest</span>}
              {p === 'OpenVPN'   && <span className="dashboard__protocol-tag">Most Compatible</span>}
            </button>
          ))}
        </div>
      </div>

      {/* ── Connection logs ── */}
      <div className="dashboard__section">
        <div className="dashboard__section-header">
          <h2 className="dashboard__section-title">Recent Connections</h2>
        </div>
        <div className="dashboard__logs">
          {mockConnectionLogs.map(log => (
            <div key={log.id} className="dashboard__log-row">
              <span className={`dashboard__log-event ${log.event === 'Connected' ? 'on' : 'off'}`}>
                {log.event}
              </span>
              <span className="dashboard__log-server">{log.server}</span>
              <span className="dashboard__log-proto">{log.protocol}</span>
              <span className="dashboard__log-time">{log.date} · {log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* Minimal SVG world grid for the map */
const MapGrid = () => (
  <svg width="100%" height="100%" viewBox="0 0 800 350" fill="none" xmlns="http://www.w3.org/2000/svg" opacity="0.15">
    {/* Grid lines */}
    {[...Array(9)].map((_, i) => (
      <line key={`h${i}`} x1="0" y1={i*40+15} x2="800" y2={i*40+15} stroke="currentColor" strokeWidth="0.5"/>
    ))}
    {[...Array(17)].map((_, i) => (
      <line key={`v${i}`} x1={i*50} y1="0" x2={i*50} y2="350" stroke="currentColor" strokeWidth="0.5"/>
    ))}
    {/* Rough continent blobs */}
    <ellipse cx="200" cy="140" rx="80" ry="50" fill="currentColor" opacity="0.5"/>
    <ellipse cx="220" cy="210" rx="60" ry="55" fill="currentColor" opacity="0.5"/>
    <ellipse cx="430" cy="130" rx="100" ry="60" fill="currentColor" opacity="0.5"/>
    <ellipse cx="540" cy="175" rx="50" ry="65" fill="currentColor" opacity="0.5"/>
    <ellipse cx="650" cy="150" rx="55" ry="40" fill="currentColor" opacity="0.5"/>
    <ellipse cx="670" cy="220" rx="30" ry="40" fill="currentColor" opacity="0.4"/>
    <ellipse cx="350" cy="240" rx="25" ry="35" fill="currentColor" opacity="0.4"/>
  </svg>
);

const IpIcon = () => (
  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
  </svg>
);
const DownIcon = () => (
  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M12 5v14M5 12l7 7 7-7"/>
  </svg>
);
const UpIcon = () => (
  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M12 19V5M5 12l7-7 7 7"/>
  </svg>
);
const TimerIcon = () => (
  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const ShieldIcon = () => (
  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const ServerStatIcon = () => (
  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="7" rx="2"/>
    <rect x="2" y="14" width="20" height="7" rx="2"/>
  </svg>
);

export default DashboardPage;
