import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { useApp } from '../../context/AppContext';
import './AppLayout.css';

const PAGE_TITLES = {
  '/dashboard':     'Dashboard',
  '/servers':       'Server Selection',
  '/account':       'My Account',
  '/settings':      'Settings',
  '/plans':         'Subscription Plans',
  '/support':       'Support Center',
  '/notifications': 'Notifications',
};

const AppLayout = () => {
  const { sidebarCollapsed } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || 'LooD VPN';

  return (
    <div className={`app-layout ${sidebarCollapsed ? 'app-layout--collapsed' : ''}`}>
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="app-layout__overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <Sidebar mobileOpen={mobileMenuOpen} />

      <div className="app-layout__main">
        <TopBar
          title={title}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        <main className="app-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
