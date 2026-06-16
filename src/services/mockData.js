// ─── Mock Data for the entire VPN application ───

export const mockUser = {
  id: 'usr_01',
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  avatar: null,
  plan: 'Premium',
  planExpiry: '2027-06-13',
  joinedDate: '2024-01-15',
  devices: [
    { id: 'd1', name: 'MacBook Pro', type: 'laptop', lastActive: '2 min ago', os: 'macOS 14.2', trusted: true },
    { id: 'd2', name: 'iPhone 15 Pro', type: 'phone', lastActive: 'Now', os: 'iOS 17.3', trusted: true },
    { id: 'd3', name: 'Windows PC', type: 'desktop', lastActive: '1 hour ago', os: 'Windows 11', trusted: false },
    { id: 'd4', name: 'iPad Air', type: 'tablet', lastActive: '3 days ago', os: 'iPadOS 17', trusted: true },
  ],
  bandwidth: { used: 128.4, total: 500, unit: 'GB' },
};

export const mockServers = [
  { id: 's1',  country: 'United States', city: 'New York',     code: 'US', flag: '🇺🇸', ping: 12,  load: 32, featured: true,  protocol: 'WireGuard', ip: '104.21.14.89'  },
  { id: 's2',  country: 'United Kingdom', city: 'London',      code: 'GB', flag: '🇬🇧', ping: 28,  load: 45, featured: true,  protocol: 'WireGuard', ip: '185.220.101.15' },
  { id: 's3',  country: 'Germany',        city: 'Frankfurt',   code: 'DE', flag: '🇩🇪', ping: 35,  load: 28, featured: true,  protocol: 'OpenVPN',   ip: '5.45.104.82'   },
  { id: 's4',  country: 'Japan',          city: 'Tokyo',       code: 'JP', flag: '🇯🇵', ping: 88,  load: 19, featured: false, protocol: 'WireGuard', ip: '45.76.114.22'  },
  { id: 's5',  country: 'Singapore',      city: 'Singapore',   code: 'SG', flag: '🇸🇬', ping: 72,  load: 41, featured: false, protocol: 'WireGuard', ip: '139.162.23.41'  },
  { id: 's6',  country: 'Canada',         city: 'Toronto',     code: 'CA', flag: '🇨🇦', ping: 22,  load: 55, featured: false, protocol: 'IKEv2',    ip: '198.199.85.21'  },
  { id: 's7',  country: 'Australia',      city: 'Sydney',      code: 'AU', flag: '🇦🇺', ping: 142, load: 22, featured: false, protocol: 'OpenVPN',  ip: '45.32.12.112'   },
  { id: 's8',  country: 'France',         city: 'Paris',       code: 'FR', flag: '🇫🇷', ping: 38,  load: 60, featured: false, protocol: 'WireGuard', ip: '51.158.63.44'   },
  { id: 's9',  country: 'Netherlands',    city: 'Amsterdam',   code: 'NL', flag: '🇳🇱', ping: 30,  load: 37, featured: true,  protocol: 'WireGuard', ip: '95.179.180.55'  },
  { id: 's10', country: 'Switzerland',    city: 'Zurich',      code: 'CH', flag: '🇨🇭', ping: 42,  load: 18, featured: false, protocol: 'OpenVPN',  ip: '77.174.62.115'  },
  { id: 's11', country: 'Sweden',         city: 'Stockholm',   code: 'SE', flag: '🇸🇪', ping: 45,  load: 24, featured: false, protocol: 'WireGuard', ip: '194.68.30.88'   },
  { id: 's12', country: 'Brazil',         city: 'São Paulo',   code: 'BR', flag: '🇧🇷', ping: 95,  load: 31, featured: false, protocol: 'IKEv2',    ip: '45.63.26.17'    },
];

export const mockPlans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'month',
    description: 'Get started with basic protection',
    features: [
      { text: '10 GB bandwidth/month',        included: true  },
      { text: '5 server locations',           included: true  },
      { text: '1 device at a time',           included: true  },
      { text: 'Standard encryption (AES-128)',included: true  },
      { text: 'No-logs policy',               included: true  },
      { text: 'Premium servers',              included: false },
      { text: 'Unlimited bandwidth',          included: false },
      { text: 'Kill Switch',                  included: false },
      { text: 'P2P / Torrenting',             included: false },
      { text: 'Priority support',             included: false },
    ],
    color: '#8892b0',
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 9.99,
    period: 'month',
    yearlyPrice: 4.99,
    description: 'Everything you need for full privacy',
    features: [
      { text: 'Unlimited bandwidth',          included: true },
      { text: '90+ server locations',         included: true },
      { text: '6 simultaneous devices',       included: true },
      { text: 'Military-grade AES-256',       included: true },
      { text: 'No-logs policy',               included: true },
      { text: 'Kill Switch',                  included: true },
      { text: 'P2P / Torrenting',             included: true },
      { text: 'Ad & malware blocker',         included: true },
      { text: 'Priority 24/7 support',        included: true },
      { text: 'Dedicated IP (add-on)',        included: false },
    ],
    color: '#6c63ff',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 24.99,
    period: 'month',
    description: 'For teams and organizations',
    features: [
      { text: 'Unlimited bandwidth',          included: true },
      { text: '90+ server locations',         included: true },
      { text: 'Unlimited devices',            included: true },
      { text: 'Military-grade AES-256',       included: true },
      { text: 'No-logs policy',               included: true },
      { text: 'Kill Switch',                  included: true },
      { text: 'P2P / Torrenting',             included: true },
      { text: 'Dedicated IP included',        included: true },
      { text: 'Team management dashboard',    included: true },
      { text: 'Dedicated account manager',    included: true },
    ],
    color: '#00d4aa',
    popular: false,
  },
];

export const mockFAQs = [
  {
    q: 'What is a VPN and why do I need one?',
    a: 'A VPN (Virtual Private Network) encrypts your internet traffic and masks your IP address, protecting your privacy online and allowing you to access content from anywhere in the world.',
  },
  {
    q: 'Will LooD VPN slow down my internet?',
    a: 'Our WireGuard protocol ensures minimal speed reduction — typically less than 5% on nearby servers. Many users even experience improved speeds due to ISP throttling bypass.',
  },
  {
    q: 'How many devices can I connect simultaneously?',
    a: 'Free plan supports 1 device, Premium supports 6 simultaneous devices, and Enterprise offers unlimited connections.',
  },
  {
    q: 'Do you keep logs of my activity?',
    a: 'Absolutely not. LooD VPN operates a strict no-logs policy, independently audited by Cure53. We never store your browsing history, connection logs, or personal data.',
  },
  {
    q: 'Which VPN protocols do you support?',
    a: 'We support WireGuard (fastest), OpenVPN (most compatible), IKEv2/IPSec (great for mobile), and our proprietary NexusShield protocol for maximum obfuscation.',
  },
  {
    q: 'Can I get a refund if I am not satisfied?',
    a: 'Yes! We offer a 30-day money-back guarantee on all paid plans, no questions asked.',
  },
];

export const mockTestimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Software Engineer',
    text: 'LooD VPN is the fastest VPN I have ever used. WireGuard support makes streaming in 4K effortless. Switched from ExpressVPN and never looked back.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Rivera',
    role: 'Freelance Designer',
    text: 'The kill switch feature saved me multiple times while working at coffee shops. Security and ease of use perfectly balanced.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya Patel',
    role: 'Digital Nomad',
    text: '60+ countries covered means I can always find a fast server wherever I am. The mobile app is gorgeous and dead simple to use.',
    rating: 5,
  },
  {
    id: 4,
    name: 'James Wilson',
    role: 'IT Manager',
    text: 'Deployed LooD VPN across our entire team. The enterprise dashboard makes device management a breeze. Support team is outstanding.',
    rating: 4,
  },
];

export const mockNotifications = [
  { id: 'n1', type: 'security', title: 'New login detected',          message: 'A new device logged into your account from Berlin, Germany.',  time: '2 min ago',  read: false },
  { id: 'n2', type: 'info',     title: 'Server maintenance',          message: 'Tokyo servers will undergo maintenance on June 15, 2026.',      time: '1 hour ago', read: false },
  { id: 'n3', type: 'success',  title: 'Connection established',      message: 'Successfully connected to New York, US server.',               time: '3 hours ago',read: true  },
  { id: 'n4', type: 'warning',  title: 'Subscription renews soon',    message: 'Your Premium plan renews on July 13, 2026.',                   time: '1 day ago',  read: true  },
  { id: 'n5', type: 'info',     title: 'New feature: Split tunneling', message: 'Split tunneling is now available on all platforms.',           time: '2 days ago', read: true  },
];

export const mockTickets = [
  { id: 'TKT-001', subject: 'Cannot connect to US servers', status: 'resolved', date: '2026-06-10', priority: 'high' },
  { id: 'TKT-002', subject: 'Billing question about annual plan',   status: 'open',     date: '2026-06-12', priority: 'low'  },
  { id: 'TKT-003', subject: 'App crashes on Windows 11',           status: 'pending',  date: '2026-06-11', priority: 'medium' },
];

export const mockConnectionLogs = [
  { id: 1, event: 'Connected',    server: 'New York, US',    protocol: 'WireGuard', time: '10:32 AM', date: 'Today'     },
  { id: 2, event: 'Disconnected', server: 'New York, US',    protocol: 'WireGuard', time: '08:15 AM', date: 'Today'     },
  { id: 3, event: 'Connected',    server: 'London, UK',      protocol: 'OpenVPN',   time: '11:48 PM', date: 'Yesterday' },
  { id: 4, event: 'Disconnected', server: 'London, UK',      protocol: 'OpenVPN',   time: '06:20 PM', date: 'Yesterday' },
  { id: 5, event: 'Connected',    server: 'Frankfurt, DE',   protocol: 'IKEv2',     time: '02:10 PM', date: 'Jun 11'    },
];
