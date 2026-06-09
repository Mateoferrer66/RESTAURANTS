import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="nav-logo" style={{ marginBottom: '4px' }}>
              <div className="nav-logo-icon">🍽️</div>
              <span>Sazón <span style={{ color: 'var(--accent-gold)' }}>Colombia</span></span>
            </div>
            <p className="footer-brand-desc">
              Auténtico sabor colombiano con un toque moderno. Desde la bandeja paisa hasta las mejores hamburguesas, 
              llevamos lo mejor de nuestra cocina a tu mesa.
            </p>
            <div className="footer-social">
              <a href="#" className="footer-social-link" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" className="footer-social-link" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" className="footer-social-link" aria-label="TikTok"><FaTiktok /></a>
              <a href="#" className="footer-social-link" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Menú</h4>
            <Link to="/menu" className="footer-link">Platos Típicos</Link>
            <Link to="/menu" className="footer-link">Desayunos</Link>
            <Link to="/menu" className="footer-link">Almuerzos</Link>
            <Link to="/menu" className="footer-link">Carnes & Pollo</Link>
            <Link to="/menu" className="footer-link">Comidas Rápidas</Link>
            <Link to="/menu" className="footer-link">Bebidas</Link>
          </div>

          <div>
            <h4 className="footer-title">Enlaces</h4>
            <Link to="/" className="footer-link">Inicio</Link>
            <Link to="/menu" className="footer-link">Menú Completo</Link>
            <Link to="/recetas" className="footer-link">Recetas</Link>
            <Link to="/nosotros" className="footer-link">Sobre Nosotros</Link>
            <Link to="/cart" className="footer-link">Mi Pedido</Link>
          </div>

          <div>
            <h4 className="footer-title">Contacto</h4>
            <p className="footer-link">📍 Calle 45 #12-30, Centro</p>
            <p className="footer-link">📍 Bogotá, Colombia</p>
            <p className="footer-link">📞 (601) 555-0123</p>
            <p className="footer-link">📧 hola@sazoncolombia.com</p>
            <p className="footer-link" style={{ marginTop: '10px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Lun-Vie: 7AM - 10PM<br />
              Sáb: 8AM - 11PM<br />
              Dom: 8AM - 9PM
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sazón Colombia. Todos los derechos reservados.</p>
          <p>Hecho con ❤️ y sazón colombiano</p>
        </div>
      </div>
    </footer>
  );
}
