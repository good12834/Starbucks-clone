import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/features/ProductCard';
import Icon from '../components/ui/Icon';
import CoffeeIcon from '@mui/icons-material/Coffee';
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';

function MenuPage() {
  const [searchParams] = useSearchParams();
  const { products, categories, loading, error, activeCategory, setActiveCategory, search, setSearch } = useProducts();

  useEffect(() => {
    const q = searchParams.get('search');
    if (q) {
      setSearch(q);
      const categories = ['Hot Coffee', 'Cold Coffee', 'Tea', 'Refreshers'];
      const matchedCat = categories.find(c => c.toLowerCase() === q.toLowerCase());
      setActiveCategory(matchedCat || 'All');
    }
  }, [searchParams, setSearch, setActiveCategory]);
  
  return (
    <div style={{ background: "#FAFAF8", minHeight: "100vh" }}>
      <div style={{ background: "#1E3932", padding: "3rem 1rem 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h1 style={{ fontFamily: "'Georgia', serif", fontWeight: 900, fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: "white", marginBottom: 8 }}>Our Menu</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16 }}>Handcrafted beverages made with care</p>
          <div style={{ marginTop: "1.5rem", position: "relative", maxWidth: 400 }}>
            <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#999" }}><Icon name="search" cls="w-4 h-4" /></div>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search drinks..." style={{ width: "100%", padding: "12px 12px 12px 42px", borderRadius: 50, border: "none", fontSize: 14, background: "rgba(255,255,255,0.15)", color: "white", backdropFilter: "blur(8px)", outline: "none", boxSizing: "border-box" }} />
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "2rem 1rem" }}>
        <div style={{ display: "flex", gap: "0.75rem", marginBottom: "2rem", flexWrap: "wrap" }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{ background: activeCategory === cat ? "#1E3932" : "white", color: activeCategory === cat ? "white" : "#333", border: "2px solid", borderColor: activeCategory === cat ? "#1E3932" : "#E0DDD6", borderRadius: 50, padding: "8px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all 0.2s" }}>
              {cat}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1.5rem" }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        {products.length === 0 && (
          <div style={{ textAlign: "center", padding: "4rem 1rem", color: "#888" }}>
            <CoffeeIcon style={{ fontSize: 48, color: '#ccc' }} />
            <p style={{ fontFamily: "'Georgia', serif", fontSize: 18, marginTop: 12 }}>No drinks found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MenuPage;