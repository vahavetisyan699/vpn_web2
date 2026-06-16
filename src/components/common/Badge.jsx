import React from 'react';
import './Badge.css';

const Badge = ({ children, variant = 'default', size = 'sm', dot = false }) => (
  <span className={`badge badge--${variant} badge--${size} ${dot ? 'badge--dot' : ''}`}>
    {dot && <span className="badge__dot" />}
    {children}
  </span>
);

export default Badge;
