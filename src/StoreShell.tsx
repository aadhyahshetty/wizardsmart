import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ProductsPage from './pages/Products';
import Contact from './pages/Contact';
import SecretPage from './pages/Secret';
import CartRoute from './components/CartDrawer';
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/Theme';
import { useHouse } from './context/HouseContext';
import HouseCrest from './components/HouseCrest';
import clsx from 'clsx';

const houseBg: Record<string, string> = {
  Gryffindor: 'from-[#1a0000] via-[#2b0000] to-[#3a0000]',
  Slytherin:  'from-[#00140b] via-[#012017] to-[#012b1f]',
  Ravenclaw:  'from-[#020814] via-[#071228] to-[#0b1b3a]',
  Hufflepuff: 'from-[#141000] via-[#1f1a00] to-[#2b2600]',
};

export default function StoreShell() {
  const { house } = useHouse();
  return (
    <ThemeProvider>
      <CartProvider>
        <div className={clsx(
          'min-h-screen flex flex-col text-[#e5e5e5] bg-gradient-to-b',
          house ? houseBg[house] : 'from-black via-slate-900 to-black'
        )}>
          <HouseCrest />
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/secret" element={<SecretPage />} />
              <Route path="/cart" element={<CartRoute />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}
