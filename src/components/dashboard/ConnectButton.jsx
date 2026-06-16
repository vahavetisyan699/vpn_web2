import React from 'react';
import { useApp } from '../../context/AppContext';
import './ConnectButton.css';

const ConnectButton = () => {
  const { isConnected, isConnecting, connect, disconnect, selectedServer } = useApp();

  const handleClick = () => {
    if (isConnecting) return;
    isConnected ? disconnect() : connect(selectedServer);
  };

  return (
    <div className="connect-btn-wrapper">
      <div className={`connect-btn-glow ${isConnected ? 'connect-btn-glow--on' : ''} ${isConnecting ? 'connect-btn-glow--connecting' : ''}`} />
      <button
        className={`connect-btn ${isConnected ? 'connect-btn--on' : ''} ${isConnecting ? 'connect-btn--connecting' : ''}`}
        onClick={handleClick}
        aria-label={isConnected ? 'Disconnect VPN' : 'Connect VPN'}
      >
        <div className="connect-btn__ring connect-btn__ring--1" />
        <div className="connect-btn__ring connect-btn__ring--2" />

        <div className="connect-btn__inner">
          {isConnecting ? (
            <>
              <div className="connect-btn__spinner" />
              <span className="connect-btn__label">Connecting…</span>
            </>
          ) : (
            <>
              <PowerIcon />
              <span className="connect-btn__label">{isConnected ? 'Disconnect' : 'Connect'}</span>
            </>
          )}
        </div>
      </button>
    </div>
  );
};

const PowerIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
    <path d="M18.36 6.64a9 9 0 11-12.73 0"/>
    <line x1="12" y1="2" x2="12" y2="12"/>
  </svg>
);

export default ConnectButton;
