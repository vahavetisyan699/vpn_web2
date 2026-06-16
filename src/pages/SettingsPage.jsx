import React from 'react';
import { useApp } from '../context/AppContext';
import Toggle from '../components/common/Toggle';
import './SettingsPage.css';

const PROTOCOLS = ['WireGuard', 'OpenVPN', 'IKEv2', 'Auto'];
const LANGUAGES = ['English', 'Spanish', 'French', 'German', 'Japanese', 'Portuguese'];

const SettingsPage = () => {
  const { settings, updateSettings, protocol, setProtocol, theme, toggleTheme } = useApp();

  return (
    <div className="settings-page">
      {/* Appearance */}
      <SettingsSection title="Appearance" icon="🎨">
        <SettingsRow
          label="Dark Mode"
          desc="Use dark theme across the application"
        >
          <Toggle
            checked={theme === 'dark'}
            onChange={() => toggleTheme()}
          />
        </SettingsRow>
      </SettingsSection>

      {/* Connection */}
      <SettingsSection title="Connection" icon="🔌">
        <SettingsRow label="Auto-Connect" desc="Automatically connect when you start your device">
          <Toggle checked={settings.autoConnect} onChange={v => updateSettings('autoConnect', v)} />
        </SettingsRow>
        <SettingsRow label="Kill Switch" desc="Block all traffic if the VPN connection drops">
          <Toggle checked={settings.killSwitch} onChange={v => updateSettings('killSwitch', v)} />
        </SettingsRow>
        <SettingsRow label="DNS Leak Protection" desc="Prevent your DNS requests from leaking outside the VPN">
          <Toggle checked={settings.dnsLeak} onChange={v => updateSettings('dnsLeak', v)} />
        </SettingsRow>
        <SettingsRow label="Split Tunneling" desc="Choose which apps bypass the VPN tunnel">
          <Toggle checked={settings.splitTunneling} onChange={v => updateSettings('splitTunneling', v)} />
        </SettingsRow>
      </SettingsSection>

      {/* Protocol */}
      <SettingsSection title="VPN Protocol" icon="⚙️">
        <div className="settings-protocols">
          {PROTOCOLS.map(p => (
            <button
              key={p}
              className={`settings-protocol-btn ${protocol === p ? 'active' : ''}`}
              onClick={() => setProtocol(p)}
            >
              <div className="settings-protocol-btn__radio">
                {protocol === p && <div className="settings-protocol-btn__radio-dot" />}
              </div>
              <div className="settings-protocol-btn__info">
                <span className="settings-protocol-btn__name">{p}</span>
                <span className="settings-protocol-btn__desc">{PROTOCOL_DESCS[p]}</span>
              </div>
              {p === 'WireGuard' && <span className="settings-protocol-btn__tag">Recommended</span>}
            </button>
          ))}
        </div>
      </SettingsSection>

      {/* Notifications */}
      <SettingsSection title="Notifications" icon="🔔">
        <SettingsRow label="Push Notifications" desc="Receive alerts about connection and security events">
          <Toggle checked={settings.notifications} onChange={v => updateSettings('notifications', v)} />
        </SettingsRow>
      </SettingsSection>

      {/* Language */}
      <SettingsSection title="Language & Region" icon="🌐">
        <SettingsRow label="Interface Language" desc="Choose your preferred language">
          <select
            className="settings-select"
            value={settings.language}
            onChange={e => updateSettings('language', e.target.value)}
          >
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </SettingsRow>
      </SettingsSection>

      {/* Danger zone */}
      <SettingsSection title="Account Actions" icon="⚠️">
        <SettingsRow label="Export Activity Logs" desc="Download your connection history as CSV">
          <button className="settings-action-btn">Export</button>
        </SettingsRow>
        <SettingsRow label="Delete Account" desc="Permanently delete your account and all data">
          <button className="settings-action-btn settings-action-btn--danger">Delete</button>
        </SettingsRow>
      </SettingsSection>
    </div>
  );
};

const PROTOCOL_DESCS = {
  WireGuard: 'Fastest & most modern — ideal for everyday use',
  OpenVPN:   'Most compatible — great for restrictive networks',
  IKEv2:     'Excellent for mobile — handles network switches well',
  Auto:      'LooD VPN selects the best protocol automatically',
};

const SettingsSection = ({ title, icon, children }) => (
  <div className="settings-section">
    <h2 className="settings-section__title">
      <span>{icon}</span> {title}
    </h2>
    <div className="settings-section__body">{children}</div>
  </div>
);

const SettingsRow = ({ label, desc, children }) => (
  <div className="settings-row">
    <div className="settings-row__text">
      <span className="settings-row__label">{label}</span>
      <span className="settings-row__desc">{desc}</span>
    </div>
    <div className="settings-row__control">{children}</div>
  </div>
);

export default SettingsPage;
