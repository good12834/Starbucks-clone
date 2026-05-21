
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import CoffeeIcon from '@mui/icons-material/Coffee';
import AppleIcon from '@mui/icons-material/Apple';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import StarIcon from '@mui/icons-material/Star';

/* ─── CSS ───────────────────────────────────────────────────────────────────── */
const css = `
  :root {
    --f-deep:    #111E1C;
    --f-surface: #162220;
    --f-card:    #1C2E2B;
    --f-border:  rgba(255,255,255,0.07);
    --f-muted:   rgba(255,255,255,0.40);
    --f-body:    rgba(255,255,255,0.60);
    --gold:      #C9975B;
    --gold-pale: #E8C99A;
    --gold-dim:  rgba(201,151,91,0.18);
  }

  .footer {
    background: var(--f-deep);
    font-family: 'Jost', system-ui, sans-serif;
    position: relative;
    overflow: hidden;
  }

  /* ── Top grain + arc decorations ── */
  .footer-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }
  .footer-bg::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.022;
    mix-blend-mode: overlay;
  }
  .footer-arc {
    position: absolute;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
    bottom: -240px;
    right: -140px;
    pointer-events: none;
  }
  .footer-arc::before {
    content: '';
    position: absolute;
    inset: 50px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.05);
  }
  .footer-glow {
    position: absolute;
    width: 400px;
    height: 300px;
    background: radial-gradient(ellipse, rgba(201,151,91,0.06) 0%, transparent 70%);
    bottom: 0;
    right: 10%;
    pointer-events: none;
  }

  /* ── Top divider bar ── */
  .footer-top-rule {
    width: 100%;
    height: 1px;
    background: linear-gradient(90deg, transparent 0%, rgba(201,151,91,0.35) 30%, rgba(201,151,91,0.35) 70%, transparent 100%);
  }

  /* ── Newsletter strip ── */
  .footer-newsletter {
    background: var(--f-surface);
    border-bottom: 1px solid var(--f-border);
    padding: 2rem 0;
  }
  .footer-newsletter-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 2.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    flex-wrap: wrap;
  }
  .newsletter-copy {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .newsletter-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-weight: 700;
    font-size: 17px;
    color: white;
    letter-spacing: -0.3px;
  }
  .newsletter-sub {
    font-size: 13px;
    font-weight: 300;
    color: var(--f-body);
    letter-spacing: 0.2px;
  }
  .newsletter-form {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  .newsletter-input {
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 50px;
    padding: 10px 20px;
    color: white;
    font-family: 'Jost', system-ui, sans-serif;
    font-size: 13.5px;
    font-weight: 300;
    outline: none;
    width: 260px;
    transition: all 0.25s;
  }
  .newsletter-input::placeholder { color: rgba(255,255,255,0.3); }
  .newsletter-input:focus {
    background: rgba(255,255,255,0.09);
    border-color: rgba(201,151,91,0.5);
  }
  .newsletter-btn {
    background: var(--gold);
    color: white;
    border: none;
    border-radius: 50px;
    padding: 10px 22px;
    font-family: 'Jost', system-ui, sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: all 0.25s;
    white-space: nowrap;
    position: relative;
    overflow: hidden;
  }
  .newsletter-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
    border-radius: inherit;
  }
  .newsletter-btn:hover { background: #D9A96B; transform: translateY(-1px); }
  .newsletter-btn:active { transform: translateY(0); }

  /* ── Main footer body ── */
  .footer-body {
    max-width: 1280px;
    margin: 0 auto;
    padding: 4rem 2.5rem 3rem;
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 3.5rem;
  }
  @media (max-width: 1024px) {
    .footer-body { grid-template-columns: 1fr 1fr; gap: 2.5rem; }
  }
  @media (max-width: 768px) {
    .footer-newsletter-inner { padding: 0 1rem; }
    .footer-body { padding: 3rem 1rem 2rem; grid-template-columns: 1fr; gap: 2rem; }
    .footer-arc { width: 400px; height: 400px; bottom: -180px; right: -80px; }
    .footer-newsletter { padding: 1.5rem 0; }
  }
  @media (max-width: 480px) {
    .footer-body { padding: 2.5rem 1rem 1.5rem; }
    .footer-bottom-inner { padding: 0 1rem; flex-direction: column; gap: 1rem; }
    .footer-legal { flex-direction: column; gap: 0.5rem; }
    .footer-app-inner { padding: 0 1rem; }
  }

  /* Brand column */
  .footer-brand { display: flex; flex-direction: column; gap: 0; }
  .brand-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 1.25rem;
    cursor: pointer;
    width: fit-content;
  }
  .brand-ring {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: white;
    border: 2px solid rgba(201,151,91,0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), border-color 0.25s;
  }
  .brand-logo:hover .brand-ring {
    transform: scale(1.08) rotate(-8deg);
    border-color: rgba(201,151,91,0.6);
  }
  .brand-name {
    font-family: 'Playfair Display', Georgia, serif;
    font-weight: 900;
    font-size: 20px;
    color: white;
    letter-spacing: -0.3px;
    line-height: 1;
  }
  .brand-tagline {
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: var(--gold);
    margin-top: 2px;
  }
  .brand-desc {
    font-size: 14px;
    font-weight: 300;
    line-height: 1.8;
    color: var(--f-body);
    max-width: 320px;
    margin-bottom: 1.75rem;
  }

  /* Social icons */
  .socials {
    display: flex;
    gap: 8px;
  }
  .social-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.10);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--f-body);
    cursor: pointer;
    transition: all 0.22s;
    font-size: 15px;
    line-height: 1;
  }
  .social-btn:hover {
    background: var(--gold-dim);
    border-color: rgba(201,151,91,0.35);
    color: var(--gold-pale);
    transform: translateY(-2px);
  }

  /* Link columns */
  .footer-col {}
  .col-heading {
    font-family: 'Playfair Display', Georgia, serif;
    font-weight: 700;
    font-size: 15px;
    color: white;
    letter-spacing: 0.1px;
    margin-bottom: 1.25rem;
    position: relative;
    padding-bottom: 0.75rem;
  }
  .col-heading::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 24px;
    height: 1.5px;
    background: var(--gold);
    border-radius: 2px;
  }
  .col-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .col-link {
    background: none;
    border: none;
    color: var(--f-body);
    font-family: 'Jost', system-ui, sans-serif;
    font-size: 13.5px;
    font-weight: 300;
    cursor: pointer;
    padding: 0;
    text-align: left;
    transition: color 0.18s, transform 0.18s;
    display: flex;
    align-items: center;
    gap: 7px;
    letter-spacing: 0.2px;
    width: fit-content;
  }
  .col-link::before {
    content: '';
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--gold);
    opacity: 0;
    transition: opacity 0.18s;
    flex-shrink: 0;
  }
  .col-link:hover {
    color: var(--gold-pale);
    transform: translateX(4px);
  }
  .col-link:hover::before { opacity: 1; }

  /* ── App download strip ── */
  .footer-app {
    border-top: 1px solid var(--f-border);
    background: var(--f-surface);
    padding: 1.5rem 0;
  }
  .footer-app-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 2.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    flex-wrap: wrap;
  }
  .app-label {
    font-size: 12.5px;
    font-weight: 400;
    color: var(--f-muted);
    letter-spacing: 0.3px;
  }
  .app-buttons {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }
  .app-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 10px;
    padding: 8px 16px;
    color: white;
    cursor: pointer;
    transition: all 0.22s;
  }
  .app-btn:hover {
    background: rgba(255,255,255,0.10);
    border-color: rgba(255,255,255,0.22);
    transform: translateY(-1px);
  }
  .app-btn-icon { font-size: 18px; line-height: 1; }
  .app-btn-text { display: flex; flex-direction: column; gap: 1px; }
  .app-btn-sub { font-size: 9px; color: rgba(255,255,255,0.45); letter-spacing: 0.5px; }
  .app-btn-name { font-family: 'Jost', sans-serif; font-size: 13px; font-weight: 500; }

  /* ── Bottom bar ── */
  .footer-bottom {
    border-top: 1px solid var(--f-border);
    padding: 1.25rem 0;
  }
  .footer-bottom-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 2.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .footer-copy {
    font-size: 12px;
    font-weight: 300;
    color: var(--f-muted);
    letter-spacing: 0.2px;
  }
  .footer-copy span { color: var(--gold); }
  .footer-legal {
    display: flex;
    gap: 1.5rem;
  }
  .legal-link {
    font-size: 11.5px;
    font-weight: 300;
    color: rgba(255,255,255,0.28);
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    transition: color 0.18s;
    font-family: 'Jost', sans-serif;
    letter-spacing: 0.2px;
  }
  .legal-link:hover { color: var(--f-muted); }
`;

/* ─── Social SVG icons ───────────────────────────────────────────────────────── */
const InstagramIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const TwitterIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);
const FacebookIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const TikTokIcon = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08z"/>
  </svg>
);

/* ─── Component ─────────────────────────────────────────────────────────────── */
export default function Footer() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <style>{css}</style>

      <footer className="footer" role="contentinfo">
        <div className="footer-bg" aria-hidden="true">
          <div className="footer-arc" />
          <div className="footer-glow" />
        </div>

        {/* Top gold rule */}
        <div className="footer-top-rule" aria-hidden="true" />

        {/* Newsletter strip */}
        <div className="footer-newsletter">
          <div className="footer-newsletter-inner">
            <div className="newsletter-copy">
              <div className="newsletter-title">Stay in the loop <CoffeeIcon style={{ fontSize: 18, verticalAlign: 'middle' }} /></div>
              <div className="newsletter-sub">Seasonal drops, exclusive offers, and member-only rewards.</div>
            </div>
            {subscribed ? (
              <div style={{ color: '#C9975B', fontFamily: "'Playfair Display', serif", fontSize: 15, fontStyle: 'italic' }}>
                 You're in! Welcome to the community <StarIcon style={{ fontSize: 14, color: '#C9975B' }} />
              </div>
            ) : (
              <div className="newsletter-form">
                <input
                  className="newsletter-input"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSubscribe()}
                  aria-label="Email address for newsletter"
                />
                <button className="newsletter-btn" onClick={handleSubscribe}>
                  Subscribe
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Main body */}
        <div className="footer-body">

          {/* Brand */}
          <div className="footer-brand">
            <div className="brand-logo" onClick={() => navigate('/')} role="link" aria-label="Go to homepage">
              <CoffeeIcon style={{ fontSize: 20, color: '#1E3932' }} />
              <div>
                <div className="brand-name">Starbucks</div>
                <div className="brand-tagline">Est. 1971 · Seattle</div>
              </div>
            </div>
            <p className="brand-desc">
              Inspiring and nurturing the human spirit — one person, one cup, and one neighborhood at a time.
            </p>
            <nav className="socials" aria-label="Social media links">
              {[
                { icon: <InstagramIcon />, label: 'Instagram' },
                { icon: <TwitterIcon />,   label: 'X (Twitter)' },
                { icon: <FacebookIcon />,  label: 'Facebook'   },
                { icon: <TikTokIcon />,    label: 'TikTok'     },
              ].map(({ icon, label }) => (
                <button
                  key={label}
                  className="social-btn"
                  aria-label={label}
                  onClick={() => {}}
                >
                  {icon}
                </button>
              ))}
            </nav>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h3 className="col-heading">Explore</h3>
            <ul className="col-links" role="list">
              {[
                ['Menu',       '/menu'      ],
                ['Rewards',    '/rewards'   ],
                ['Gift Cards', '/gift-cards'],
                ['My Account', '/account'   ],
              ].map(([label, path]) => (
                <li key={label}>
                  <button className="col-link" onClick={() => navigate(path)}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h3 className="col-heading">Company</h3>
            <ul className="col-links" role="list">
              {[
                ['About Us', '/about'],
                ['Careers', ''],
                ['Investor Relations', ''],
                ['Newsroom', ''],
              ].map(([label, path]) => (
                <li key={label}>
                  <button className="col-link" onClick={() => path && navigate(path)}>{label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div className="footer-col">
            <h3 className="col-heading">Help</h3>
            <ul className="col-links" role="list">
              {['Customer Service', 'Find a Store', 'Accessibility', 'Cookie Preferences'].map(label => (
                <li key={label}>
                  <button className="col-link" onClick={() => {}}>{label}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* App download strip */}
        <div className="footer-app">
          <div className="footer-app-inner">
            <span className="app-label">Order ahead on the Starbucks app</span>
            <div className="app-buttons">
              {[
                { icon: <AppleIcon style={{ fontSize: 18 }} />, sub: 'Download on the', name: 'App Store' },
                { icon: <PlayArrowIcon style={{ fontSize: 18 }} />, sub: 'Get it on', name: 'Google Play' },
              ].map(({ icon, sub, name }) => (
                <button key={name} className="app-btn" aria-label={`${sub} ${name}`}>
                  <span className="app-btn-icon" aria-hidden="true">{icon}</span>
                  <span className="app-btn-text">
                    <span className="app-btn-sub">{sub}</span>
                    <span className="app-btn-name">{name}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <p className="footer-copy">
              © {currentYear} <span>Starbucks</span> Coffee Company. All rights reserved.
            </p>
            <nav className="footer-legal" aria-label="Legal links">
              {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map(label => (
                <button key={label} className="legal-link" onClick={() => {}}>
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>

      </footer>
    </>
  );
}