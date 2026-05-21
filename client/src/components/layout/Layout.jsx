import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ page, navigate, setCartOpen, children }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream-light">
      <Navbar page={page} navigate={navigate} setCartOpen={setCartOpen} />
      <main className="flex-1">{children}</main>
      <Footer navigate={navigate} />
    </div>
  );
}
