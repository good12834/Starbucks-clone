import { useAuth } from '../hooks/useAuth';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { rewardsService } from '../services/productService';
import { REWARDS_TIERS } from '../data';
import CoffeeIcon from '@mui/icons-material/Coffee';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import BakeryDiningOutlinedIcon from '@mui/icons-material/BakeryDiningOutlined';
import LunchDiningOutlinedIcon from '@mui/icons-material/LunchDiningOutlined';
import LocalCafeOutlinedIcon from '@mui/icons-material/LocalCafeOutlined';
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';

/* ─── CSS ───────────────────────────────────────────────────────────────────── */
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

  .rp-page {
    min-height: 100vh;
    background: var(--cream);
    font-family: 'DM Sans', system-ui, sans-serif;
  }

  /* ══════════════════════════════════════
     HERO
  ══════════════════════════════════════ */
  .rp-hero {
    position: relative;
    background: var(--green);
    overflow: hidden;
    padding: 5rem 2rem 4rem;
    text-align: center;
  }
  .rp-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, var(--green-edge) 0%, var(--green) 45%, var(--green-mid) 100%);
  }
  /* Grain */
  .rp-hero::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.022;
    pointer-events: none;
  }
  /* Arc rings */
  .rp-arc-tr {
    position: absolute;
    width: 560px; height: 560px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.10);
    top: -220px; right: -160px;
    pointer-events: none; z-index: 0;
  }
  .rp-arc-tr::before {
    content: '';
    position: absolute;
    inset: 55px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
  }
  .rp-arc-bl {
    position: absolute;
    width: 320px; height: 320px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
    bottom: -130px; left: -80px;
    pointer-events: none; z-index: 0;
  }
  .rp-glow {
    position: absolute;
    width: 500px; height: 400px;
    background: radial-gradient(ellipse, rgba(201,151,91,0.11) 0%, transparent 68%);
    top: -80px; left: 50%; transform: translateX(-50%);
    pointer-events: none; z-index: 0;
  }

  .rp-hero-inner {
    position: relative;
    z-index: 1;
    max-width: 680px;
    margin: 0 auto;
  }

  /* Star icon */
  .rp-hero-icon {
    width: 68px; height: 68px;
    border-radius: 50%;
    background: rgba(201,151,91,0.18);
    border: 1px solid rgba(201,151,91,0.30);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.75rem;
    animation: rpUp 0.6s ease both;
  }
  .rp-hero-icon svg { color: var(--gold); }

  /* Eyebrow */
  .rp-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(201,151,91,0.12);
    border: 1px solid rgba(201,151,91,0.22);
    border-radius: 40px;
    padding: 5px 16px;
    margin-bottom: 1.25rem;
    animation: rpUp 0.6s 0.05s ease both;
  }
  .rp-eyebrow-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--gold);
    box-shadow: 0 0 6px rgba(201,151,91,0.7);
    animation: rpPulse 2.5s ease infinite;
  }
  @keyframes rpPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50%       { transform: scale(1.6); opacity: 0.4; }
  }
  .rp-eyebrow span {
    font-size: 10.5px; font-weight: 500;
    letter-spacing: 2.5px; text-transform: uppercase;
    color: var(--gold-pale);
  }

  .rp-hero-h1 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(2.6rem, 5vw, 4rem);
    color: white;
    line-height: 1.03;
    letter-spacing: -1px;
    margin: 0 0 1rem;
    animation: rpUp 0.6s 0.1s ease both;
  }
  .rp-hero-h1 em { font-style: italic; color: var(--gold); }

  .rp-hero-sub {
    font-size: 15px; font-weight: 300;
    color: var(--white-60);
    margin: 0 auto 2.5rem;
    max-width: 400px;
    line-height: 1.75;
    animation: rpUp 0.6s 0.15s ease both;
  }

  /* ── Stars card ── */
  .rp-stars-card {
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 24px;
    padding: 2.25rem;
    max-width: 400px;
    margin: 0 auto;
    backdrop-filter: blur(10px);
    animation: rpUp 0.6s 0.25s ease both;
  }

  .rp-stars-badge {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 0.5rem;
  }
  .rp-stars-num {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: 3.6rem;
    color: var(--gold-pale);
    line-height: 1;
    letter-spacing: -2px;
  }
  .rp-stars-label {
    font-size: 12px; font-weight: 400;
    color: var(--white-40);
    letter-spacing: 0.3px;
    margin-bottom: 1.5rem;
  }

  /* Progress track */
  .rp-progress-wrap {
    position: relative;
    margin-bottom: 0.75rem;
  }
  .rp-progress-track {
    height: 8px;
    background: rgba(255,255,255,0.14);
    border-radius: 50px;
    overflow: hidden;
  }
  .rp-progress-fill {
    height: 100%;
    border-radius: 50px;
    background: linear-gradient(90deg, var(--gold), var(--gold-pale));
    transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1);
    position: relative;
  }
  /* Glint sweep on the fill bar */
  .rp-progress-fill::after {
    content: '';
    position: absolute;
    top: 0; bottom: 0;
    right: -1px;
    width: 20px;
    background: rgba(255,255,255,0.4);
    filter: blur(4px);
    border-radius: 50px;
  }

  /* Tier tick marks */
  .rp-tick-row {
    position: relative;
    height: 14px;
    margin-top: 6px;
  }
  .rp-tick {
    position: absolute;
    transform: translateX(-50%);
    font-size: 9px;
    font-weight: 500;
    color: rgba(255,255,255,0.30);
    letter-spacing: 0.2px;
    top: 0;
    transition: color 0.4s;
  }
  .rp-tick.reached { color: var(--gold); }

  .rp-progress-labels {
    display: flex;
    justify-content: space-between;
    margin-top: 8px;
  }
  .rp-prog-lbl {
    font-size: 10.5px; font-weight: 300;
    color: var(--white-40);
  }
  .rp-prog-lbl.right { text-align: right; }

  /* Next reward chip */
  .rp-next-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--gold-dim);
    border: 1px solid rgba(201,151,91,0.25);
    border-radius: 50px;
    padding: 6px 14px;
    margin-top: 1.25rem;
    font-size: 12px; font-weight: 500;
    color: var(--gold-pale);
    letter-spacing: 0.2px;
  }
  .rp-next-dot {
    width: 4px; height: 4px;
    border-radius: 50%;
    background: var(--gold);
  }

  /* Guest CTA */
  .rp-guest-cta {
    margin-top: 2rem;
    animation: rpUp 0.6s 0.25s ease both;
  }
  .rp-guest-text {
    font-size: 14px; font-weight: 300;
    color: var(--white-40);
    margin-bottom: 1.25rem;
    line-height: 1.6;
  }
  .rp-join-btn {
    display: inline-flex;
    align-items: center;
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
  }
  .rp-join-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.18), transparent);
  }
  .rp-join-btn:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 14px 36px rgba(201,151,91,0.45);
  }
  .rp-join-btn span, .rp-join-btn svg { position: relative; z-index: 1; }

  /* ══════════════════════════════════════
     CONTENT SECTION
  ══════════════════════════════════════ */
  .rp-content {
    max-width: 1100px;
    margin: 0 auto;
    padding: 5rem 2.5rem 4rem;
  }
  @media (max-width: 640px) { .rp-content { padding: 3.5rem 1.25rem 3rem; } }

  /* Section heading */
  .rp-section-heading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 3rem;
    text-align: center;
  }
  .rp-section-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .rp-eyebrow-line {
    width: 24px; height: 1.5px;
    background: var(--gold);
    border-radius: 2px;
  }
  .rp-section-eyebrow span {
    font-size: 10px; font-weight: 600;
    letter-spacing: 3px; text-transform: uppercase;
    color: var(--gold);
  }
  .rp-section-h2 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.9rem, 3.5vw, 2.6rem);
    color: var(--text-dark);
    line-height: 1.06;
    letter-spacing: -0.6px;
    margin: 0;
  }
  .rp-section-h2 em { font-style: italic; color: var(--green); }

  /* ── Tier cards ── */
  .rp-tiers {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
    margin-bottom: 4.5rem;
  }
  @media (max-width: 860px) { .rp-tiers { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 520px) { .rp-tiers { grid-template-columns: repeat(2, 1fr); gap: 0.9rem; } }

  .rp-tier-card {
    background: white;
    border-radius: 20px;
    padding: 1.75rem 1.25rem;
    text-align: center;
    border: 1px solid var(--border);
    border-top: 3px solid var(--green);
    transition: all 0.28s cubic-bezier(0.34,1.2,0.64,1);
    position: relative;
    overflow: hidden;
    animation: rpUp 0.5s ease both;
  }
  .rp-tier-card:nth-child(1) { animation-delay: 0.06s; }
  .rp-tier-card:nth-child(2) { animation-delay: 0.12s; }
  .rp-tier-card:nth-child(3) { animation-delay: 0.18s; }
  .rp-tier-card:nth-child(4) { animation-delay: 0.24s; }

  /* Shine layer */
  .rp-tier-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(201,151,91,0.06), transparent 60%);
    opacity: 0;
    transition: opacity 0.25s;
  }
  .rp-tier-card:hover { transform: translateY(-5px); box-shadow: 0 14px 36px rgba(0,0,0,0.10); }
  .rp-tier-card:hover::before { opacity: 1; }

  .rp-tier-icon-wrap {
    width: 52px; height: 52px;
    border-radius: 50%;
    background: var(--cream-warm);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1rem;
    font-size: 22px;
    transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
  }
  .rp-tier-card:hover .rp-tier-icon-wrap { transform: scale(1.12) rotate(-6deg); }

  .rp-tier-stars {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: 1.75rem;
    color: var(--gold);
    line-height: 1;
    margin-bottom: 4px;
    letter-spacing: -0.5px;
  }
  .rp-tier-stars-unit {
    font-size: 0.9rem;
    font-weight: 400;
    color: rgba(201,151,91,0.6);
  }
  .rp-tier-reward {
    font-size: 13px; font-weight: 600;
    color: var(--green);
    line-height: 1.3;
    margin-top: 2px;
  }

  /* ── How it works panel ── */
  .rp-how {
    background: var(--green);
    border-radius: 24px;
    padding: 3.5rem 2.5rem;
    position: relative;
    overflow: hidden;
  }
  /* Dark panel grain */
  .rp-how::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.025;
    pointer-events: none;
  }
  .rp-how-arc {
    position: absolute;
    width: 400px; height: 400px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.09);
    bottom: -160px; right: -120px;
    pointer-events: none;
  }
  .rp-how-glow {
    position: absolute;
    width: 300px; height: 200px;
    background: radial-gradient(ellipse, rgba(201,151,91,0.08) 0%, transparent 70%);
    top: 0; right: 10%;
    pointer-events: none;
  }

  .rp-how-inner {
    position: relative;
    z-index: 1;
  }
  .rp-how-heading {
    text-align: center;
    margin-bottom: 3rem;
  }
  .rp-how-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 0.75rem;
  }
  .rp-how-eyebrow-line {
    width: 20px; height: 1.5px;
    background: rgba(201,151,91,0.5);
    border-radius: 2px;
  }
  .rp-how-eyebrow span {
    font-size: 10px; font-weight: 500;
    letter-spacing: 3px; text-transform: uppercase;
    color: rgba(201,151,91,0.7);
  }
  .rp-how-h3 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    color: white;
    line-height: 1.06;
    letter-spacing: -0.5px;
    margin: 0;
  }
  .rp-how-h3 em { font-style: italic; color: var(--gold); }

  .rp-how-steps {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    position: relative;
  }
  @media (max-width: 660px) {
    .rp-how-steps { grid-template-columns: 1fr; gap: 1.5rem; }
    .rp-how-connector { display: none; }
  }

  /* Connector line between steps */
  .rp-how-connector {
    position: absolute;
    top: 32px; left: calc(33.33% + 0px); right: calc(33.33% + 0px);
    height: 1px;
    background: linear-gradient(90deg, rgba(201,151,91,0.2), rgba(201,151,91,0.2));
    pointer-events: none;
  }

  .rp-how-step {
    text-align: center;
    padding: 1.5rem 1rem;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 18px;
    transition: background 0.22s;
    position: relative;
  }
  .rp-how-step:hover { background: rgba(255,255,255,0.08); }

  .rp-step-num {
    position: absolute;
    top: -10px; left: 50%; transform: translateX(-50%);
    width: 20px; height: 20px;
    border-radius: 50%;
    background: var(--gold);
    color: white;
    font-size: 10px;
    font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 0 0 3px var(--green);
  }

  .rp-step-icon {
    width: 54px; height: 54px;
    border-radius: 50%;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.10);
    display: flex; align-items: center; justify-content: center;
    margin: 0.5rem auto 1rem;
    font-size: 22px;
    transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
  }
  .rp-how-step:hover .rp-step-icon { transform: scale(1.1) rotate(-5deg); }

  .rp-step-title {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 700;
    font-size: 1.1rem;
    color: white;
    margin-bottom: 6px;
    letter-spacing: 0.1px;
  }
  .rp-step-desc {
    font-size: 13px; font-weight: 300;
    color: rgba(255,255,255,0.45);
    line-height: 1.65;
    max-width: 200px;
    margin: 0 auto;
  }

  /* ── Bottom signature ── */
  .rp-sig {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    margin-top: 4rem;
  }
  .rp-sig-line {
    flex: 1; max-width: 140px; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,151,91,0.28));
  }
  .rp-sig-line.r { background: linear-gradient(90deg, rgba(201,151,91,0.28), transparent); }
  .rp-sig-text {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-style: italic;
    font-size: 14px;
    color: var(--text-light);
    white-space: nowrap;
  }

  /* Loading skeleton */
  .rp-loading {
    min-height: 100vh;
    background: var(--cream);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 1rem;
  }
  .rp-load-icon {
    width: 64px; height: 64px;
    border-radius: 50%;
    background: var(--cream-warm);
    display: flex; align-items: center; justify-content: center;
    font-size: 26px;
    animation: rpFloat 2s ease-in-out infinite;
  }
  .rp-load-text {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 1.1rem;
    color: var(--text-light);
  }
  @keyframes rpFloat {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-8px); }
  }

  /* Animations */
  @keyframes rpUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

/* ─── Star SVG icon ──────────────────────────────────────────────────────────── */
const StarIcon = ({ size = 28 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
const ArrowIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const tierIconMap = {
  AutoAwesome: <AutoAwesomeOutlinedIcon style={{ fontSize: 24, color: '#1A3330' }} />,
  LocalCafe: <LocalCafeOutlinedIcon style={{ fontSize: 24, color: '#1A3330' }} />,
  BakeryDining: <BakeryDiningOutlinedIcon style={{ fontSize: 24, color: '#1A3330' }} />,
  LunchDining: <LunchDiningOutlinedIcon style={{ fontSize: 24, color: '#1A3330' }} />,
};

/* ─── Animated progress bar ──────────────────────────────────────────────────── */
function ProgressBar({ pct, stars, maxStars }) {
  const [width, setWidth] = useState(0);
  const tiers = [25, 100, 200, 400];

  useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 120);
    return () => clearTimeout(t);
  }, [pct]);

  return (
    <div className="rp-progress-wrap">
      <div className="rp-progress-track">
        <div className="rp-progress-fill" style={{ width: `${width}%` }} />
      </div>

      {/* Tick marks at each tier */}
      <div className="rp-tick-row">
        {tiers.map(t => (
          <span
            key={t}
            className={`rp-tick${stars >= t ? ' reached' : ''}`}
            style={{ left: `${(t / maxStars) * 100}%` }}
          >
            {t}
          </span>
        ))}
      </div>

      <div className="rp-progress-labels">
        <span className="rp-prog-lbl">0 stars</span>
        <span className="rp-prog-lbl right">{maxStars} stars</span>
      </div>
    </div>
  );
}

/* ─── Component ─────────────────────────────────────────────────────────────── */
export default function RewardsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rewards, setRewards] = useState({ stars: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const token = localStorage.getItem('token');
      if (token) {
        rewardsService.getRewards(token)
          .then(data  => { setRewards(data); setLoading(false); })
          .catch(()   => setLoading(false));
      } else {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, [user]);

  if (loading) {
    return (
      <>
        <style>{css}</style>
        <div className="rp-loading">
          <CoffeeIcon style={{ fontSize: 32, color: '#C9975B' }} />
          <p className="rp-load-text">Loading your rewards…</p>
        </div>
      </>
    );
  }

  const { stars } = rewards;
  const maxStars = 400;
  const pct = Math.min((stars / maxStars) * 100, 100);
  const nextTier = REWARDS_TIERS.find(t => t.stars > stars);

  return (
    <>
      <style>{css}</style>

      <div className="rp-page">

        {/* ════════ HERO ════════ */}
        <section className="rp-hero" aria-label="Starbucks Rewards hero">
          <div className="rp-arc-tr" aria-hidden="true" />
          <div className="rp-arc-bl" aria-hidden="true" />
          <div className="rp-glow"   aria-hidden="true" />

          <div className="rp-hero-inner">

            {/* Animated star icon */}
            <div className="rp-hero-icon" aria-hidden="true">
              <StarIcon size={30} />
            </div>

            {/* Eyebrow */}
            <div className="rp-eyebrow" aria-hidden="true">
              <div className="rp-eyebrow-dot" />
              <span>Loyalty Programme</span>
            </div>

            <h1 className="rp-hero-h1">
              Starbucks <em>Rewards</em>
            </h1>
            <p className="rp-hero-sub">
              Earn Stars with every sip. Unlock free drinks, food, and exclusive perks. It's that simple.
            </p>

            {/* ── Logged-in: stars card ── */}
            {user && (
              <div className="rp-stars-card" role="region" aria-label="Your rewards balance">
                <div className="rp-stars-badge">
                  <StarIcon size={26} />
                  <span className="rp-stars-num">{stars}</span>
                </div>
                <p className="rp-stars-label">Stars available</p>

                <ProgressBar pct={pct} stars={stars} maxStars={maxStars} />

                {nextTier && (
                  <div className="rp-next-chip" aria-label={`Next reward: ${nextTier.reward} at ${nextTier.stars} stars`}>
                    <div className="rp-next-dot" aria-hidden="true" />
                    {nextTier.stars - stars} stars until your next reward — {nextTier.reward}
                  </div>
                )}
              </div>
            )}

            {/* ── Guest: join CTA ── */}
            {!user && (
              <div className="rp-guest-cta">
                <p className="rp-guest-text">
                  Join for free and start earning 2 Stars for every $1 you spend.
                </p>
                <button
                  className="rp-join-btn"
                  onClick={() => navigate('/account')}
                  aria-label="Join Starbucks Rewards — create a free account"
                >
                  <span>Join Now — It's Free</span>
                  <ArrowIcon />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ════════ CONTENT ════════ */}
        <div className="rp-content">

          {/* ── Tier cards ── */}
          <div className="rp-section-heading">
            <div className="rp-section-eyebrow" aria-hidden="true">
              <div className="rp-eyebrow-line" />
              <span>Rewards Catalogue</span>
              <div className="rp-eyebrow-line" />
            </div>
            <h2 className="rp-section-h2">How to <em>Redeem</em></h2>
          </div>

          <div className="rp-tiers" role="list" aria-label="Reward tiers">
            {REWARDS_TIERS.map((tier) => {
              const unlocked = stars >= tier.stars;
              return (
                <div
                  key={tier.stars}
                  className="rp-tier-card"
                  role="listitem"
                  aria-label={`${tier.stars} stars — ${tier.reward}${unlocked ? ' (unlocked)' : ''}`}
                  style={unlocked ? { borderTopColor: 'var(--gold)' } : {}}
                >
                  {unlocked && (
                    <div style={{
                      position: 'absolute', top: 8, right: 10,
                      fontSize: 9, fontWeight: 700, letterSpacing: 1.5,
                      textTransform: 'uppercase', color: 'var(--gold)',
                    }}>
                      Unlocked <StarIcon style={{ fontSize: 10, color: 'var(--gold)' }} />
                    </div>
                  )}
                  <div className="rp-tier-icon-wrap" aria-hidden="true">{tierIconMap[tier.icon]}</div>
                  <div className="rp-tier-stars">
                    {tier.stars}
                    <StarBorderOutlinedIcon style={{ fontSize: 14, color: 'rgba(201,151,91,0.6)', verticalAlign: 'middle', marginLeft: 2 }} />
                  </div>
                  <div className="rp-tier-reward">{tier.reward}</div>
                </div>
              );
            })}
          </div>

          {/* ── How it works ── */}
          <div className="rp-how" role="region" aria-label="How the rewards programme works">
            <div className="rp-how-arc"  aria-hidden="true" />
            <div className="rp-how-glow" aria-hidden="true" />

            <div className="rp-how-inner">
              <div className="rp-how-heading">
                <div className="rp-how-eyebrow" aria-hidden="true">
                  <div className="rp-how-eyebrow-line" />
                  <span>Three Easy Steps</span>
                  <div className="rp-how-eyebrow-line" />
                </div>
                <h3 className="rp-how-h3">How It <em>Works</em></h3>
              </div>

              <div className="rp-how-steps">
                <div className="rp-how-connector" aria-hidden="true" />

                {[
                  ['1', <CoffeeIcon style={{ fontSize: 24, color: '#C9975B' }} />, 'Order & Pay',    'Use the app or order in-store to start earning Stars on every purchase.'],
                  ['2', <StarBorderOutlinedIcon style={{ fontSize: 24, color: '#C9975B' }} />, 'Earn Stars',     'Collect 2 Stars for every $1 you spend on eligible drinks and food.'],
                  ['3', <CardGiftcardOutlinedIcon style={{ fontSize: 24, color: '#C9975B' }} />, 'Redeem & Enjoy', 'Unlock free drinks, food, and exclusive member-only perks.'],
                ].map(([num, icon, title, desc]) => (
                  <div key={num} className="rp-how-step">
                    <div className="rp-step-num" aria-hidden="true">{num}</div>
                    <div className="rp-step-icon" aria-hidden="true">{icon}</div>
                    <h4 className="rp-step-title">{title}</h4>
                    <p className="rp-step-desc">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Signature strip */}
          <div className="rp-sig" aria-hidden="true">
            <div className="rp-sig-line" />
            <span className="rp-sig-text">Every star brings you closer</span>
            <div className="rp-sig-line r" />
          </div>

        </div>
      </div>
    </>
  );
}