import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './TopBar.css';

const TopBar = ({ title, mobileMenuOpen, setMobileMenuOpen }) => {
  const { user, unreadCount, isConnected, theme, toggleTheme } = useApp();
  const navigate = useNavigate();

  return (
    <header className="topbar">
      {/* Mobile menu button */}
      <button
        className="topbar__menu-btn"
        onClick={() => setMobileMenuOpen(p => !p)}
        aria-label="Toggle menu"
      >
        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          {mobileMenuOpen
            ? <path d="M18 6L6 18M6 6l12 12"/>
            : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
          }
        </svg>
      </button>

      <h1 className="topbar__title">{title}</h1>

      <div className="topbar__actions">
        {/* Connection pill */}
        <div className={`topbar__status ${isConnected ? 'topbar__status--on' : ''}`}>
          <span className="topbar__status-dot" />
          <span className="topbar__status-text">{isConnected ? 'Protected' : 'Unprotected'}</span>
        </div>

        {/* Theme toggle */}
        <button className="topbar__icon-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>

        {/* Notifications */}
        <button
          className="topbar__icon-btn topbar__notif-btn"
          onClick={() => navigate('/notifications')}
          title="Notifications"
        >
          <BellIcon />
          {unreadCount > 0 && <span className="topbar__notif-badge">{unreadCount}</span>}
        </button>

        {/* Avatar */}
        {user && (
          <Link to="/account" className="topbar__avatar" title="Account">
            {user.name.charAt(0)}
          </Link>
        )}
      </div>
    </header>
  );
};

const BellIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
  </svg>
);
const SunIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);
const MoonIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
  </svg>
);

export default TopBar;
