import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import './AuthPages.css';

const RegisterPage = () => {
  const { register } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', terms: false });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())              e.name    = 'Full name is required';
    if (!form.email)                    e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password)                 e.password = 'Password is required';
    else if (form.password.length < 8)  e.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirm) e.confirm  = 'Passwords do not match';
    if (!form.terms)                    e.terms    = 'You must accept the terms';
    return e;
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    const res = await register({ name: form.name, email: form.email, password: form.password });
    setLoading(false);
    if (res.success) navigate('/dashboard');
  };

  const set = (key) => (e) => {
    setForm(p => ({ ...p, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
    if (errors[key]) setErrors(p => ({ ...p, [key]: '' }));
  };

  /* Password strength indicator */
  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['', '#ef4444', '#f59e0b', '#3b82f6', '#00d4aa'][strength];

  return (
    <div className="auth-page">
      <div className="auth-page__bg-glow" />
      <div className="auth-card">
        <Link to="/" className="auth-card__logo">
          <div className="auth-card__logo-icon">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span>LooD VPN</span>
        </Link>

        <div className="auth-card__header">
          <h1 className="auth-card__title">Create your account</h1>
          <p className="auth-card__subtitle">Start protecting your privacy in minutes</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <Input label="Full name" placeholder="Alex Morgan" value={form.name} onChange={set('name')} error={errors.name} required
            icon={<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
          />
          <Input label="Email address" type="email" placeholder="alex@example.com" value={form.email} onChange={set('email')} error={errors.email} required
            icon={<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}
          />
          <div>
            <Input label="Password" type="password" placeholder="At least 8 characters" value={form.password} onChange={set('password')} error={errors.password} required />
            {form.password && (
              <div className="auth-strength">
                <div className="auth-strength__bars">
                  {[1,2,3,4].map(i => (
                    <span key={i} className="auth-strength__bar" style={{ background: i <= strength ? strengthColor : undefined }} />
                  ))}
                </div>
                <span className="auth-strength__label" style={{ color: strengthColor }}>{strengthLabel}</span>
              </div>
            )}
          </div>
          <Input label="Confirm password" type="password" placeholder="Repeat password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} required />

          <div>
            <label className="auth-form__check">
              <input type="checkbox" checked={form.terms} onChange={set('terms')} />
              <span className="auth-form__terms">
                I agree to LooD VPN's <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
              </span>
            </label>
            {errors.terms && <p style={{ fontSize: '0.8rem', color: 'var(--color-danger)', marginTop: 4 }}>{errors.terms}</p>}
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
            Create Free Account
          </Button>
        </form>

        <p className="auth-card__switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
