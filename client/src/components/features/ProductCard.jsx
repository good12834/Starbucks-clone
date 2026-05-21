import { useState } from 'react';
import { useCart } from '../../hooks/useCart';
import Icon from '../ui/Icon';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

function ProductCard({ product }) {
  const { dispatch } = useCart();
  const [added, setAdded] = useState(false);
  
  const handleAdd = () => {
    dispatch({ type: "ADD_ITEM", payload: product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };
  
  return (
    <div style={{ 
      background: "white", 
      borderRadius: 24, 
      overflow: "hidden", 
      boxShadow: "0 2px 16px rgba(0,0,0,0.07)", 
      transition: "all 0.3s", 
      cursor: "pointer", 
      position: "relative"
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.15)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.07)"; }}>
      {product.badge && (
        <div style={{ position: "absolute", top: 12, left: 12, zIndex: 2, background: "#1E3932", color: "white", borderRadius: 50, padding: "4px 12px", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>{product.badge}</div>
      )}
      <div style={{ height: 200, overflow: "hidden", background: "#F5F0E8" }}>
        {product.image ? (
          <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
            onMouseEnter={e => e.target.style.transform = "scale(1.08)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"} />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#CBA258", fontSize: 48 }}>☕</div>
        )}
      </div>
      <div style={{ padding: "1.25rem" }}>
        <div style={{ fontSize: 11, color: "#CBA258", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{product.category}</div>
        <h3 style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 16, color: "#1A1A1A", lineHeight: 1.3, marginBottom: 8 }}>{product.name}</h3>
        <p style={{ color: "#777", fontSize: 13, lineHeight: 1.5, marginBottom: 16, minHeight: 38 }}>{product.description}</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'Georgia', serif", fontWeight: 900, fontSize: 20, color: "#1E3932" }}>${parseFloat(product.price).toFixed(2)}</span>
          <button onClick={handleAdd} style={{ background: added ? "#CBA258" : "#1E3932", color: "white", border: "none", borderRadius: 50, padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, transition: "all 0.3s" }}>
            {added ? <><Icon name="check" cls="w-4 h-4" /> Added!</> : <><Icon name="plus" cls="w-4 h-4" /> Add</>}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
