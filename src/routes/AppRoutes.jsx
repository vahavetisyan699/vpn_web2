import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

import LandingPage       from '../pages/LandingPage';
import LoginPage         from '../pages/LoginPage';
import RegisterPage      from '../pages/RegisterPage';
import AppLayout         from '../components/layout/AppLayout';
import DashboardPage     from '../pages/DashboardPage';
import ServersPage       from '../pages/ServersPage';
import AccountPage       from '../pages/AccountPage';
import SettingsPage      from '../pages/SettingsPage';
import PlansPage         from '../pages/PlansPage';
import SupportPage       from '../pages/SupportPage';
import NotificationsPage from '../pages/NotificationsPage';

/* Redirects unauthenticated users to /login */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

/* Redirects already-authenticated users away from auth pages */
const PublicOnlyRoute = ({ children }) => {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
};

const AppRoutes = () => (
  <Routes>
    {/* Public */}
    <Route path="/" element={<LandingPage />} />
    <Route path="/login"    element={<PublicOnlyRoute><LoginPage /></PublicOnlyRoute>} />
    <Route path="/register" element={<PublicOnlyRoute><RegisterPage /></PublicOnlyRoute>} />

    {/* Protected app shell */}
    <Route
      element={
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/dashboard"     element={<DashboardPage />} />
      <Route path="/servers"       element={<ServersPage />} />
      <Route path="/account"       element={<AccountPage />} />
      <Route path="/settings"      element={<SettingsPage />} />
      <Route path="/plans"         element={<PlansPage />} />
      <Route path="/support"       element={<SupportPage />} />
      <Route path="/notifications" element={<NotificationsPage />} />
    </Route>

    {/* Fallback */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
