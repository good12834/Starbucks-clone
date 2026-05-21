import { useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/features/ProductCard';
import CoffeeIcon from '@mui/icons-material/Coffee';

/* ─── CSS ───────────────────────────────────────────────────────────────────── */
const css = `
  :root {
    --green:      #1A3330;
    --green-mid:  #243F3A;
    --gold:       #C9975B;
    --gold-pale:  #E8C99A;
    --gold-dim:   rgba(201,151,91,0.12);
    --cream:      #F5F0E6;
    --cream-warm: #EDE8DC;
    --border:     rgba(0,0,0,0.07);
    --text-dark:  #1C1C1A;
    --text-mid:   #5A5750;
    --text-light: #96938D;
  }

  /* ── Section wrapper ── */
  .featured-section {
    position: relative;
    background: var(--cream);
    padding: 6rem 2.5rem;
    overflow: hidden;
    font-family: 'DM Sans', system-ui, sans-serif;
  }

  /* Decorative background elements */
  .fs-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }
  /* Faint grain */
  .fs-bg::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0.018;
    mix-blend-mode: multiply;
  }
  /* Large arc — bottom right */
  .fs-arc-br {
    position: absolute;
    width: 700px;
    height: 700px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.09);
    bottom: -300px;
    right: -200px;
  }
  .fs-arc-br::before {
    content: '';
    position: absolute;
    inset: 60px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.06);
  }
  /* Small arc — top left */
  .fs-arc-tl {
    position: absolute;
    width: 280px;
    height: 280px;
    border-radius: 50%;
    border: 1px solid rgba(201,151,91,0.07);
    top: -100px;
    left: -80px;
  }
  /* Gold glow blob */
  .fs-glow {
    position: absolute;
    width: 500px;
    height: 300px;
    background: radial-gradient(ellipse, rgba(201,151,91,0.07) 0%, transparent 70%);
    bottom: -60px;
    right: 5%;
  }

  /* ── Inner ── */
  .fs-inner {
    position: relative;
    z-index: 1;
    max-width: 1280px;
    margin: 0 auto;
  }

  /* ── Section header ── */
  .fs-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
    margin-bottom: 3.5rem;
    flex-wrap: wrap;
    animation: fsUp 0.6s ease both;
  }
  .fs-header-left { display: flex; flex-direction: column; gap: 0; }

  /* Eyebrow */
  .fs-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 0.85rem;
    width: fit-content;
  }
  .fs-eyebrow-line {
    width: 28px;
    height: 1.5px;
    background: var(--gold);
    border-radius: 2px;
  }
  .fs-eyebrow span {
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--gold);
  }

  /* Heading */
  .fs-h2 {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 900;
    font-size: clamp(2.2rem, 4vw, 3.2rem);
    color: var(--text-dark);
    line-height: 1.04;
    letter-spacing: -0.8px;
    margin: 0;
  }
  .fs-h2 em {
    font-style: italic;
    color: var(--green);
  }

  /* "See All" button */
  .fs-see-all {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border: 1.5px solid rgba(26,51,48,0.35);
    color: var(--green);
    background: transparent;
    border-radius: 50px;
    padding: 11px 26px;
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 700;
    font-size: 15px;
    letter-spacing: 0.2px;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.34,1.4,0.64,1);
    position: relative;
    overflow: hidden;
    white-space: nowrap;
  }
  .fs-see-all::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--green);
    border-radius: inherit;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.3s cubic-bezier(0.34,1.2,0.64,1);
  }
  .fs-see-all:hover::before { transform: scaleX(1); transform-origin: left; }
  .fs-see-all:hover { color: white; border-color: var(--green); }
  .fs-see-all span, .fs-see-all svg { position: relative; z-index: 1; }
  .fs-arrow {
    transition: transform 0.22s;
    display: flex;
  }
  .fs-see-all:hover .fs-arrow { transform: translateX(4px); }

  /* ── Grid ── */
  .fs-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.75rem;
  }
  @media (max-width: 900px)  { .fs-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 580px)  {
    .fs-grid { grid-template-columns: 1fr; }
    .featured-section { padding: 4rem 1.25rem; }
    .fs-header { margin-bottom: 2.5rem; }
  }

  /* Staggered entrance for each card */
  .fs-card-wrap {
    animation: fsUp 0.5s ease both;
  }
  .fs-card-wrap:nth-child(1) { animation-delay: 0.08s; }
  .fs-card-wrap:nth-child(2) { animation-delay: 0.16s; }
  .fs-card-wrap:nth-child(3) { animation-delay: 0.24s; }

  @keyframes fsUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Skeleton ── */
  .fs-skel {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    border: 1px solid var(--border);
  }
  .fs-skel-img {
    height: 200px;
    background: linear-gradient(90deg, var(--cream-warm) 0%, #E4DDD0 50%, var(--cream-warm) 100%);
    background-size: 200% 100%;
    animation: fsShimmer 1.5s linear infinite;
  }
  .fs-skel-body { padding: 1.25rem; display: flex; flex-direction: column; gap: 10px; }
  .fs-skel-line {
    height: 11px;
    border-radius: 6px;
    background: linear-gradient(90deg, var(--cream-warm) 0%, #E4DDD0 50%, var(--cream-warm) 100%);
    background-size: 200% 100%;
    animation: fsShimmer 1.5s linear infinite;
  }
  @keyframes fsShimmer {
    from { background-position: 200% 0; }
    to   { background-position: -200% 0; }
  }

  /* ── Divider rule below ── */
  .fs-bottom-rule {
    margin-top: 4rem;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,151,91,0.25), transparent);
  }

  /* ── Signature strip under cards ── */
  .fs-signature {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    margin-top: 3.5rem;
  }
  .fs-sig-line {
    flex: 1;
    max-width: 160px;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,151,91,0.3));
  }
  .fs-sig-line.right {
    background: linear-gradient(90deg, rgba(201,151,91,0.3), transparent);
  }
  .fs-sig-text {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-style: italic;
    font-size: 14px;
    color: var(--text-light);
    letter-spacing: 0.5px;
    white-space: nowrap;
  }
`;

/* ─── Arrow icon ─────────────────────────────────────────────────────────────── */
const ArrowRight = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

/* ─── Skeleton cards ─────────────────────────────────────────────────────────── */
function SkeletonCards() {
  return (
    <>
      {[52, 45, 60].map((w, i) => (
        <div className="fs-skel" key={i}>
          <div className="fs-skel-img" />
          <div className="fs-skel-body">
            <div className="fs-skel-line" style={{ width: '45%' }} />
            <div className="fs-skel-line" style={{ width: '88%' }} />
            <div className="fs-skel-line" style={{ width: `${w}%` }} />
            <div className="fs-skel-line" style={{ width: '30%', marginTop: 8 }} />
          </div>
        </div>
      ))}
    </>
  );
}

/* ─── Component ─────────────────────────────────────────────────────────────── */
export default function FeaturedSection() {
  const navigate = useNavigate();
  const { products, loading } = useProducts('All', '');

  const featured = loading ? [] : products.slice(0, 3);

  return (
    <>
      <style>{css}</style>

      <section className="featured-section" aria-labelledby="featured-heading">

        {/* Background */}
        <div className="fs-bg" aria-hidden="true">
          <div className="fs-arc-br" />
          <div className="fs-arc-tl" />
          <div className="fs-glow"   />
        </div>

        <div className="fs-inner">

          {/* ── Header ── */}
          <header className="fs-header">
            <div className="fs-header-left">
              <div className="fs-eyebrow" aria-hidden="true">
                <div className="fs-eyebrow-line" />
                <span>What's New</span>
              </div>
              <h2 className="fs-h2" id="featured-heading">
                Featured <em>Drinks</em>
              </h2>
            </div>

            <button
              className="fs-see-all"
              onClick={() => navigate('/menu')}
              aria-label="Browse the full menu"
            >
              <span>Browse Full Menu</span>
              <span className="fs-arrow" aria-hidden="true"><ArrowRight /></span>
            </button>
          </header>

          {/* ── Grid ── */}
          <div className="fs-grid" role="list" aria-label="Featured drinks">
            {loading ? (
              <SkeletonCards />
            ) : featured.length > 0 ? (
              featured.map((product, idx) => (
                <div
                  key={product.id}
                  className="fs-card-wrap"
                  role="listitem"
                  style={{ animationDelay: `${0.08 + idx * 0.08}s` }}
                >
                  <ProductCard product={product} />
                </div>
              ))
            ) : (
              <div
                style={{
                  gridColumn: '1 / -1',
                  textAlign: 'center',
                  padding: '4rem 2rem',
                  color: 'var(--text-light)',
                }}
                role="status"
              >
                <CoffeeIcon style={{ fontSize: 44, color: '#ccc', marginBottom: 14 }} />
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: 'var(--text-mid)',
                  marginBottom: 6,
                }}>
                  No featured drinks right now
                </p>
                <p style={{ fontSize: 13.5, fontWeight: 300 }}>
                  Check back soon for seasonal picks
                </p>
              </div>
            )}
          </div>

          {/* ── Signature strip ── */}
          {!loading && featured.length > 0 && (
            <div className="fs-signature" aria-hidden="true">
              <div className="fs-sig-line" />
              <span className="fs-sig-text">Made with care, one cup at a time</span>
              <div className="fs-sig-line right" />
            </div>
          )}

        </div>

        {/* Bottom gold rule */}
        <div className="fs-bottom-rule" aria-hidden="true" />

      </section>
    </>
  );
}