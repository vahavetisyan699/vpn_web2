import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockFAQs, mockTestimonials, mockPlans } from '../services/mockData';
import './LandingPage.css';

/* ─── Navbar ─── */
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="land-nav">
      <div className="land-nav__inner">
        <Link to="/" className="land-nav__logo">
          <div className="land-nav__logo-icon">
            <ShieldCheckIcon />
          </div>
          <span>LooD VPN</span>
        </Link>
        <div className={`land-nav__links ${menuOpen ? 'land-nav__links--open' : ''}`}>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <Link to="/login" className="land-nav__cta-ghost">Log In</Link>
          <Link to="/register" className="land-nav__cta">Get Started</Link>
        </div>
        <button className="land-nav__burger" onClick={() => setMenuOpen(p => !p)}>
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            {menuOpen
              ? <path d="M18 6L6 18M6 6l12 12"/>
              : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
          </svg>
        </button>
      </div>
    </nav>
  );
};

/* ─── Hero ─── */
const Hero = () => (
  <section className="land-hero">
    <div className="land-hero__bg-glow land-hero__bg-glow--1" />
    <div className="land-hero__bg-glow land-hero__bg-glow--2" />
    <div className="land-container">
      <div className="land-hero__badge">🔒 Trusted by 10 million+ users</div>
      <h1 className="land-hero__title">
        Private. Fast.<br />
        <span className="gradient-text">Unstoppable.</span>
      </h1>
      <p className="land-hero__desc">
        LooD VPN encrypts your internet connection and hides your IP address—so you can browse freely,
        stay secure on any network, and access content worldwide.
      </p>
      <div className="land-hero__ctas">
        <Link to="/register" className="land-btn land-btn--primary land-btn--lg">
          Start Free — No Credit Card
        </Link>
        <Link to="/login" className="land-btn land-btn--ghost land-btn--lg">
          Sign In
        </Link>
      </div>
      <div className="land-hero__trust">
        <span>✓ 30-day money back</span>
        <span>✓ No-logs certified</span>
        <span>✓ 90+ countries</span>
      </div>

      {/* Floating dashboard card */}
      <div className="land-hero__card animate-float">
        <div className="land-hero__card-status">
          <span className="land-hero__card-dot" />
          <span>Connected — Protected</span>
        </div>
        <div className="land-hero__card-server">
          <span>🇺🇸</span>
          <div>
            <p className="land-hero__card-loc">New York, United States</p>
            <p className="land-hero__card-proto">WireGuard • 12 ms</p>
          </div>
          <span className="land-hero__card-speed">↓ 94 Mbps</span>
        </div>
      </div>
    </div>
  </section>
);

/* ─── Stats Bar ─── */
const StatsBar = () => (
  <section className="land-stats">
    <div className="land-container land-stats__grid">
      {[
        { num: '10M+',  label: 'Active users'     },
        { num: '90+',   label: 'Countries'         },
        { num: '5000+', label: 'Servers'           },
        { num: '99.9%', label: 'Uptime SLA'        },
        { num: '0',     label: 'Logs stored'       },
      ].map(s => (
        <div className="land-stats__item" key={s.num}>
          <span className="land-stats__num gradient-text">{s.num}</span>
          <span className="land-stats__label">{s.label}</span>
        </div>
      ))}
    </div>
  </section>
);

/* ─── Features ─── */
const FEATURES = [
  { icon: '⚡', title: 'WireGuard Speed', desc: 'Our fastest protocol delivers up to 10× the performance of OpenVPN with less battery drain on mobile.' },
  { icon: '🔐', title: 'AES-256 Encryption', desc: 'Military-grade encryption ensures your data is unreadable to ISPs, hackers, and surveillance agencies.' },
  { icon: '🚫', title: 'Strict No-Logs Policy', desc: 'We never record your activity. Independently audited by Cure53 to back up our privacy claims.' },
  { icon: '🌍', title: '90+ Country Coverage', desc: 'With 5,000+ servers across 90 countries, you always have a fast, nearby server to connect to.' },
  { icon: '🛡️', title: 'Kill Switch', desc: 'If the VPN drops, your internet is instantly cut so your real IP never leaks — even for a millisecond.' },
  { icon: '📱', title: 'All Your Devices', desc: 'One Premium subscription covers 6 devices simultaneously — phones, tablets, laptops, and routers.' },
];

const Features = () => (
  <section className="land-features" id="features">
    <div className="land-container">
      <div className="land-section-header">
        <span className="land-eyebrow">Why LooD VPN</span>
        <h2 className="land-section-title">Everything you need to stay <span className="gradient-text">private online</span></h2>
        <p className="land-section-desc">Built for speed, security, and simplicity — no technical knowledge required.</p>
      </div>
      <div className="land-features__grid">
        {FEATURES.map(f => (
          <div className="land-feature-card" key={f.title}>
            <div className="land-feature-card__icon">{f.icon}</div>
            <h3 className="land-feature-card__title">{f.title}</h3>
            <p className="land-feature-card__desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Pricing ─── */
const Pricing = () => {
  const [annual, setAnnual] = useState(false);
  return (
    <section className="land-pricing" id="pricing">
      <div className="land-container">
        <div className="land-section-header">
          <span className="land-eyebrow">Transparent Pricing</span>
          <h2 className="land-section-title">Pick your <span className="gradient-text">protection level</span></h2>
        </div>

        <div className="land-pricing__toggle">
          <span className={!annual ? 'active' : ''}>Monthly</span>
          <button
            className={`land-pricing__switch ${annual ? 'land-pricing__switch--on' : ''}`}
            onClick={() => setAnnual(p => !p)}
          >
            <span className="land-pricing__switch-thumb" />
          </button>
          <span className={annual ? 'active' : ''}>Annual <em className="land-pricing__save">Save 50%</em></span>
        </div>

        <div className="land-pricing__grid">
          {mockPlans.map(plan => (
            <div
              key={plan.id}
              className={`land-price-card ${plan.popular ? 'land-price-card--popular' : ''}`}
              style={{ '--card-color': plan.color }}
            >
              {plan.popular && <div className="land-price-card__badge">Most Popular</div>}
              <div className="land-price-card__header">
                <h3 className="land-price-card__name">{plan.name}</h3>
                <div className="land-price-card__price">
                  {plan.price === 0 ? (
                    <span className="land-price-card__amount">Free</span>
                  ) : (
                    <>
                      <span className="land-price-card__currency">$</span>
                      <span className="land-price-card__amount">
                        {annual && plan.yearlyPrice ? plan.yearlyPrice : plan.price}
                      </span>
                      <span className="land-price-card__period">/ mo</span>
                    </>
                  )}
                </div>
                <p className="land-price-card__desc">{plan.description}</p>
              </div>
              <ul className="land-price-card__features">
                {plan.features.map(f => (
                  <li key={f.text} className={`land-price-card__feature ${f.included ? '' : 'land-price-card__feature--off'}`}>
                    <span className="land-price-card__check">{f.included ? '✓' : '✗'}</span>
                    {f.text}
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className={`land-btn land-price-card__cta ${plan.popular ? 'land-btn--primary' : 'land-btn--ghost'}`}
              >
                {plan.price === 0 ? 'Start Free' : 'Get Started'}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Testimonials ─── */
const Testimonials = () => (
  <section className="land-testimonials">
    <div className="land-container">
      <div className="land-section-header">
        <span className="land-eyebrow">User Reviews</span>
        <h2 className="land-section-title">Loved by <span className="gradient-text">10 million users</span></h2>
      </div>
      <div className="land-testimonials__grid">
        {mockTestimonials.map(t => (
          <div className="land-testimonial-card" key={t.id}>
            <div className="land-testimonial-card__stars">
              {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
            </div>
            <p className="land-testimonial-card__text">"{t.text}"</p>
            <div className="land-testimonial-card__author">
              <div className="land-testimonial-card__avatar">{t.name.charAt(0)}</div>
              <div>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── FAQ ─── */
const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`land-faq-item ${open ? 'land-faq-item--open' : ''}`}>
      <button className="land-faq-item__q" onClick={() => setOpen(p => !p)}>
        <span>{q}</span>
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
          style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s', flexShrink: 0 }}>
          <path d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      {open && <div className="land-faq-item__a">{a}</div>}
    </div>
  );
};

const FAQ = () => (
  <section className="land-faq" id="faq">
    <div className="land-container land-faq__inner">
      <div className="land-section-header">
        <span className="land-eyebrow">Got Questions?</span>
        <h2 className="land-section-title">Frequently asked <span className="gradient-text">questions</span></h2>
      </div>
      <div className="land-faq__list">
        {mockFAQs.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)}
      </div>
    </div>
  </section>
);

/* ─── CTA Banner ─── */
const CTABanner = () => (
  <section className="land-cta">
    <div className="land-container land-cta__inner">
      <div className="land-cta__bg-glow" />
      <h2 className="land-cta__title">Start protecting yourself today</h2>
      <p className="land-cta__desc">Join 10 million+ people using LooD VPN to stay private online.</p>
      <div className="land-cta__buttons">
        <Link to="/register" className="land-btn land-btn--primary land-btn--lg">Get LooD VPN Free</Link>
        <Link to="/plans" className="land-btn land-btn--ghost land-btn--lg">View All Plans</Link>
      </div>
    </div>
  </section>
);

/* ─── Footer ─── */
const Footer = () => (
  <footer className="land-footer">
    <div className="land-container">
      <div className="land-footer__grid">
        <div className="land-footer__brand">
          <div className="land-footer__logo">
            <ShieldCheckIcon />
            <span>LooD VPN</span>
          </div>
          <p>Keeping millions of users private and secure since 2019. Independently audited, open-source clients.</p>
        </div>
        <div className="land-footer__col">
          <h4>Product</h4>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <Link to="/plans">Plans</Link>
          <a href="#faq">FAQ</a>
        </div>
        <div className="land-footer__col">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Blog</a>
          <a href="#">Careers</a>
          <a href="#">Press Kit</a>
        </div>
        <div className="land-footer__col">
          <h4>Support</h4>
          <Link to="/support">Help Center</Link>
          <a href="#">Status</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
      <div className="land-footer__bottom">
        <p>© 2026 LooD VPN. All rights reserved.</p>
        <p>Made with ❤️ for privacy</p>
      </div>
    </div>
  </footer>
);

const ShieldCheckIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ─── Page Assembly ─── */
const LandingPage = () => (
  <div className="landing">
    <Navbar />
    <Hero />
    <StatsBar />
    <Features />
    <Pricing />
    <Testimonials />
    <FAQ />
    <CTABanner />
    <Footer />
  </div>
);

export default LandingPage;
