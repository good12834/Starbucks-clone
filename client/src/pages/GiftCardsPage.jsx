import { useState } from 'react';
import Icon from '../components/ui/Icon';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';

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

  .gc-page {
    min-height: 100vh;
    background: var(--cream);
    font-family: 'DM Sans', system-ui, sans-serif;
  }

  .gc-hero {
    position: relative;
    background: var(--green);
    overflow: hidden;
    padding: 5rem 2rem 4rem;
    text-align: center;
  }
  .gc-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, var(--green-edge) 0%, var(--green) 45%, var(--green-mid) 100%);
  }
  .gc-hero::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.022;
    pointer-events: none;
  }

  .gc-arc-tr {
    position: absolute;
    width: 560px; height: 560px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.10);
    top: -220px; right: -160px;
    pointer-events: none; z-index: 0;
  }
  .gc-arc-tr::before {
    content: '';
    position: absolute;
    inset: 55px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
  }
  .gc-arc-bl {
    position: absolute;
    width: 320px; height: 320px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
    bottom: -130px; left: -80px;
    pointer-events: none; z-index: 0;
  }
  .gc-glow {
    position: absolute;
    width: 500px; height: 400px;
    background: radial-gradient(ellipse, rgba(201,151,91,0.11) 0%, transparent 68%);
    top: -80px; left: 50%; transform: translateX(-50%);
    pointer-events: none; z-index: 0;
  }

  .gc-hero-inner {
    position: relative;
    z-index: 1;
    max-width: 680px;
    margin: 0 auto;
  }

  .gc-hero-icon {
    width: 68px; height: 68px;
    border-radius: 50%;
    background: rgba(201,151,91,0.18);
    border: 1px solid rgba(201,151,91,0.30);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.75rem;
    animation: gcUp 0.6s ease both;
  }

  .gc-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(201,151,91,0.12);
    border: 1px solid rgba(201,151,91,0.22);
    border-radius: 40px;
    padding: 5px 16px;
    margin-bottom: 1.25rem;
    animation: gcUp 0.6s 0.05s ease both;
  }
  .gc-eyebrow-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--gold);
    box-shadow: 0 0 6px rgba(201,151,91,0.7);
    animation: gcPulse 2.5s ease infinite;
  }
  @keyframes gcPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50%       { transform: scale(1.6); opacity: 0.4; }
  }
  .gc-eyebrow span {
    font-size: 10.5px; font-weight: 500;
    letter-spacing: 2.5px; text-transform: uppercase;
    color: var(--gold-pale);
  }

  .gc-hero-h1 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(2.6rem, 5vw, 4rem);
    color: white;
    line-height: 1.03;
    letter-spacing: -1px;
    margin: 0 0 1rem;
    animation: gcUp 0.6s 0.1s ease both;
  }
  .gc-hero-h1 em { font-style: italic; color: var(--gold); }

  .gc-hero-sub {
    font-size: 15px; font-weight: 300;
    color: var(--white-60);
    margin: 0 auto 2.5rem;
    max-width: 400px;
    line-height: 1.75;
    animation: gcUp 0.6s 0.15s ease both;
  }

  .gc-content {
    max-width: 600px;
    margin: -80px auto 4rem;
    padding: 0 2.5rem 3rem;
    position: relative;
    z-index: 2;
  }
  @media (max-width: 640px) { .gc-content { padding: 0 1.25rem; } }

  .gc-card {
    background: white;
    border-radius: 24px;
    padding: 2.5rem;
    box-shadow: 0 20px 60px rgba(0,0,0,0.12);
    border: 1px solid var(--border);
    animation: gcUp 0.6s 0.25s ease both;
  }

  .gc-section-heading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 2rem;
    text-align: center;
  }
  .gc-section-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .gc-eyebrow-line {
    width: 24px; height: 1.5px;
    background: var(--gold);
    border-radius: 2px;
  }
  .gc-section-eyebrow span {
    font-size: 10px; font-weight: 600;
    letter-spacing: 3px; text-transform: uppercase;
    color: var(--gold);
  }
  .gc-section-h2 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.9rem, 3.5vw, 2.6rem);
    color: var(--text-dark);
    line-height: 1.06;
    letter-spacing: -0.6px;
    margin: 0;
  }
  .gc-section-h2 em { font-style: italic; color: var(--green); }

  .gc-h2 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.5rem, 3vw, 2rem);
    color: var(--text-dark);
    margin: 0 0 1.5rem;
    letter-spacing: -0.5px;
  }

  .gc-amounts {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.75rem;
    margin-bottom: 1.5rem;
  }
  @media (max-width: 480px) {
    .gc-amounts { grid-template-columns: repeat(2, 1fr); gap: 0.5rem; }
  }

  .gc-amount-btn {
    padding: 1.25rem 0.5rem;
    border-radius: 1rem;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 700;
    font-size: 1.125rem;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.34,1.2,0.64,1);
    border: 2px solid;
  }
  .gc-amount-btn.selected {
    background: var(--gold);
    color: white;
    border-color: var(--gold);
    box-shadow: 0 6px 20px rgba(201,151,91,0.35);
  }
  .gc-amount-btn:not(.selected) {
    background: transparent;
    color: var(--text-mid);
    border-color: var(--border);
  }
  .gc-amount-btn:not(.selected):hover {
    border-color: var(--gold);
    color: var(--gold);
  }

  .gc-input {
    width: 100%;
    padding: 0.875rem 1rem;
    border-radius: 0.75rem;
    border: 2px solid var(--border);
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
  }
  .gc-input:focus {
    border-color: var(--gold);
  }

  .gc-textarea {
    width: 100%;
    padding: 0.875rem 1rem;
    border-radius: 0.75rem;
    border: 2px solid var(--border);
    font-size: 14px;
    resize: none;
    outline: none;
    transition: border-color 0.2s;
  }
  .gc-textarea:focus {
    border-color: var(--gold);
  }

  .gc-send-another {
    width: 100%;
    margin-top: 0.75rem;
    color: var(--gold);
    font-weight: bold;
    font-size: 14px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    text-decoration: none;
  }
  .gc-send-another:hover {
    text-decoration: underline;
  }

  @keyframes gcUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

export default function GiftCardsPage() {
  const amounts = [10, 25, 50, 100];
  const [selected, setSelected] = useState(25);
  const [sent, setSent] = useState(false);

  return (
    <>
      <style>{css}</style>

      <div className="gc-page">
        <section className="gc-hero" aria-label="Gift Cards hero">
          <div className="gc-arc-tr" aria-hidden="true" />
          <div className="gc-arc-bl" aria-hidden="true" />
          <div className="gc-glow" aria-hidden="true" />

          <div className="gc-hero-inner">
            <div className="gc-hero-icon" aria-hidden="true">
              <Icon name="gift" cls="w-8 h-8" />
            </div>

            <div className="gc-eyebrow" aria-hidden="true">
              <div className="gc-eyebrow-dot" />
              <span>Gift Cards</span>
            </div>

            <h1 className="gc-hero-h1">
              Give the <em>gift</em> of Starbucks
            </h1>
            <p className="gc-hero-sub">
              Share the joy with a Starbucks Gift Card
            </p>
          </div>
        </section>

        <div className="gc-content">
          <div className="gc-card">
            <div className="gc-section-heading">
              <div className="gc-section-eyebrow" aria-hidden="true">
                <div className="gc-eyebrow-line" />
                <span>Choose Amount</span>
                <div className="gc-eyebrow-line" />
              </div>
              <h2 className="gc-section-h2">Send a Gift Card</h2>
            </div>

            <div className="gc-amounts" role="group" aria-label="Gift card amounts">
              {amounts.map((a) => (
                <button
                  key={a}
                  onClick={() => setSelected(a)}
                  className={`gc-amount-btn ${selected === a ? 'selected' : ''}`}
                  aria-label={`$${a} gift card`}
                  aria-pressed={selected === a}
                >
                  ${a}
                </button>
              ))}
            </div>

            <Input
              placeholder="Recipient's email"
              className="gc-input mb-3"
            />

            <textarea
              placeholder="Add a personal message..."
              rows={3}
              className="gc-textarea mb-4"
            />

            <Button
              onClick={() => setSent(true)}
              fullWidth
              variant={sent ? 'secondary' : 'primary'}
            >
               {sent ? <><CheckCircleOutlinedIcon style={{ fontSize: 16, verticalAlign: 'middle', marginRight: 4 }} /> Gift Card Sent!</> : `Send $${selected} Gift Card`}
            </Button>

            {sent && (
              <button
                onClick={() => setSent(false)}
                className="gc-send-another"
              >
                Send another gift card
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}