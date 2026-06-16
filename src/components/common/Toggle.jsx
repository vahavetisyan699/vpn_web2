import React from 'react';
import './Toggle.css';

const Toggle = ({ checked, onChange, label, disabled = false }) => (
  <label className={`toggle ${disabled ? 'toggle--disabled' : ''}`}>
    <span className="toggle__track">
      <input
        type="checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        disabled={disabled}
        className="toggle__input"
      />
      <span className={`toggle__thumb ${checked ? 'toggle__thumb--on' : ''}`} />
    </span>
    {label && <span className="toggle__label">{label}</span>}
  </label>
);

export default Toggle;
