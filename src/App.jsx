import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { useEffect } from 'react';

import Background3D from './components/Background3D';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Chatbot from './components/Chatbot';

import Home from './pages/Home';
import Menu from './pages/Menu';
import Recipes from './pages/Recipes';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <Background3D />
        <div className="app-container">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/recetas" element={<Recipes />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/nosotros" element={<About />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
          <Chatbot />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
