import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { mockUser, mockServers, mockNotifications } from '../services/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // ── Auth state ──
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // ── VPN connection state ──
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [selectedServer, setSelectedServer] = useState(mockServers[0]);
  const [protocol, setProtocol] = useState('WireGuard');
  const [sessionStart, setSessionStart] = useState(null);
  const [downloadSpeed, setDownloadSpeed] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState(0);
  const [currentIP, setCurrentIP] = useState('—');
  const [favoriteServers, setFavoriteServers] = useState(['s1', 's3', 's9']);
  const [recentServers, setRecentServers] = useState(['s1', 's2', 's3']);

  // ── UI state ──
  const [theme, setTheme] = useState('dark');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  // ── Settings ──
  const [settings, setSettings] = useState({
    autoConnect: false,
    killSwitch: true,
    dnsLeak: true,
    splitTunneling: false,
    language: 'English',
    notifications: true,
  });

  // Simulate speed updates while connected
  useEffect(() => {
    if (!isConnected) {
      setDownloadSpeed(0);
      setUploadSpeed(0);
      return;
    }
    const interval = setInterval(() => {
      setDownloadSpeed(parseFloat((Math.random() * 80 + 20).toFixed(1)));
      setUploadSpeed(parseFloat((Math.random() * 20 + 5).toFixed(1)));
    }, 1500);
    return () => clearInterval(interval);
  }, [isConnected]);

  const login = useCallback(async (email, password) => {
    // Simulate API call
    await new Promise(r => setTimeout(r, 1200));
    setUser(mockUser);
    setIsAuthenticated(true);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
    setIsConnected(false);
    setSessionStart(null);
  }, []);

  const register = useCallback(async (data) => {
    await new Promise(r => setTimeout(r, 1400));
    setUser({ ...mockUser, name: data.name, email: data.email });
    setIsAuthenticated(true);
    return { success: true };
  }, []);

  const connect = useCallback(async (server = selectedServer) => {
    setIsConnecting(true);
    // Simulate handshake delay
    await new Promise(r => setTimeout(r, 2500));
    setIsConnected(true);
    setIsConnecting(false);
    setSessionStart(Date.now());
    setCurrentIP(server.ip);
    setRecentServers(prev => [server.id, ...prev.filter(id => id !== server.id)].slice(0, 5));
  }, [selectedServer]);

  const disconnect = useCallback(async () => {
    setIsConnecting(true);
    await new Promise(r => setTimeout(r, 800));
    setIsConnected(false);
    setIsConnecting(false);
    setSessionStart(null);
    setCurrentIP('—');
  }, []);

  const toggleFavorite = useCallback((serverId) => {
    setFavoriteServers(prev =>
      prev.includes(serverId) ? prev.filter(id => id !== serverId) : [...prev, serverId]
    );
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const updateSettings = useCallback((key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      return next;
    });
  }, []);

  const value = {
    // Auth
    isAuthenticated, user, login, logout, register,
    // VPN
    isConnected, isConnecting, selectedServer, setSelectedServer,
    protocol, setProtocol, sessionStart,
    downloadSpeed, uploadSpeed, currentIP,
    favoriteServers, toggleFavorite, recentServers,
    connect, disconnect,
    // UI
    theme, toggleTheme,
    sidebarCollapsed, setSidebarCollapsed,
    // Notifications
    notifications, unreadCount, markNotificationRead, markAllNotificationsRead,
    // Settings
    settings, updateSettings,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
