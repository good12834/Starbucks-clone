import { useState } from 'react';
import Icon from '../components/ui/Icon';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';

const css = `
  :root {
    --green:       #1A3330;
    --green-mid:   #243F3A;
    --green-edge:  #102420;
    --green-light: #2D5048;
    --gold:        #C9975B;
    --gold-pale:   #E8C99A;
    --gold-dim:    rgba(201,151,91,0.14);
    --cream:       #F5F0E6;
    --cream-warm:  #EDE8DC;
    --border:      rgba(0,0,0,0.07);
    --text-dark:   #1C1C1A;
    --text-mid:    #5A5750;
    --text-light:  #96938D;
    --white-60:    rgba(255,255,255,0.60);
    --white-40:    rgba(255,255,255,0.40);
    --white-15:    rgba(255,255,255,0.15);
    --white-08:    rgba(255,255,255,0.08);
  }

  .pap-page {
    min-height: 100vh;
    background: var(--cream);
    font-family: 'DM Sans', system-ui, sans-serif;
  }

  .pap-hero {
    position: relative;
    background: var(--green);
    overflow: hidden;
    padding: 5rem 2rem 4rem;
    text-align: center;
  }
  .pap-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, var(--green-edge) 0%, var(--green) 45%, var(--green-mid) 100%);
  }
  .pap-hero::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.022;
    pointer-events: none;
  }

  .pap-arc-tr {
    position: absolute;
    width: 560px; height: 560px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.10);
    top: -220px; right: -160px;
    pointer-events: none; z-index: 0;
  }
  .pap-arc-bl {
    position: absolute;
    width: 320px; height: 320px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
    bottom: -130px; left: -80px;
    pointer-events: none; z-index: 0;
  }
  .pap-glow {
    position: absolute;
    width: 500px; height: 400px;
    background: radial-gradient(ellipse, rgba(201,151,91,0.11) 0%, transparent 68%);
    top: -80px; left: 50%; transform: translateX(-50%);
    pointer-events: none; z-index: 0;
  }

  .pap-hero-inner {
    position: relative;
    z-index: 1;
    max-width: 680px;
    margin: 0 auto;
  }

  .pap-hero-icon {
    width: 68px; height: 68px;
    border-radius: 50%;
    background: rgba(201,151,91,0.18);
    border: 1px solid rgba(201,151,91,0.30);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.75rem;
    animation: papUp 0.6s ease both;
  }

  .pap-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(201,151,91,0.12);
    border: 1px solid rgba(201,151,91,0.22);
    border-radius: 40px;
    padding: 5px 16px;
    margin-bottom: 1.25rem;
    animation: papUp 0.6s 0.05s ease both;
  }
  .pap-eyebrow-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--gold);
    box-shadow: 0 0 6px rgba(201,151,91,0.7);
    animation: papPulse 2.5s ease infinite;
  }
  @keyframes papPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50%       { transform: scale(1.6); opacity: 0.4; }
  }
  .pap-eyebrow span {
    font-size: 10.5px; font-weight: 500;
    letter-spacing: 2.5px; text-transform: uppercase;
    color: var(--gold-pale);
  }

  .pap-hero-h1 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(2.6rem, 5vw, 4rem);
    color: white;
    line-height: 1.03;
    letter-spacing: -1px;
    margin: 0 0 1rem;
    animation: papUp 0.6s 0.1s ease both;
  }
  .pap-hero-h1 em { font-style: italic; color: var(--gold); }

  .pap-hero-sub {
    font-size: 15px; font-weight: 300;
    color: var(--white-60);
    margin: 0 auto 2.5rem;
    max-width: 400px;
    line-height: 1.75;
    animation: papUp 0.6s 0.15s ease both;
  }

  .pap-content {
    max-width: 800px;
    margin: -80px auto 4rem;
    padding: 0 2.5rem 3rem;
    position: relative;
    z-index: 2;
  }
  @media (max-width: 640px) { .pap-content { padding: 0 1.25rem; } }

  .pap-card {
    background: white;
    border-radius: 24px;
    padding: 2.5rem;
    box-shadow: 0 20px 60px rgba(0,0,0,0.12);
    border: 1px solid var(--border);
    animation: papUp 0.6s 0.25s ease both;
  }

  .pap-section-heading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 2rem;
    text-align: center;
  }
  .pap-section-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .pap-eyebrow-line {
    width: 24px; height: 1.5px;
    background: var(--gold);
    border-radius: 2px;
  }
  .pap-section-eyebrow span {
    font-size: 10px; font-weight: 600;
    letter-spacing: 3px; text-transform: uppercase;
    color: var(--gold);
  }
  .pap-section-h2 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.9rem, 3.5vw, 2.6rem);
    color: var(--text-dark);
    line-height: 1.06;
    letter-spacing: -0.6px;
    margin: 0;
  }
  .pap-section-h2 em { font-style: italic; color: var(--green); }

  .pap-h2 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.5rem, 3vw, 2rem);
    color: var(--text-dark);
    margin: 0 0 1.5rem;
    letter-spacing: -0.5px;
  }

  .pap-profile {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 1.5rem;
    background: var(--cream);
    border-radius: 16px;
    margin-bottom: 2rem;
  }
  .pap-avatar {
    width: 80px; height: 80px;
    border-radius: 50%;
    background: var(--gold);
    display: flex; align-items: center; justify-content: center;
    font-size: 32px; color: white; font-family: 'Cormorant Garamond', serif;
    font-weight: 900;
  }
  .pap-info h3 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: 1.5rem;
    color: var(--text-dark);
    margin: 0 0 0.25rem;
  }
  .pap-info p {
    color: var(--text-mid);
    font-size: 14px;
    margin: 0;
  }

  .pap-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .pap-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  @media (max-width: 480px) {
    .pap-row { grid-template-columns: 1fr; gap: 0.75rem; }
  }

  .pap-input {
    width: 100%;
    padding: 0.875rem 1rem;
    border-radius: 0.75rem;
    border: 2px solid var(--border);
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
  }
  .pap-input:focus {
    border-color: var(--gold);
  }

  .pap-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: var(--gold);
    color: white;
    border: none;
    border-radius: 50px;
    padding: 13px 30px;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 700;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.34,1.4,0.64,1);
    box-shadow: 0 8px 28px rgba(201,151,91,0.35);
    position: relative;
    overflow: hidden;
    letter-spacing: 0.2px;
    width: 100%;
    margin-top: 0.5rem;
  }
  .pap-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.18), transparent);
  }
  .pap-btn:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 14px 36px rgba(201,151,91,0.45);
  }
  .pap-btn span { position: relative; z-index: 1; }

  .pap-switch {
    text-align: center;
    margin-top: 1.5rem;
    font-size: 14px;
    color: var(--text-mid);
  }
  .pap-switch-btn {
    color: var(--gold);
    font-weight: 600;
    cursor: pointer;
    background: none;
    border: none;
    padding: 0;
    hover:underline;
  }

  @keyframes papUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

export default function ProAccountPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <>
      <style>{css}</style>

      <div className="pap-page">
        <section className="pap-hero" aria-label="Account hero">
          <div className="pap-arc-tr" aria-hidden="true" />
          <div className="pap-arc-bl" aria-hidden="true" />
          <div className="pap-glow" aria-hidden="true" />

          <div className="pap-hero-inner">
            <div className="pap-hero-icon" aria-hidden="true">
              <Icon name="user" cls="w-8 h-8" />
            </div>

            <div className="pap-eyebrow" aria-hidden="true">
              <div className="pap-eyebrow-dot" />
              <span>Starbucks Account</span>
            </div>

            <h1 className="pap-hero-h1">
              {isRegister ? 'Create Your' : 'Welcome'} <em>Account</em>
            </h1>
            <p className="pap-hero-sub">
              {isRegister ? 'Join the Starbucks community and start earning rewards' : 'Sign in to manage your account and rewards'}
            </p>
          </div>
        </section>

        <div className="pap-content">
          <div className="pap-card">
            <div className="pap-section-heading">
              <div className="pap-section-eyebrow" aria-hidden="true">
                <div className="pap-eyebrow-line" />
                <span>{isRegister ? 'Join Now' : 'Sign In'}</span>
                <div className="pap-eyebrow-line" />
              </div>
              <h2 className="pap-section-h2">
                {isRegister ? 'Create Account' : 'Welcome Back'}
              </h2>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 rounded-xl px-4 py-3 mb-5 text-sm border border-red-100">
                {error}
              </div>
            )}

            <div className="pap-profile">
              <PersonOutlineOutlinedIcon style={{ fontSize: 40, color: 'white' }} />
              <div className="pap-info">
                <h3>{isRegister ? 'New Member' : 'Returning Member'}</h3>
                <p>{isRegister ? 'Join us today for exclusive rewards' : 'Sign in to access your account'}</p>
              </div>
            </div>

            <form className="pap-form" onSubmit={(e) => { e.preventDefault(); }}>
              {isRegister && (
                <Input
                  label="Full Name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              )}

              <Input
                label="Email Address"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <Input
                label="Password"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />

              <Button
                loading={loading}
                fullWidth
              >
                {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
              </Button>
            </form>

            <p className="pap-switch">
              {isRegister ? 'Already have an account? ' : 'New to Starbucks? '}
              <button
                className="pap-switch-btn"
                onClick={() => { setIsRegister(!isRegister); setError(''); }}
              >
                {isRegister ? 'Sign In' : 'Join Now'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}