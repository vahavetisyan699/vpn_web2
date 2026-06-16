import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mockPlans } from '../services/mockData';
import './PlansPage.css';

const COMPARISON = [
  { feature: 'Bandwidth',           free: '10 GB/mo',  premium: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Server locations',    free: '5',         premium: '90+',       enterprise: '90+' },
  { feature: 'Simultaneous devices',free: '1',         premium: '6',         enterprise: 'Unlimited' },
  { feature: 'Encryption',          free: 'AES-128',   premium: 'AES-256',   enterprise: 'AES-256' },
  { feature: 'No-logs policy',      free: true,        premium: true,        enterprise: true },
  { feature: 'Kill Switch',         free: false,       premium: true,        enterprise: true },
  { feature: 'P2P Torrenting',      free: false,       premium: true,        enterprise: true },
  { feature: 'Ad & malware blocker',free: false,       premium: true,        enterprise: true },
  { feature: 'Dedicated IP',        free: false,       premium: false,       enterprise: true },
  { feature: 'Team management',     free: false,       premium: false,       enterprise: true },
  { feature: 'Priority support',    free: false,       premium: true,        enterprise: true },
  { feature: 'Account manager',     free: false,       premium: false,       enterprise: true },
];

const PlansPage = () => {
  const { user } = useApp();
  const [annual, setAnnual] = useState(false);

  return (
    <div className="plans-page">
      {/* Toggle */}
      <div className="plans-page__toggle-row">
        <div className="plans-page__toggle">
          <span className={!annual ? 'active' : ''}>Monthly</span>
          <button
            className={`plans-switch ${annual ? 'plans-switch--on' : ''}`}
            onClick={() => setAnnual(p => !p)}
          >
            <span className="plans-switch__thumb" />
          </button>
          <span className={annual ? 'active' : ''}>Annual <em className="plans-save">Save 50%</em></span>
        </div>
      </div>

      {/* Plan cards */}
      <div className="plans-grid">
        {mockPlans.map(plan => {
          const isCurrent = user?.plan?.toLowerCase() === plan.id;
          const price = annual && plan.yearlyPrice ? plan.yearlyPrice : plan.price;
          return (
            <div
              key={plan.id}
              className={`plan-card ${plan.popular ? 'plan-card--popular' : ''}`}
              style={{ '--plan-color': plan.color }}
            >
              {plan.popular && <div className="plan-card__badge">Most Popular</div>}
              {isCurrent   && <div className="plan-card__current">Current Plan</div>}

              <div className="plan-card__name" style={{ color: plan.color }}>{plan.name}</div>
              <div className="plan-card__price">
                {price === 0
                  ? <span className="plan-card__amount">Free</span>
                  : <>
                      <span className="plan-card__currency">$</span>
                      <span className="plan-card__amount">{price}</span>
                      <span className="plan-card__period">/ mo</span>
                    </>
                }
              </div>
              {annual && plan.yearlyPrice && (
                <p className="plan-card__yearly">Billed ${(plan.yearlyPrice * 12).toFixed(2)} / year</p>
              )}
              <p className="plan-card__desc">{plan.description}</p>

              <ul className="plan-card__features">
                {plan.features.map(f => (
                  <li key={f.text} className={`plan-card__feature ${!f.included ? 'plan-card__feature--off' : ''}`}>
                    <span className={`plan-card__check ${f.included ? 'on' : 'off'}`}>
                      {f.included ? '✓' : '✗'}
                    </span>
                    {f.text}
                  </li>
                ))}
              </ul>

              <button
                className={`plan-card__cta ${plan.popular ? 'plan-card__cta--primary' : 'plan-card__cta--secondary'} ${isCurrent ? 'plan-card__cta--current' : ''}`}
                disabled={isCurrent}
              >
                {isCurrent ? 'Current Plan' : plan.price === 0 ? 'Get Started Free' : `Get ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Comparison table */}
      <div className="plans-compare">
        <h2 className="plans-compare__title">Full Feature Comparison</h2>
        <div className="plans-compare__table">
          <div className="plans-compare__head">
            <div className="plans-compare__cell plans-compare__feature-col">Feature</div>
            {mockPlans.map(p => (
              <div key={p.id} className="plans-compare__cell plans-compare__plan-col" style={{ color: p.color }}>
                {p.name}
              </div>
            ))}
          </div>
          {COMPARISON.map(row => (
            <div className="plans-compare__row" key={row.feature}>
              <div className="plans-compare__cell plans-compare__feature-col">{row.feature}</div>
              {['free', 'premium', 'enterprise'].map(key => (
                <div key={key} className="plans-compare__cell plans-compare__plan-col">
                  {typeof row[key] === 'boolean'
                    ? <span className={`plans-compare__bool ${row[key] ? 'on' : 'off'}`}>{row[key] ? '✓' : '✗'}</span>
                    : <span className="plans-compare__text">{row[key]}</span>
                  }
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlansPage;
