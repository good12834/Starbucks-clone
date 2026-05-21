import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { useState } from 'react';
import Layout from './components/layout/Layout';
import CartDrawer from './components/features/CartDrawer';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import RewardsPage from './pages/RewardsPage';
import GiftCardsPage from './pages/GiftCardsPage';
import ProAccountPage from './pages/ProAccountPage';
import AccountPage from './pages/AccountPage';
import CheckoutPage from './pages/CheckoutPage';
import AboutUsPage from './pages/AboutUsPage';


function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const page = location.pathname === '/' ? 'home' : location.pathname.slice(1);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <Layout page={page} navigate={navigate} setCartOpen={setCartOpen}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/gift-cards" element={<GiftCardsPage />} />
          <Route path="/pro-account" element={<ProAccountPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/about" element={<AboutUsPage />} />
        </Routes>
      </Layout>
      {cartOpen && (
        <CartDrawer
          onClose={() => setCartOpen(false)}
          navigate={navigate}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}