import React from 'react';
import { useApp } from '../context/AppContext';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import './NotificationsPage.css';

const NOTIF_TYPES = {
  security: { icon: '🛡️', variant: 'danger',  label: 'Security'    },
  info:     { icon: 'ℹ️', variant: 'info',    label: 'Info'        },
  success:  { icon: '✅', variant: 'success',  label: 'Success'     },
  warning:  { icon: '⚠️', variant: 'warning',  label: 'Warning'     },
};

const NotificationsPage = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead, unreadCount } = useApp();

  return (
    <div className="notif-page">
      <div className="notif-header">
        <div>
          <h2 className="notif-header__title">All Notifications</h2>
          {unreadCount > 0 && (
            <p className="notif-header__sub">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllNotificationsRead}>
            Mark all as read
          </Button>
        )}
      </div>

      <div className="notif-list">
        {notifications.length === 0 ? (
          <div className="notif-empty">
            <span>🔔</span>
            <p>No notifications yet</p>
          </div>
        ) : (
          notifications.map(n => {
            const meta = NOTIF_TYPES[n.type] || NOTIF_TYPES.info;
            return (
              <div
                key={n.id}
                className={`notif-item ${!n.read ? 'notif-item--unread' : ''}`}
                onClick={() => markNotificationRead(n.id)}
              >
                <div className="notif-item__icon">{meta.icon}</div>
                <div className="notif-item__content">
                  <div className="notif-item__top">
                    <span className="notif-item__title">{n.title}</span>
                    <Badge variant={meta.variant} size="sm">{meta.label}</Badge>
                  </div>
                  <p className="notif-item__message">{n.message}</p>
                  <span className="notif-item__time">{n.time}</span>
                </div>
                {!n.read && <div className="notif-item__dot" />}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
