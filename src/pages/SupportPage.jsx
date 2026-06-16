import React, { useState } from 'react';
import { mockFAQs, mockTickets } from '../services/mockData';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import './SupportPage.css';

const TICKET_STATUS = {
  open:     { label: 'Open',     variant: 'info'    },
  pending:  { label: 'Pending',  variant: 'warning' },
  resolved: { label: 'Resolved', variant: 'success' },
};

const SupportPage = () => {
  const [activeTab, setActiveTab] = useState('faq');
  const [chatMsg, setChatMsg] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { from: 'agent', text: 'Hi! I\'m the LooD VPN support bot. How can I help you today?' },
  ]);
  const [contactForm, setContactForm] = useState({ subject: '', message: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const sendChat = () => {
    if (!chatMsg.trim()) return;
    const msg = chatMsg.trim();
    setChatHistory(h => [...h, { from: 'user', text: msg }]);
    setChatMsg('');
    setTimeout(() => {
      setChatHistory(h => [...h, {
        from: 'agent',
        text: 'Thanks for reaching out! Let me look into that for you. In the meantime, you can check our knowledge base or submit a support ticket for faster resolution.',
      }]);
    }, 1000);
  };

  const TABS = ['faq', 'contact', 'chat', 'tickets'];

  return (
    <div className="support-page">
      <div className="support-tabs">
        {TABS.map(t => (
          <button
            key={t}
            className={`support-tab ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)}
          >
            {TAB_ICONS[t]} {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* FAQ */}
      {activeTab === 'faq' && (
        <div className="support-section">
          <h2 className="support-section__title">Frequently Asked Questions</h2>
          <div className="support-faq-list">
            {mockFAQs.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)}
          </div>
        </div>
      )}

      {/* Contact Form */}
      {activeTab === 'contact' && (
        <div className="support-section">
          <h2 className="support-section__title">Submit a Support Ticket</h2>
          {submitted ? (
            <div className="support-submitted">
              <span>✅</span>
              <h3>Ticket submitted!</h3>
              <p>We'll get back to you within 24 hours.</p>
              <Button variant="secondary" onClick={() => setSubmitted(false)}>Submit Another</Button>
            </div>
          ) : (
            <form className="support-contact-form" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
              <label>
                <span>Your email</span>
                <input type="email" placeholder="your@email.com" value={contactForm.email}
                  onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))} required />
              </label>
              <label>
                <span>Subject</span>
                <input type="text" placeholder="Describe your issue briefly" value={contactForm.subject}
                  onChange={e => setContactForm(p => ({ ...p, subject: e.target.value }))} required />
              </label>
              <label>
                <span>Message</span>
                <textarea rows={5} placeholder="Describe your issue in detail…" value={contactForm.message}
                  onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))} required />
              </label>
              <Button type="submit" variant="primary">Submit Ticket</Button>
            </form>
          )}
        </div>
      )}

      {/* Live Chat */}
      {activeTab === 'chat' && (
        <div className="support-section support-chat-section">
          <div className="support-chat-header">
            <div className="support-chat-header__dot" />
            <div>
              <span className="support-chat-header__title">Live Support Chat</span>
              <span className="support-chat-header__sub">Typically replies in under 2 minutes</span>
            </div>
          </div>
          <div className="support-chat-messages">
            {chatHistory.map((msg, i) => (
              <div key={i} className={`support-chat-msg support-chat-msg--${msg.from}`}>
                {msg.from === 'agent' && <div className="support-chat-msg__avatar">N</div>}
                <div className="support-chat-msg__bubble">{msg.text}</div>
              </div>
            ))}
          </div>
          <div className="support-chat-input">
            <input
              type="text"
              placeholder="Type a message…"
              value={chatMsg}
              onChange={e => setChatMsg(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendChat()}
            />
            <Button variant="primary" size="sm" onClick={sendChat}>Send</Button>
          </div>
        </div>
      )}

      {/* Tickets */}
      {activeTab === 'tickets' && (
        <div className="support-section">
          <h2 className="support-section__title">My Tickets</h2>
          {mockTickets.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No tickets yet.</p>
          ) : (
            <div className="support-tickets">
              {mockTickets.map(t => (
                <div key={t.id} className="support-ticket">
                  <div className="support-ticket__id">{t.id}</div>
                  <div className="support-ticket__subject">{t.subject}</div>
                  <div className="support-ticket__meta">
                    <Badge variant={TICKET_STATUS[t.status].variant} dot>{TICKET_STATUS[t.status].label}</Badge>
                    <span className="support-ticket__date">{t.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const TAB_ICONS = { faq: '❓', contact: '✉️', chat: '💬', tickets: '🎫' };

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`support-faq-item ${open ? 'open' : ''}`}>
      <button className="support-faq-item__q" onClick={() => setOpen(p => !p)}>
        <span>{q}</span>
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
          style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s', flexShrink: 0 }}>
          <path d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      {open && <div className="support-faq-item__a">{a}</div>}
    </div>
  );
};

export default SupportPage;
