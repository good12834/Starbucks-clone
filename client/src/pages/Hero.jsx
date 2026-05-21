import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import StarIcon from '@mui/icons-material/Star';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

/* ─── CSS ───────────────────────────────────────────────────────────────────── */
const css = `
  :root {
    --hero-green:   #1A3330;
    --hero-mid:     #243F3A;
    --hero-edge:    #152A27;
    --gold:         #C9975B;
    --gold-dim:     #A07540;
    --gold-pale:    #E8C99A;
    --cream:        #FAF6EE;
    --text-body:    rgba(255,255,255,0.62);
  }

  /* Section */
  .hero-section {
    position: relative;
    min-height: 100svh;
    display: flex;
    align-items: center;
    overflow: hidden;
    background: var(--hero-green);
    font-family: 'Jost', system-ui, sans-serif;
  }

  /* ── Layered background ── */
  .hero-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  /* Diagonal split: right panel is slightly lighter */
  .hero-bg::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      118deg,
      var(--hero-edge) 0%,
      var(--hero-green) 42%,
      var(--hero-mid) 100%
    );
  }
  /* Organic grain overlay */
  .hero-bg::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.025;
    mix-blend-mode: overlay;
  }
  /* Radial glow behind image */
  .hero-glow {
    position: absolute;
    width: 680px;
    height: 680px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,151,91,0.13) 0%, transparent 72%);
    right: -60px;
    top: 50%;
    transform: translateY(-50%);
  }
  /* Corner botanical motif — thin arcing lines */
  .hero-arc {
    position: absolute;
    bottom: -80px;
    left: -80px;
    width: 480px;
    height: 480px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.10);
    pointer-events: none;
  }
  .hero-arc::before {
    content: '';
    position: absolute;
    inset: 40px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
  }
  .hero-arc::after {
    content: '';
    position: absolute;
    inset: 90px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.05);
  }

  /* Horizontal divider line (art-deco flavour) */
  .hero-rule {
    position: absolute;
    top: 50%;
    right: 0;
    width: 52%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,151,91,0.18), transparent);
    pointer-events: none;
  }

  /* ── Layout ── */
  .hero-inner {
    position: relative;
    z-index: 2;
    max-width: 1280px;
    margin: 0 auto;
    padding: 4rem 1rem;
    width: 100%;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    align-items: center;
  }
  @media (min-width: 900px) {
    .hero-inner {
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      padding: 6rem 2.5rem;
    }
  }

  /* ── Right: image ── */
  .hero-right {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    order: -1;
  }
  @media (min-width: 900px) {
    .hero-right { order: 0; }
  }

  /* ── Left: copy ── */
  .hero-left { display: flex; flex-direction: column; }

  /* Eyebrow pill */
  .hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(201,151,91,0.10);
    border: 1px solid rgba(201,151,91,0.25);
    border-radius: 40px;
    padding: 7px 18px;
    margin-bottom: 2rem;
    align-self: flex-start;
    animation: heroFadeUp 0.7s ease both;
  }
  @media (max-width: 768px) { .hero-eyebrow { align-self: center; } }
  .hero-eyebrow-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--gold); flex-shrink: 0;
    box-shadow: 0 0 6px rgba(201,151,91,0.6);
    animation: pulse 2.4s ease infinite;
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50%       { transform: scale(1.5); opacity: 0.5; }
  }
  .hero-eyebrow span {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: var(--gold-pale);
  }

  /* Headline */
  .hero-h1 {
    font-family: 'Playfair Display', Georgia, serif;
    font-weight: 900;
    font-size: clamp(2.2rem, 5vw, 3.5rem);
    line-height: 1.1;
    color: white;
    margin: 0 0 1.5rem;
    letter-spacing: -0.5px;
    animation: heroFadeUp 0.7s 0.1s ease both;
  }
  @media (max-width: 768px) {
    .hero-h1 { font-size: clamp(2rem, 6vw, 2.8rem); }
  }
  .hero-h1 em {
    font-style: italic;
    color: var(--gold);
    display: inline-block;
    position: relative;
  }
  /* Underline flourish on the italic word */
  .hero-h1 em::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--gold), transparent);
    border-radius: 2px;
    transform-origin: left;
    animation: drawLine 0.8s 0.9s ease both;
    transform: scaleX(0);
  }
  @keyframes drawLine { to { transform: scaleX(1); } }

  /* Body text */
  .hero-body {
    font-size: 16px;
    font-weight: 300;
    line-height: 1.85;
    color: var(--text-body);
    max-width: 420px;
    margin: 0 0 2.5rem;
    animation: heroFadeUp 0.7s 0.2s ease both;
  }
  @media (max-width: 768px) {
    .hero-body { margin: 0 auto 2rem; max-width: 100%; text-align: center; }
  }

  /* CTAs */
  .hero-ctas {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 3.5rem;
    animation: heroFadeUp 0.7s 0.3s ease both;
    justify-content: center;
  }
  @media (max-width: 768px) {
    .hero-ctas { gap: 8px; }
    .btn-primary, .btn-ghost { padding: 12px 24px; font-size: 14px; }
  }

  /* Stats */
  .hero-stats {
    display: flex;
    gap: 2rem;
    animation: heroFadeUp 0.7s 0.45s ease both;
    padding-top: 0.5rem;
    border-top: 1px solid rgba(255,255,255,0.07);
    justify-content: center;
    flex-wrap: wrap;
  }
  @media (max-width: 768px) {
    .hero-stats { gap: 1.5rem; }
  }
  .stat-val {
    font-family: 'Playfair Display', serif;
    font-weight: 900;
    font-size: 1.6rem;
    color: var(--gold-pale);
    line-height: 1;
    margin-bottom: 4px;
  }
  .stat-label {
    font-size: 10.5px;
    font-weight: 400;
    color: rgba(255,255,255,0.35);
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }

  /* Buttons */
  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--gold);
    color: white;
    border: none;
    border-radius: 50px;
    padding: 15px 32px;
    font-family: 'Playfair Display', serif;
    font-weight: 700;
    font-size: 15px;
    letter-spacing: 0.2px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.34,1.4,0.64,1);
    box-shadow: 0 8px 28px rgba(201,151,91,0.35), 0 2px 8px rgba(0,0,0,0.2);
    position: relative;
    overflow: hidden;
  }
  .btn-primary::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.18), transparent);
    border-radius: inherit;
  }
  .btn-primary:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 16px 40px rgba(201,151,91,0.45), 0 4px 12px rgba(0,0,0,0.25);
  }
  .btn-primary:active { transform: translateY(0) scale(0.98); }
  .btn-arrow {
    font-size: 18px;
    transition: transform 0.2s;
  }
  .btn-primary:hover .btn-arrow { transform: translateX(4px); }

  .btn-ghost {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: transparent;
    color: rgba(255,255,255,0.8);
    border: 1.5px solid rgba(255,255,255,0.2);
    border-radius: 50px;
    padding: 15px 32px;
    font-family: 'Playfair Display', serif;
    font-weight: 700;
    font-size: 15px;
    cursor: pointer;
    transition: all 0.25s;
    backdrop-filter: blur(8px);
  }
  .btn-ghost:hover {
    background: rgba(255,255,255,0.07);
    border-color: rgba(255,255,255,0.4);
    color: white;
    transform: translateY(-2px);
  }
  .btn-ghost:active { transform: translateY(0); }

  /* ── Right: image ── */
  .hero-right {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    order: -1;
  }
  @media (min-width: 900px) {
    .hero-right { order: 0; }
  }

  .hero-img-wrap {
    position: relative;
    width: 100%;
    max-width: 320px;
    display: flex;
    justify-content: center;
    align-items: center;
    animation: heroFloat 4s ease-in-out infinite, heroFadeUp 0.9s 0.15s ease both;
  }

  /* Orbit ring — large decorative ring behind the image */
  .hero-orbit {
    position: absolute;
    width: 420px;
    height: 420px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.18);
    pointer-events: none;
    z-index: 0;
    animation: heroSpin 28s linear infinite;
  }
  .hero-orbit::before {
    content: '';
    position: absolute;
    top: -5px;
    left: 50%;
    transform: translateX(-50%);
    width: 10px; height: 10px;
    border-radius: 50%;
    background: var(--gold);
    box-shadow: 0 0 14px rgba(201,151,91,0.9), 0 0 28px rgba(201,151,91,0.3);
  }
  .hero-orbit::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 50%;
    transform: translateX(-50%);
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--gold-pale);
    box-shadow: 0 0 10px rgba(232,201,154,0.7);
  }

  /* Second orbit ring — smaller, counter-rotating */
  .hero-orbit-2 {
    position: absolute;
    width: 350px;
    height: 350px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 1px dashed rgba(201,151,91,0.12);
    pointer-events: none;
    z-index: 0;
    animation: heroSpinReverse 20s linear infinite;
  }
  .hero-orbit-2::before {
    content: '';
    position: absolute;
    top: 50%;
    right: -4px;
    transform: translateY(-50%);
    width: 7px; height: 7px;
    border-radius: 50%;
    background: rgba(201,151,91,0.6);
    box-shadow: 0 0 8px rgba(201,151,91,0.5);
  }

  @keyframes heroSpin { to { transform: translate(-50%, -50%) rotate(360deg); } }
  @keyframes heroSpinReverse { to { transform: translate(-50%, -50%) rotate(-360deg); } }

  /* Main image */
  .hero-img {
    width: 100%;
    max-width: 320px;
    height: auto;
    aspect-ratio: 3/4;
    object-fit: cover;
    border-radius: 28px 28px 80px 28px;
    box-shadow:
      0 40px 80px rgba(0,0,0,0.5),
      0 0 0 1px rgba(255,255,255,0.06);
    display: block;
    position: relative;
    z-index: 2;
  }
  @media (min-width: 900px) {
    .hero-img { max-width: 300px; }
  }

  /* Frame line accent */
  .hero-img-frame {
    position: absolute;
    inset: -10px -10px 10px 10px;
    border-radius: 34px 34px 90px 34px;
    border: 1px solid rgba(201,151,91,0.20);
    z-index: 1;
    pointer-events: none;
  }

  /* Floating product card */
  .hero-card {
    position: absolute;
    bottom: 24px;
    right: -44px;
    background: white;
    border-radius: 18px;
    padding: 14px 18px;
    box-shadow: 0 12px 40px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.04);
    z-index: 10;
    min-width: 165px;
    animation: heroFadeUp 0.7s 0.5s ease both;
  }
  .hero-card-label {
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #aaa;
    margin-bottom: 5px;
  }
  .hero-card-name {
    font-family: 'Playfair Display', serif;
    font-weight: 700;
    font-size: 13px;
    color: var(--hero-green);
    line-height: 1.3;
    margin-bottom: 6px;
  }
  .hero-card-price {
    font-weight: 700;
    font-size: 15px;
    color: var(--gold);
    font-family: 'Playfair Display', serif;
  }
  .hero-card-bar {
    height: 3px;
    background: #eee;
    border-radius: 2px;
    margin-top: 8px;
    overflow: hidden;
  }
  .hero-card-bar-fill {
    height: 100%;
    width: 73%;
    background: linear-gradient(90deg, var(--gold), var(--gold-pale));
    border-radius: 2px;
  }
  .hero-card-bar-label {
    font-size: 9px;
    color: #bbb;
    margin-top: 3px;
    display: flex;
    justify-content: space-between;
  }

  /* Rating badge */
  .hero-badge {
    position: absolute;
    top: 16px;
    left: -40px;
    background: white;
    border-radius: 14px;
    padding: 10px 14px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.2);
    z-index: 10;
    display: flex;
    align-items: center;
    gap: 8px;
    animation: heroFadeUp 0.7s 0.65s ease both;
  }
  .hero-badge-star { font-size: 16px; line-height: 1; }
  .hero-badge-num {
    font-weight: 700;
    font-size: 15px;
    color: #111;
    font-family: 'Playfair Display', serif;
    line-height: 1;
  }
  .hero-badge-sub { font-size: 10px; color: #aaa; line-height: 1; margin-top: 1px; }

  /* New badge — top right */
  .hero-new-tag {
    position: absolute;
    top: -14px;
    right: 20px;
    background: var(--gold);
    color: white;
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 5px 12px;
    border-radius: 20px;
    z-index: 10;
    box-shadow: 0 4px 14px rgba(201,151,91,0.5);
    animation: heroFadeUp 0.7s 0.8s ease both;
  }

  /* Keyframes */
  @keyframes heroFadeUp {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes heroFloat {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-14px); }
  }
`;
/* ─── Component ─────────────────────────────────────────────────────────────── */
export default function Hero() {
  const navigate = useNavigate();

  return (
    <>
      <style>{css}</style>

      <section className="hero-section" aria-label="Welcome hero">

        {/* Background layers */}
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-arc"  aria-hidden="true" />
        <div className="hero-rule" aria-hidden="true" />

        <div className="hero-inner">

          {/* ── Left: Copy ── */}
          <div className="hero-left">

            {/* Eyebrow */}
            <div className="hero-eyebrow" aria-label="Seasonal Favorites">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>Seasonal Favorites</span>
            </div>

            {/* Headline */}
            <h1 className="hero-h1">
              Crafted with<br />
              <em>Care</em> &amp;<br />
              Intention.
            </h1>

            {/* Body */}
            <p className="hero-body">
              Every sip tells a story. Explore our seasonal menu of handcrafted beverages made with the finest ingredients from around the world.
            </p>

            {/* CTAs */}
            <div className="hero-ctas">
              <button
                className="btn-primary"
                onClick={() => navigate('/menu')}
                aria-label="Order now — go to menu"
              >
                Order Now
                 <ArrowForwardIcon style={{ fontSize: 18, color: 'white' }} />
              </button>
              <button
                className="btn-ghost"
                onClick={() => navigate('/rewards')}
                aria-label="Join Starbucks Rewards"
              >
                Join Rewards
              </button>
            </div>

            {/* Stats */}
            <div className="hero-stats" role="list" aria-label="Key statistics">
              {[
                ['30M+', 'Rewards Members'],
                ['33K+', 'Locations'],
                ['100%', 'Ethically Sourced'],
              ].map(([val, label]) => (
                <div key={label} role="listitem">
                  <div className="stat-val">{val}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Image ── */}
          <div className="hero-right" aria-hidden="true">
            <div className="hero-img-wrap">

              {/* Orbit rings */}
              <div className="hero-orbit" />
              <div className="hero-orbit-2" />

              {/* Frame accent */}
              <div className="hero-img-frame" />

              {/* Main image */}
              <img
                src="https://images.unsplash.com/photo-1706061610007-380a7ab16b77?w=500&auto"
                alt="Seasonal handcrafted drink"
                className="hero-img"
              />

              {/* New tag */}
              <div className="hero-new-tag">New Season</div>

              {/* Floating product card */}
              <div className="hero-card">
                <div className="hero-card-label">Seasonal Pick</div>
                <div className="hero-card-name">Pumpkin Spice<br />Latte</div>
                <div className="hero-card-price">$6.25</div>
                <div className="hero-card-bar">
                  <div className="hero-card-bar-fill" />
                </div>
                <div className="hero-card-bar-label">
                  <span>Popularity</span>
                  <span>73%</span>
                </div>
              </div>

              {/* Rating badge */}
              <div className="hero-badge">
                 <StarIcon style={{ fontSize: 16, color: '#C9975B' }} />
                <div>
                  <div className="hero-badge-num">4.9</div>
                  <div className="hero-badge-sub">2.4k reviews</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}
