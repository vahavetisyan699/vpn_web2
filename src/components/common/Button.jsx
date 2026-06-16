import React from 'react';
import './Button.css';

const Button = ({
  children,
  variant = 'primary',   // primary | secondary | ghost | danger | success
  size = 'md',           // sm | md | lg
  loading = false,
  disabled = false,
  fullWidth = false,
  icon = null,
  iconPosition = 'left',
  onClick,
  type = 'button',
  className = '',
  ...rest
}) => {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    loading  ? 'btn--loading' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      type={type}
      {...rest}
    >
      {loading ? (
        <span className="btn__spinner" aria-hidden="true" />
      ) : (
        <>
          {icon && iconPosition === 'left'  && <span className="btn__icon btn__icon--left">{icon}</span>}
          <span className="btn__label">{children}</span>
          {icon && iconPosition === 'right' && <span className="btn__icon btn__icon--right">{icon}</span>}
        </>
      )}
    </button>
  );
};

export default Button;
