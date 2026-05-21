import { useState, useEffect } from 'react';
import CoffeeIcon from '@mui/icons-material/Coffee';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';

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

  .au-page {
    min-height: 100vh;
    background: var(--cream);
    font-family: 'DM Sans', system-ui, sans-serif;
  }

  /* ══════════════════════════════════════
     HERO
  ══════════════════════════════════════ */
  .au-hero {
    position: relative;
    background: var(--green);
    overflow: hidden;
    padding: 5rem 2rem 4rem;
    text-align: center;
  }
  .au-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, var(--green-edge) 0%, var(--green) 45%, var(--green-mid) 100%);
  }
  .au-hero::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.022;
    pointer-events: none;
  }

  .au-arc-tr {
    position: absolute;
    width: 560px; height: 560px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.10);
    top: -220px; right: -160px;
    pointer-events: none; z-index: 0;
  }
  .au-arc-tr::before {
    content: '';
    position: absolute;
    inset: 55px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
  }
  .au-arc-bl {
    position: absolute;
    width: 320px; height: 320px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
    bottom: -130px; left: -80px;
    pointer-events: none; z-index: 0;
  }
  .au-glow {
    position: absolute;
    width: 500px; height: 400px;
    background: radial-gradient(ellipse, rgba(201,151,91,0.11) 0%, transparent 68%);
    top: -80px; left: 50%; transform: translateX(-50%);
    pointer-events: none; z-index: 0;
  }

  .au-hero-inner {
    position: relative;
    z-index: 1;
    max-width: 680px;
    margin: 0 auto;
  }

  .au-hero-icon {
    width: 68px; height: 68px;
    border-radius: 50%;
    background: rgba(201,151,91,0.18);
    border: 1px solid rgba(201,151,91,0.30);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.75rem;
    animation: auUp 0.6s ease both;
    font-size: 28px;
  }

  .au-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(201,151,91,0.12);
    border: 1px solid rgba(201,151,91,0.22);
    border-radius: 40px;
    padding: 5px 16px;
    margin-bottom: 1.25rem;
    animation: auUp 0.6s 0.05s ease both;
  }
  .au-eyebrow-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--gold);
    box-shadow: 0 0 6px rgba(201,151,91,0.7);
    animation: auPulse 2.5s ease infinite;
  }
  @keyframes auPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50%       { transform: scale(1.6); opacity: 0.4; }
  }
  .au-eyebrow span {
    font-size: 10.5px; font-weight: 500;
    letter-spacing: 2.5px; text-transform: uppercase;
    color: var(--gold-pale);
  }

  .au-hero-h1 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(2.6rem, 5vw, 4rem);
    color: white;
    line-height: 1.03;
    letter-spacing: -1px;
    margin: 0 0 1rem;
    animation: auUp 0.6s 0.1s ease both;
  }
  .au-hero-h1 em { font-style: italic; color: var(--gold); }

  .au-hero-sub {
    font-size: 15px; font-weight: 300;
    color: var(--white-60);
    margin: 0 auto;
    max-width: 480px;
    line-height: 1.75;
    animation: auUp 0.6s 0.15s ease both;
  }

  /* ══════════════════════════════════════
     CONTENT
  ══════════════════════════════════════ */
  .au-content {
    max-width: 1100px;
    margin: 0 auto;
    padding: 5rem 2.5rem 4rem;
  }
  @media (max-width: 640px) { .au-content { padding: 3.5rem 1.25rem 3rem; } }

  .au-section-heading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 3rem;
    text-align: center;
  }
  .au-section-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .au-eyebrow-line {
    width: 24px; height: 1.5px;
    background: var(--gold);
    border-radius: 2px;
  }
  .au-section-eyebrow span {
    font-size: 10px; font-weight: 600;
    letter-spacing: 3px; text-transform: uppercase;
    color: var(--gold);
  }
  .au-section-h2 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.9rem, 3.5vw, 2.6rem);
    color: var(--text-dark);
    line-height: 1.06;
    letter-spacing: -0.6px;
    margin: 0;
  }
  .au-section-h2 em { font-style: italic; color: var(--green); }

  /* ── Our Story ── */
  .au-story {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    margin-bottom: 5rem;
  }
  @media (max-width: 768px) { .au-story { grid-template-columns: 1fr; gap: 2rem; } }

  .au-story-text h3 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.5rem, 3vw, 2.2rem);
    color: var(--text-dark);
    line-height: 1.1;
    letter-spacing: -0.5px;
    margin: 0 0 1.25rem;
  }
  .au-story-text h3 em { font-style: italic; color: var(--green); }

  .au-story-text p {
    font-size: 14.5px; font-weight: 300;
    color: var(--text-mid);
    line-height: 1.85;
    margin: 0 0 1rem;
  }

  .au-story-visual {
    position: relative;
    border-radius: 24px;
    overflow: hidden;
    background: linear-gradient(135deg, var(--green) 0%, var(--green-mid) 100%);
    min-height: 380px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .au-story-visual::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.03;
  }
  .au-story-visual-arc {
    position: absolute;
    width: 350px; height: 350px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.12);
    top: -100px; right: -100px;
  }
  .au-story-visual-inner {
    position: relative;
    z-index: 1;
    text-align: center;
    padding: 2rem;
  }
  .au-story-year {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: 5rem;
    color: var(--gold);
    line-height: 1;
    letter-spacing: -3px;
  }
  .au-story-year-label {
    font-size: 12px; font-weight: 500;
    letter-spacing: 3px; text-transform: uppercase;
    color: rgba(255,255,255,0.5);
    margin-top: 0.5rem;
  }
  .au-story-quote {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-style: italic;
    font-size: 1.1rem;
    color: rgba(255,255,255,0.6);
    margin-top: 1.5rem;
    max-width: 240px;
    line-height: 1.6;
  }

  /* ── Values ── */
  .au-values {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    margin-bottom: 5rem;
  }
  @media (max-width: 768px) { .au-values { grid-template-columns: 1fr; } }

  .au-value-card {
    background: white;
    border-radius: 20px;
    padding: 2rem 1.5rem;
    text-align: center;
    border: 1px solid var(--border);
    border-top: 3px solid var(--green);
    transition: all 0.28s cubic-bezier(0.34,1.2,0.64,1);
    position: relative;
    overflow: hidden;
  }
  .au-value-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(201,151,91,0.06), transparent 60%);
    opacity: 0;
    transition: opacity 0.25s;
  }
  .au-value-card:hover { transform: translateY(-5px); box-shadow: 0 14px 36px rgba(0,0,0,0.10); }
  .au-value-card:hover::before { opacity: 1; }

  .au-value-icon {
    width: 56px; height: 56px;
    border-radius: 50%;
    background: var(--cream-warm);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.25rem;
    font-size: 24px;
    transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
  }
  .au-value-card:hover .au-value-icon { transform: scale(1.12) rotate(-6deg); }

  .au-value-title {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 700;
    font-size: 1.2rem;
    color: var(--text-dark);
    margin-bottom: 0.5rem;
    letter-spacing: 0.1px;
  }
  .au-value-desc {
    font-size: 13.5px; font-weight: 300;
    color: var(--text-mid);
    line-height: 1.7;
  }

  /* ── Timeline ── */
  .au-timeline {
    background: var(--green);
    border-radius: 24px;
    padding: 3.5rem 2.5rem;
    position: relative;
    overflow: hidden;
    margin-bottom: 5rem;
  }
  .au-timeline::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.025;
    pointer-events: none;
  }
  .au-timeline-arc {
    position: absolute;
    width: 400px; height: 400px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.09);
    bottom: -160px; right: -120px;
    pointer-events: none;
  }
  .au-timeline-glow {
    position: absolute;
    width: 300px; height: 200px;
    background: radial-gradient(ellipse, rgba(201,151,91,0.08) 0%, transparent 70%);
    top: 0; right: 10%;
    pointer-events: none;
  }

  .au-timeline-inner { position: relative; z-index: 1; }

  .au-timeline-heading {
    text-align: center;
    margin-bottom: 3rem;
  }
  .au-timeline-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 0.75rem;
  }
  .au-timeline-eyebrow-line {
    width: 20px; height: 1.5px;
    background: rgba(201,151,91,0.5);
    border-radius: 2px;
  }
  .au-timeline-eyebrow span {
    font-size: 10px; font-weight: 500;
    letter-spacing: 3px; text-transform: uppercase;
    color: rgba(201,151,91,0.7);
  }
  .au-timeline-h3 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    color: white;
    line-height: 1.06;
    letter-spacing: -0.5px;
    margin: 0;
  }
  .au-timeline-h3 em { font-style: italic; color: var(--gold); }

  .au-timeline-items {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
    position: relative;
  }
  @media (max-width: 768px) { .au-timeline-items { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 480px) { .au-timeline-items { grid-template-columns: 1fr; } }

  .au-timeline-connector {
    position: absolute;
    top: 32px; left: 12.5%; right: 12.5%;
    height: 1px;
    background: linear-gradient(90deg, rgba(201,151,91,0.2), rgba(201,151,91,0.2));
    pointer-events: none;
  }
  @media (max-width: 480px) { .au-timeline-connector { display: none; } }

  .au-timeline-item {
    text-align: center;
    padding: 1.5rem 1rem;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 18px;
    transition: background 0.22s;
    position: relative;
  }
  .au-timeline-item:hover { background: rgba(255,255,255,0.08); }

  .au-timeline-dot {
    width: 20px; height: 20px;
    border-radius: 50%;
    background: var(--gold);
    color: white;
    font-size: 10px;
    font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1rem;
    box-shadow: 0 0 0 3px var(--green);
  }

  .au-timeline-year {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: 1.5rem;
    color: var(--gold);
    line-height: 1;
    margin-bottom: 6px;
    letter-spacing: -0.5px;
  }
  .au-timeline-event {
    font-size: 13px; font-weight: 300;
    color: rgba(255,255,255,0.5);
    line-height: 1.6;
  }

  /* ── Numbers ── */
  .au-numbers {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
    margin-bottom: 5rem;
  }
  @media (max-width: 768px) { .au-numbers { grid-template-columns: repeat(2, 1fr); } }

  .au-number-card {
    background: white;
    border-radius: 20px;
    padding: 2rem 1.5rem;
    text-align: center;
    border: 1px solid var(--border);
    transition: all 0.28s cubic-bezier(0.34,1.2,0.64,1);
  }
  .au-number-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }

  .au-number-value {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: 2.5rem;
    color: var(--green);
    line-height: 1;
    letter-spacing: -1px;
    margin-bottom: 0.5rem;
  }
  .au-number-label {
    font-size: 13px; font-weight: 400;
    color: var(--text-mid);
    letter-spacing: 0.2px;
  }

  /* ── Leadership ── */
  .au-leadership {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    margin-bottom: 4rem;
  }
  @media (max-width: 768px) { .au-leadership { grid-template-columns: 1fr; } }

  .au-leader-card {
    background: white;
    border-radius: 20px;
    padding: 2rem 1.5rem;
    text-align: center;
    border: 1px solid var(--border);
    transition: all 0.28s cubic-bezier(0.34,1.2,0.64,1);
  }
  .au-leader-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }

  .au-leader-avatar {
    width: 72px; height: 72px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--cream-warm), var(--cream));
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.25rem;
    font-size: 32px;
  }
  .au-leader-name {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 700;
    font-size: 1.15rem;
    color: var(--text-dark);
    margin-bottom: 4px;
  }
  .au-leader-role {
    font-size: 12px; font-weight: 500;
    color: var(--gold);
    letter-spacing: 0.5px;
    text-transform: uppercase;
    margin-bottom: 0.75rem;
  }
  .au-leader-bio {
    font-size: 13px; font-weight: 300;
    color: var(--text-mid);
    line-height: 1.65;
  }

  /* ── CTA ── */
  .au-cta {
    background: linear-gradient(135deg, var(--green) 0%, var(--green-mid) 100%);
    border-radius: 24px;
    padding: 3.5rem 2.5rem;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .au-cta::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.025;
  }
  .au-cta-arc {
    position: absolute;
    width: 300px; height: 300px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.1);
    top: -120px; left: -80px;
  }
  .au-cta-inner { position: relative; z-index: 1; }

  .au-cta-h3 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(1.5rem, 3vw, 2rem);
    color: white;
    margin: 0 0 1rem;
    letter-spacing: -0.5px;
  }
  .au-cta-h3 em { font-style: italic; color: var(--gold); }
  .au-cta-text {
    font-size: 14px; font-weight: 300;
    color: rgba(255,255,255,0.55);
    margin: 0 auto 2rem;
    max-width: 420px;
    line-height: 1.7;
  }
  .au-cta-btn {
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
  }
  .au-cta-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.18), transparent);
  }
  .au-cta-btn:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 14px 36px rgba(201,151,91,0.45);
  }

  /* ── Signature ── */
  .au-sig {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    margin-top: 4rem;
  }
  .au-sig-line {
    flex: 1; max-width: 140px; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,151,91,0.28));
  }
  .au-sig-line.r { background: linear-gradient(90deg, rgba(201,151,91,0.28), transparent); }
  .au-sig-text {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-style: italic;
    font-size: 14px;
    color: var(--text-light);
    white-space: nowrap;
  }

  @keyframes auUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

export default function AboutUsPage() {
  const [counters, setCounters] = useState([0, 0, 0, 0]);
  const targets = [90, 35000, 80, 4];
  const labels = ['+ Countries', 'Stores Worldwide', 'Years of Craft', 'Million Customers'];

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounters(targets.map(t => Math.round(t * progress)));
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <style>{css}</style>

      <div className="au-page">

        {/* ════════ HERO ════════ */}
        <section className="au-hero" aria-label="About Us hero">
          <div className="au-arc-tr" aria-hidden="true" />
          <div className="au-arc-bl" aria-hidden="true" />
          <div className="au-glow" aria-hidden="true" />

          <div className="au-hero-inner">
             <div className="au-hero-icon" aria-hidden="true"><CoffeeIcon style={{ fontSize: 32, color: '#C9975B' }} /></div>

            <div className="au-eyebrow" aria-hidden="true">
              <div className="au-eyebrow-dot" />
              <span>Our Story</span>
            </div>

            <h1 className="au-hero-h1">
              About <em>Starbucks</em>
            </h1>
            <p className="au-hero-sub">
              From a single store in Seattle to the world's largest coffeehouse — our journey has always been about more than coffee. It's about connection, community, and craft.
            </p>
          </div>
        </section>

        {/* ════════ CONTENT ════════ */}
        <div className="au-content">

          {/* ── Our Story ── */}
          <div className="au-story">
            <div className="au-story-text">
              <h3>Our <em>Beginning</em></h3>
              <p>
                Starbucks was founded in 1971 by three partners — Jerry Baldwin, Zev Siegl, and Gordon Bowker — at Pike Place Market in Seattle, Washington. They shared a passion for fresh, high-quality coffee beans and wanted to bring that experience to their community.
              </p>
              <p>
                In 1982, Howard Schultz joined the company and, after a trip to Milan, envisioned a new kind of coffeehouse — a "third place" between work and home where people could gather, connect, and enjoy expertly crafted beverages. That vision became the Starbucks we know today.
              </p>
              <p>
                Today, Starbucks operates over 35,000 stores in 80+ countries, serving millions of customers every day. But our mission remains the same: to inspire and nurture the human spirit — one person, one cup, one neighborhood at a time.
              </p>
            </div>
            <div className="au-story-visual">
              <div className="au-story-visual-arc" aria-hidden="true" />
              <div className="au-story-visual-inner">
                <div className="au-story-year">1971</div>
                <div className="au-story-year-label">Founded in Seattle</div>
                <div className="au-story-quote">
                  "We're not in the coffee business serving people. We're in the people business serving coffee."
                </div>
              </div>
            </div>
          </div>

          {/* ── Our Values ── */}
          <div className="au-section-heading">
            <div className="au-section-eyebrow" aria-hidden="true">
              <div className="au-eyebrow-line" />
              <span>What We Stand For</span>
              <div className="au-eyebrow-line" />
            </div>
            <h2 className="au-section-h2">Our <em>Values</em></h2>
          </div>

          <div className="au-values">
            {[
              { icon: <SpaOutlinedIcon style={{ fontSize: 28, color: '#1A3330' }} />, title: 'Sourcing with Care', desc: 'We are committed to ethically sourcing the finest coffee beans, improving farmers\' livelihoods, and protecting the planet for future generations.' },
              { icon: <PeopleOutlineOutlinedIcon style={{ fontSize: 28, color: '#1A3330' }} />, title: 'Creating Connection', desc: 'Every Starbucks store is a gathering place — a warm, welcoming environment where communities come together and meaningful relationships are built.' },
              { icon: <AutoAwesomeOutlinedIcon style={{ fontSize: 28, color: '#1A3330' }} />, title: 'Craft & Quality', desc: 'From bean to cup, we pursue excellence at every step. Our baristas are passionate artisans dedicated to delivering an exceptional experience.' },
            ].map((v) => (
              <div key={v.title} className="au-value-card">
                <div className="au-value-icon" aria-hidden="true">{v.icon}</div>
                <h4 className="au-value-title">{v.title}</h4>
                <p className="au-value-desc">{v.desc}</p>
              </div>
            ))}
          </div>

          {/* ── Timeline ── */}
          <div className="au-timeline" role="region" aria-label="Company timeline">
            <div className="au-timeline-arc" aria-hidden="true" />
            <div className="au-timeline-glow" aria-hidden="true" />

            <div className="au-timeline-inner">
              <div className="au-timeline-heading">
                <div className="au-timeline-eyebrow" aria-hidden="true">
                  <div className="au-timeline-eyebrow-line" />
                  <span>Milestones</span>
                  <div className="au-timeline-eyebrow-line" />
                </div>
                <h3 className="au-timeline-h3">Our <em>Journey</em></h3>
              </div>

              <div className="au-timeline-items">
                <div className="au-timeline-connector" aria-hidden="true" />
                {[
                  ['1', '1971', 'Founded in Seattle', 'Three partners open the first Starbucks at Pike Place Market.'],
                  ['2', '1987', 'Howard Takes Over', 'Howard Schultz acquires Starbucks and begins rapid expansion.'],
                  ['3', '1996', 'Global Expansion', 'First store outside North America opens in Tokyo, Japan.'],
                  ['4', '2020', 'Digital Innovation', 'Starbucks Rewards reaches 23M+ active members worldwide.'],
                ].map(([num, year, title, desc]) => (
                  <div key={year} className="au-timeline-item">
                    <div className="au-timeline-dot" aria-hidden="true">{num}</div>
                    <div className="au-timeline-year">{year}</div>
                    <div className="au-timeline-event"><strong style={{ color: 'white', fontWeight: 600 }}>{title}</strong><br />{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── By the Numbers ── */}
          <div className="au-section-heading">
            <div className="au-section-eyebrow" aria-hidden="true">
              <div className="au-eyebrow-line" />
              <span>Impact</span>
              <div className="au-eyebrow-line" />
            </div>
            <h2 className="au-section-h2">By the <em>Numbers</em></h2>
          </div>

          <div className="au-numbers">
            {counters.map((val, i) => (
              <div key={i} className="au-number-card">
                <div className="au-number-value">{val.toLocaleString()}{i === 3 ? 'M' : i === 0 ? '+' : '+'}</div>
                <div className="au-number-label">{labels[i]}</div>
              </div>
            ))}
          </div>

          {/* ── Leadership ── */}
          <div className="au-section-heading">
            <div className="au-section-eyebrow" aria-hidden="true">
              <div className="au-eyebrow-line" />
              <span>Leadership</span>
              <div className="au-eyebrow-line" />
            </div>
            <h2 className="au-section-h2">Our <em>Leaders</em></h2>
          </div>

          <div className="au-leadership">
            {[
              { icon: <PersonOutlineOutlinedIcon style={{ fontSize: 36, color: '#C9975B' }} />, name: 'Laxman Narasimhan', role: 'Chief Executive Officer', bio: 'Leading Starbucks into its next chapter with a focus on innovation, partner experience, and sustainable growth.' },
              { icon: <BusinessCenterOutlinedIcon style={{ fontSize: 36, color: '#C9975B' }} />, name: 'Rachel Ruggeri', role: 'Executive Vice President', bio: 'Driving global brand strategy and ensuring every customer experience reflects our mission and values.' },
              { icon: <ScienceOutlinedIcon style={{ fontSize: 36, color: '#C9975B' }} />, name: 'Sara Kelly', role: 'Chief Sustainability Officer', bio: 'Championing our commitment to becoming a resource-positive company and reducing our environmental footprint.' },
            ].map((l) => (
              <div key={l.name} className="au-leader-card">
                <div className="au-leader-avatar" aria-hidden="true">{l.icon}</div>
                <h4 className="au-leader-name">{l.name}</h4>
                <div className="au-leader-role">{l.role}</div>
                <p className="au-leader-bio">{l.bio}</p>
              </div>
            ))}
          </div>

          {/* ── CTA ── */}
          <div className="au-cta">
            <div className="au-cta-arc" aria-hidden="true" />
            <div className="au-cta-inner">
              <h3 className="au-cta-h3">Come <em>be part</em> of our story</h3>
              <p className="au-cta-text">
                Whether you're joining us for your first cup or your thousandth, we're glad you're here. Visit a store near you and experience the Starbucks difference.
              </p>
              <button className="au-cta-btn">
                Find a Store
              </button>
            </div>
          </div>

          {/* Signature */}
          <div className="au-sig" aria-hidden="true">
            <div className="au-sig-line" />
            <span className="au-sig-text">Inspiring since 1971</span>
            <div className="au-sig-line r" />
          </div>

        </div>
      </div>
    </>
  );
}
