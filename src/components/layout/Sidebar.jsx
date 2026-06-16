import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './Sidebar.css';

const Sidebar = () => {
  const { sidebarCollapsed, setSidebarCollapsed, logout, user, unreadCount, isConnected } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className={`sidebar ${sidebarCollapsed ? 'sidebar--collapsed' : ''}`}>
      {/* Logo */}
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <ShieldIcon />
        </div>
        {!sidebarCollapsed && <span className="sidebar__logo-text">LooD VPN</span>}
      </div>

      {/* Connection badge */}
      {!sidebarCollapsed && (
        <div className={`sidebar__status ${isConnected ? 'sidebar__status--on' : ''}`}>
          <span className="sidebar__status-dot" />
          <span>{isConnected ? 'Connected' : 'Not Connected'}</span>
        </div>
      )}

      {/* Navigation */}
      <nav className="sidebar__nav">
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `sidebar__item ${isActive ? 'sidebar__item--active' : ''}`}
            title={sidebarCollapsed ? item.label : undefined}
          >
            <span className="sidebar__item-icon">{item.icon}</span>
            {!sidebarCollapsed && <span className="sidebar__item-label">{item.label}</span>}
            {item.badge && unreadCount > 0 && (
              <span className={`sidebar__badge ${sidebarCollapsed ? 'sidebar__badge--dot' : ''}`}>
                {sidebarCollapsed ? '' : unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="sidebar__bottom">
        <button
          className="sidebar__collapse-btn"
          onClick={() => setSidebarCollapsed(p => !p)}
          title={sidebarCollapsed ? 'Expand' : 'Collapse'}
        >
          <ChevronIcon flipped={sidebarCollapsed} />
          {!sidebarCollapsed && <span>Collapse</span>}
        </button>

        {user && (
          <div className="sidebar__user">
            <div className="sidebar__avatar">{user.name.charAt(0)}</div>
            {!sidebarCollapsed && (
              <div className="sidebar__user-info">
                <span className="sidebar__user-name">{user.name}</span>
                <span className="sidebar__user-plan">{user.plan}</span>
              </div>
            )}
            {!sidebarCollapsed && (
              <button className="sidebar__logout" onClick={handleLogout} title="Logout">
                <LogoutIcon />
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};

/* ── Icon SVGs ── */
const HomeIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
    <path d="M9 21V12h6v9"/>
  </svg>
);
const ServerIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/>
    <circle cx="6" cy="6.5" r="1" fill="currentColor"/><circle cx="6" cy="17.5" r="1" fill="currentColor"/>
  </svg>
);
const UserIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const SettingsIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
  </svg>
);
const StarIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
  </svg>
);
const SupportIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
  </svg>
);
const BellIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
  </svg>
);
const ShieldIcon = () => (
  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const LogoutIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
  </svg>
);
const ChevronIcon = ({ flipped }) => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
    style={{ transform: flipped ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>
    <path d="M15 18l-6-6 6-6"/>
  </svg>
);

const NAV_ITEMS = [
  { to: '/dashboard',      label: 'Dashboard',    icon: <HomeIcon /> },
  { to: '/servers',        label: 'Servers',       icon: <ServerIcon /> },
  { to: '/account',        label: 'Account',       icon: <UserIcon /> },
  { to: '/settings',       label: 'Settings',      icon: <SettingsIcon /> },
  { to: '/plans',          label: 'Upgrade',       icon: <StarIcon /> },
  { to: '/support',        label: 'Support',       icon: <SupportIcon /> },
  { to: '/notifications',  label: 'Notifications', icon: <BellIcon />, badge: true },
];

export default Sidebar;
