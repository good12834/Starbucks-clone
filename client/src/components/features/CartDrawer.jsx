import { useContext } from 'react';
import { CartContext } from '../../contexts/CartContext';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

function CartDrawer({ onClose, navigate }) {
  const { items, total, dispatch } = useContext(CartContext);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ flex: 1, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(3px)" }} />
      <div style={{ 
        width: "100%", 
        maxWidth: 380, 
        background: "#FAFAF8", 
        height: "100%", 
        overflowY: "auto", 
        display: "flex", 
        flexDirection: "column", 
        boxShadow: "-4px 0 30px rgba(0,0,0,0.2)" 
      }}>
        <div style={{ padding: "1.5rem", background: "#1E3932", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ color: "white", fontFamily: "'Georgia', serif", fontSize: 20, margin: 0 }}>Your Order</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}><Icon name="x" /></button>
        </div>
        <div style={{ flex: 1, padding: "1rem" }}>
          {items.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem 1rem", color: "#666" }}>
              <ShoppingCartOutlinedIcon style={{ fontSize: 48, color: '#999', marginBottom: 12 }} />
              <p style={{ fontFamily: "'Georgia', serif" }}>Your cart is empty</p>
              <button onClick={() => { navigate('/menu'); onClose(); }} style={{ marginTop: 16, background: "#1E3932", color: "white", border: "none", borderRadius: 50, padding: "10px 24px", cursor: "pointer", fontWeight: 700 }}>Browse Menu</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} style={{ display: "flex", gap: 12, padding: "1rem 0", borderBottom: "1px solid #E8E6E1", alignItems: "center" }}>
                <img src={item.image} alt={item.name} style={{ width: 64, height: 64, borderRadius: 12, objectFit: "cover" }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 14, margin: "0 0 4px" }}>{item.name}</p>
                  <p style={{ color: "#1E3932", fontWeight: 700, fontSize: 13, margin: 0 }}>${(item.price * item.qty).toFixed(2)}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button onClick={() => dispatch({ type: "UPDATE_QTY", payload: { id: item.id, qty: item.qty - 1 } })} style={{ width: 26, height: 26, borderRadius: "50%", border: "2px solid #1E3932", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="minus" cls="w-3 h-3" /></button>
                  <span style={{ fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                  <button onClick={() => dispatch({ type: "UPDATE_QTY", payload: { id: item.id, qty: item.qty + 1 } })} style={{ width: 26, height: 26, borderRadius: "50%", border: "none", background: "#1E3932", color: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="plus" cls="w-3 h-3" /></button>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div style={{ padding: "1.5rem", borderTop: "2px solid #E8E6E1" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 18 }}>Total</span>
              <span style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 18, color: "#1E3932" }}>${total.toFixed(2)}</span>
            </div>
            <button onClick={() => { navigate('/checkout'); onClose(); }} style={{ width: "100%", background: "#1E3932", color: "white", border: "none", borderRadius: 50, padding: "14px", fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 16, cursor: "pointer", transition: "background 0.2s" }}>
               Place Order <ArrowForwardIcon style={{ fontSize: 18, verticalAlign: 'middle', marginLeft: 4 }} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;