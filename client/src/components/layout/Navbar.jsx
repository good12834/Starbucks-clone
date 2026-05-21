import { useContext, useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CartContext } from '../../contexts/CartContext';
import { AuthContext } from '../../contexts/AuthContext';
import Icon from '../ui/Icon';
import StoreLocator from '../features/StoreLocator';
import SearchOverlay from '../features/SearchOverlay';
import MenuIcon from '@mui/icons-material/Menu';

function Navbar({ page, navigate, setCartOpen }) {
  const { count } = useContext(CartContext);
  const { user } = useContext(AuthContext);
    const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setIsCartOpen] = useState(false);
  const [storeLocatorOpen, setStoreLocatorOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const closeMenu = (e) => {
      if (
        menuRef.current && !menuRef.current.contains(e.target) &&
        btnRef.current && !btnRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', closeMenu);
    return () => document.removeEventListener('click', closeMenu);
  }, []);

  const navLinks = ["menu", "rewards", "gift-cards", "about"];

  const navStyles = {
    nav: {
      background: "#1E3932",
      position: "sticky",
      top: 0,
      zIndex: 50,
      boxShadow: "0 2px 20px rgba(0,0,0,0.3)"
    },
    container: {
      maxWidth: 1280,
      margin: "0 auto",
      padding: "0 1.5rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 68
    },
    logo: {
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 10
    },
    logoText: {
      color: "white",
      fontFamily: "'Georgia', serif",
      fontWeight: 700,
      fontSize: 18,
      letterSpacing: "-0.3px"
    },
    navLinks: {
      display: "flex",
      gap: "2rem",
      alignItems: "center"
    },
    navLink: {
      background: "none",
      border: "none",
      color: "rgba(255,255,255,0.85)",
      fontFamily: "'Georgia', serif",
      fontWeight: 600,
      fontSize: 15,
      cursor: "pointer",
      textTransform: "capitalize",
      letterSpacing: "0.3px",
      transition: "color 0.2s"
    },
    activeNavLink: {
      color: "#CBA258"
    },
    menuBtn: {
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      width: 36,
      height: 36,
      borderRadius: 8,
      background: "rgba(255,255,255,0.1)",
      cursor: "pointer"
    },
    mobileMenu: {
      position: "absolute",
      top: 68,
      left: 0,
      right: 0,
      background: "#1E3932",
      flexDirection: "column",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
    },
    mobileNavLinks: {
      display: "flex",
      flexDirection: "column",
      gap: 1,
      padding: "1rem"
    },
    actions: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem"
    },
    iconBtn: {
      background: "none",
      border: "none",
      color: "white",
      cursor: "pointer",
      padding: 8
    },
    cartBtn: {
      position: "relative"
    },
    badge: {
      position: "absolute",
      top: 2,
      right: 2,
      background: "#CBA258",
      color: "white",
      borderRadius: "50%",
      width: 16,
      height: 16,
      fontSize: 10,
      fontWeight: 700,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    },
    signInBtn: {
      background: user ? "#CBA258" : "white",
      border: "none",
      color: user ? "white" : "#1E3932",
      borderRadius: 50,
      padding: "8px 18px",
      fontFamily: "'Georgia', serif",
      fontWeight: 700,
      fontSize: 13,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 6,
      transition: "all 0.2s"
    }
  };

  return (
    <>
      <nav style={navStyles.nav}>
        <div className="navbar-container" style={navStyles.container}>
          <div style={navStyles.logo} onClick={() => navigate("/")}>
            <img src="https://images.unsplash.com/photo-1637290742802-3c8a0f5bd49b?w=500&auto" alt="Starbucks" style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} />
            <span style={navStyles.logoText}>Starbucks</span>
          </div>
          <div style={navStyles.navLinks} className="nav-links">
            {navLinks.map((p) => (
              <button
                key={p}
                onClick={() => navigate("/" + p)}
                style={{
                  ...navStyles.navLink,
                  ...(page === p ? navStyles.activeNavLink : {})
                }}
              >
                {p === "gift-cards" ? "Gift Cards" : p === "about" ? "About Us" : p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
          <div
            ref={btnRef}
            style={navStyles.menuBtn}
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
             <MenuIcon style={{ fontSize: 22, color: "white" }} />
          </div>
          <div
            ref={menuRef}
            className="mobile-menu"
            data-open={menuOpen}
            style={navStyles.mobileMenu}
          >
            <div style={navStyles.mobileNavLinks}>
              {navLinks.map((p) => (
                <button
                  key={p}
                  onClick={() => { navigate("/" + p); setMenuOpen(false); }}
                  style={{
                    ...navStyles.navLink,
                    fontSize: 16,
                    padding: "8px 0",
                    ...(page === p ? navStyles.activeNavLink : { color: "rgba(255,255,255,0.85)" })
                  }}
                >
                  {p === "gift-cards" ? "Gift Cards" : p === "about" ? "About Us" : p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div style={navStyles.actions}>
            <button style={navStyles.iconBtn} onClick={() => setSearchOpen(true)}><Icon name="search" /></button>
            <button style={navStyles.iconBtn} onClick={() => setStoreLocatorOpen(true)}><Icon name="location" /></button>
            <button
              style={navStyles.cartBtn}
              onClick={() => setCartOpen(true)}
            >
              <Icon name="cart" />
              {count > 0 && (
                <span style={navStyles.badge}>{count}</span>
              )}
            </button>
            <button
              className="signin-btn"
              style={navStyles.signInBtn}
              onClick={() => navigate("/account")}
            >
              <Icon name="user" cls="w-4 h-4" />
              {user ? user.name.split(" ")[0] : "Sign In"}
            </button>
          </div>
        </div>
      </nav>
      {storeLocatorOpen && <StoreLocator onClose={() => setStoreLocatorOpen(false)} />}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} navigate={navigate} />}
      <style>{`
        .mobile-menu {
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          transition: max-height 0.35s ease, opacity 0.3s ease, padding 0.35s ease;
          padding: 0 1rem;
        }
        .mobile-menu[data-open="true"] {
          max-height: 300px;
          opacity: 1;
          padding: 1rem;
        }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .signin-btn { display: none !important; }
          .navbar-container { padding: 0 1rem; }
          .mobile-actions { gap: 0.5rem; }
          .mobile-actions button { padding: 6px; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-menu { display: none !important; }
          .signin-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}

export default Navbar;