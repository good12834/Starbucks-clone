import { useAuth } from '../hooks/useAuth';
import { useState } from 'react';
import Icon from '../components/ui/Icon';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import CoffeeIcon from '@mui/icons-material/Coffee';

function AccountPage() {
  const { user, stars, login, register, logout } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");
  
  if (user) {
    return (
      <div style={{ background: "#FAFAF8", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
        <div style={{ background: "white", borderRadius: 24, padding: "2rem", maxWidth: 480, width: "100%", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", textAlign: "center" }}>
          <PersonOutlineOutlinedIcon style={{ fontSize: 40, color: 'white' }} />
          <h2 style={{ fontFamily: "'Georgia', serif", fontWeight: 900, fontSize: "clamp(1.5rem, 3vw, 2rem)", marginBottom: 4 }}>{user.name}</h2>
          <p style={{ color: "#888", marginBottom: "2rem", fontSize: 14 }}>Email: {user.email}</p>
          <div style={{ background: "#F5F0E8", borderRadius: 16, padding: "1.5rem", marginBottom: "2rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 4 }}>
              <Icon name="star" cls="w-6 h-6" />
              <span style={{ fontFamily: "'Georgia', serif", fontWeight: 900, fontSize: "clamp(2rem, 4vw, 2.5rem)", color: "#CBA258" }}>{stars}</span>
            </div>
            <p style={{ color: "#888", fontSize: 14 }}>Reward Stars</p>
          </div>
          <button onClick={logout} style={{ background: "#DC2626", color: "white", border: "none", borderRadius: 50, padding: "12px 32px", fontWeight: 700, cursor: "pointer" }}>Sign Out</button>
        </div>
      </div>
    );
  }
  
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) { setError("Please fill all fields."); return; }
    const result = isRegister ? await register(form.name, form.email, form.password) : await login(form.email, form.password);
    if (!result.success) setError(result.error);
  };
  
  return (
    <div style={{ background: "#FAFAF8", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div style={{ background: "white", borderRadius: 24, padding: "2rem", maxWidth: 440, width: "100%", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <CoffeeIcon style={{ fontSize: 32, color: '#1E3932', marginBottom: 8 }} />
          <h2 style={{ fontFamily: "'Georgia', serif", fontWeight: 900, fontSize: "clamp(1.5rem, 3vw, 2rem)", marginBottom: 4 }}>{isRegister ? "Create Account" : "Welcome Back"}</h2>
          <p style={{ color: "#888", fontSize: 14 }}>{isRegister ? "Start earning rewards today" : "Sign in to your account"}</p>
        </div>
        {error && <div style={{ background: "#FEF2F2", color: "#DC2626", borderRadius: 12, padding: "10px 16px", marginBottom: "1rem", fontSize: 14 }}>{error}</div>}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: 14, borderRadius: 12, border: "2px solid #E0DDD6", fontSize: 15, outline: "none" }} />
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: 14, borderRadius: 12, border: "2px solid #E0DDD6", fontSize: 15, outline: "none" }} />
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={{ padding: 14, borderRadius: 12, border: "2px solid #E0DDD6", fontSize: 15, outline: "none" }} />
          <button onClick={handleSubmit} style={{ background: "#1E3932", color: "white", border: "none", borderRadius: 50, padding: "15px", fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 16, cursor: "pointer", marginTop: 4 }}>
            {isRegister ? "Create Account" : "Sign In"}
          </button>
        </div>
        <p style={{ textAlign: "center", marginTop: "1.5rem", color: "#888", fontSize: 14 }}>
          {isRegister ? "Already have an account? " : "New to Starbucks? "}
          <button onClick={() => setIsRegister(!isRegister)} style={{ background: "none", border: "none", color: "#1E3932", fontWeight: 700, cursor: "pointer" }}>
            {isRegister ? "Sign In" : "Join Now"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AccountPage;
