import { useNavigate } from 'react-router-dom';
import Hero from './Hero';
import FeaturedSection from './FeaturedSection';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <Hero />
      <FeaturedSection />
      <section style={{ background: "#F5F0E8", padding: "4rem 1rem", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Georgia', serif", fontWeight: 900, fontSize: "clamp(1.5rem, 3vw, 2rem)", marginBottom: 16, color: "#1A1A1A" }}>Join Starbucks Rewards</h2>
          <p style={{ color: "#666", fontSize: 16, lineHeight: 1.7, marginBottom: "2.5rem" }}>Earn Stars with every purchase, redeem for free drinks and food.</p>
          <button onClick={() => navigate('/rewards')} style={{ background: "#1E3932", color: "white", border: "none", borderRadius: 50, padding: "16px 40px", fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Join Now — It's Free</button>
        </div>
      </section>
    </>
  );
}
  