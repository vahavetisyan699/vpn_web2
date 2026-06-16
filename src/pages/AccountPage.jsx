import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import './AccountPage.css';

const DEVICE_ICONS = {
  laptop:  '💻',
  phone:   '📱',
  desktop: '🖥️',
  tablet:  '📲',
};

const AccountPage = () => {
  const { user } = useApp();
  const [editModal, setEditModal] = useState(false);
  const [removeDeviceId, setRemoveDeviceId] = useState(null);

  if (!user) return null;

  const daysLeft = Math.ceil((new Date(user.planExpiry) - new Date()) / (1000 * 60 * 60 * 24));
  const bandwidthPct = Math.round((user.bandwidth.used / user.bandwidth.total) * 100);

  return (
    <div className="account-page">
      {/* Profile card */}
      <div className="account-card account-profile">
        <div className="account-profile__avatar">{user.name.charAt(0)}</div>
        <div className="account-profile__info">
          <h2 className="account-profile__name">{user.name}</h2>
          <p className="account-profile__email">{user.email}</p>
          <div className="account-profile__badges">
            <Badge variant="primary" dot>{user.plan} Plan</Badge>
            <Badge variant="success">Active</Badge>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={() => setEditModal(true)}>
          Edit Profile
        </Button>
      </div>

      <div className="account-grid">
        {/* Subscription */}
        <div className="account-card account-subscription">
          <h3 className="account-card__title">Subscription</h3>
          <div className="account-sub__plan">
            <div>
              <span className="account-sub__plan-name">{user.plan} Plan</span>
              <span className="account-sub__plan-price">$9.99 / month</span>
            </div>
            <Badge variant="success" dot>Active</Badge>
          </div>
          <div className="account-sub__detail">
            <span>Next renewal</span>
            <strong>{user.planExpiry}</strong>
          </div>
          <div className="account-sub__detail">
            <span>Days remaining</span>
            <strong style={{ color: daysLeft < 30 ? 'var(--color-warning)' : 'var(--color-success)' }}>
              {daysLeft} days
            </strong>
          </div>
          <div className="account-sub__detail">
            <span>Member since</span>
            <strong>{user.joinedDate}</strong>
          </div>
          <div className="account-sub__actions">
            <Button variant="primary" size="sm">Manage Plan</Button>
            <Button variant="ghost" size="sm">Billing History</Button>
          </div>
        </div>

        {/* Bandwidth */}
        <div className="account-card account-bandwidth">
          <h3 className="account-card__title">Bandwidth Usage</h3>
          <div className="account-bw__numbers">
            <span className="account-bw__used">{user.bandwidth.used} {user.bandwidth.unit}</span>
            <span className="account-bw__total">/ {user.bandwidth.total} {user.bandwidth.unit}</span>
          </div>
          <div className="account-bw__bar-track">
            <div
              className="account-bw__bar-fill"
              style={{
                width: `${bandwidthPct}%`,
                background: bandwidthPct > 80 ? 'var(--color-danger)' : bandwidthPct > 60 ? 'var(--color-warning)' : 'var(--gradient-primary)',
              }}
            />
          </div>
          <p className="account-bw__note">{bandwidthPct}% used · resets July 13, 2026</p>
        </div>
      </div>

      {/* Devices */}
      <div className="account-card account-devices">
        <div className="account-devices__header">
          <h3 className="account-card__title">Connected Devices</h3>
          <span className="account-devices__count">{user.devices.length} / 6 devices</span>
        </div>
        <div className="account-devices__list">
          {user.devices.map(device => (
            <div key={device.id} className="account-device">
              <span className="account-device__icon">{DEVICE_ICONS[device.type]}</span>
              <div className="account-device__info">
                <span className="account-device__name">{device.name}</span>
                <span className="account-device__os">{device.os} · Last active: {device.lastActive}</span>
              </div>
              {device.trusted
                ? <Badge variant="success" size="sm">Trusted</Badge>
                : <Badge variant="warning" size="sm">Unverified</Badge>
              }
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setRemoveDeviceId(device.id)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Edit profile modal */}
      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Profile" size="sm">
        <div className="account-modal-form">
          <label>
            <span>Full name</span>
            <input type="text" defaultValue={user.name} />
          </label>
          <label>
            <span>Email</span>
            <input type="email" defaultValue={user.email} />
          </label>
          <Button variant="primary" fullWidth onClick={() => setEditModal(false)}>Save Changes</Button>
        </div>
      </Modal>

      {/* Remove device confirmation */}
      <Modal isOpen={!!removeDeviceId} onClose={() => setRemoveDeviceId(null)} title="Remove Device" size="sm">
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xl)' }}>
          Are you sure you want to remove this device? It will need to re-authenticate to use LooD VPN.
        </p>
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
          <Button variant="danger" fullWidth onClick={() => setRemoveDeviceId(null)}>Remove Device</Button>
          <Button variant="ghost"  fullWidth onClick={() => setRemoveDeviceId(null)}>Cancel</Button>
        </div>
      </Modal>
    </div>
  );
};

export default AccountPage;
