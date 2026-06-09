import { Link } from 'react-router-dom';
import { FiArrowRight, FiTruck, FiClock, FiStar, FiHeart } from 'react-icons/fi';
import { menuItems } from '../data/menuData';
import MenuCard, { RecipeModal } from '../components/MenuCard';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const FEATURES = [
  {
    icon: '🇨🇴',
    title: 'Sabor Auténtico',
    desc: 'Recetas tradicionales colombianas preparadas con ingredientes frescos y mucho amor.',
  },
  {
    icon: '🚀',
    title: 'Domicilio Express',
    desc: 'Tu pedido en la puerta de tu casa en 30-45 minutos. Rápido, caliente y delicioso.',
  },
  {
    icon: '👨‍🍳',
    title: 'Chefs Expertos',
    desc: 'Nuestro equipo de cocina trae la mejor sazón de todas las regiones de Colombia.',
  },
  {
    icon: '🌿',
    title: 'Ingredientes Frescos',
    desc: 'Seleccionamos los mejores productos del campo colombiano cada día.',
  },
];

const TESTIMONIALS = [
  {
    text: '"La bandeja paisa es increíble, me transporta a Medellín con cada bocado. El mejor restaurante colombiano de la ciudad."',
    name: 'María García',
    role: 'Cliente frecuente',
    avatar: 'MG',
  },
  {
    text: '"El ajiaco está espectacular y el servicio a domicilio es súper rápido. Siempre llega caliente. ¡100% recomendado!"',
    name: 'Carlos Pérez',
    role: 'Amante de la cocina colombiana',
    avatar: 'CP',
  },
  {
    text: '"Las hamburguesas y las empanadas son adictivas. El ambiente del restaurante es moderno y acogedor. ¡Volveré siempre!"',
    name: 'Ana Rodríguez',
    role: 'Foodie',
    avatar: 'AR',
  },
];

export default function Home() {
  const popularItems = menuItems.filter(i => i.isPopular).slice(0, 6);
  const [selectedItem, setSelectedItem] = useState(null);
  const { addItem } = useCart();

  return (
    <>
      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-badge">
            🔥 Auténtica Cocina Colombiana — Pedidos a Domicilio
          </div>
          <h1 className="hero-title">
            El Verdadero<br />
            <span className="highlight">Sabor de Colombia</span>
          </h1>
          <p className="hero-description">
            Desde la bandeja paisa más completa hasta las hamburguesas más cargadas. 
            Descubre nuestra carta con los mejores platos colombianos, comidas rápidas 
            y bebidas naturales. ¡Pide a domicilio ahora!
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-primary" id="hero-cta-menu">
              Ver Menú <FiArrowRight />
            </Link>
            <Link to="/cart" className="btn btn-secondary" id="hero-cta-order">
              <FiTruck /> Pedir a Domicilio
            </Link>
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex', gap: '40px', justifyContent: 'center', marginTop: '60px',
            animation: 'fadeInUp 0.8s ease 1s both'
          }}>
            {[
              { value: '24+', label: 'Platos' },
              { value: '4.9', label: 'Rating' },
              { value: '30min', label: 'Delivery' },
              { value: '10K+', label: 'Clientes' },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '1.8rem', fontWeight: 700,
                  color: 'var(--accent-gold)'
                }}>{stat.value}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" id="features">
        <div className="container">
          <h2 className="section-title">¿Por Qué Elegirnos?</h2>
          <p className="section-subtitle">
            Más que un restaurante, somos una experiencia gastronómica colombiana
          </p>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR ITEMS */}
      <section className="section" id="popular" style={{ paddingTop: '40px' }}>
        <div className="container">
          <h2 className="section-title">Los Más Pedidos</h2>
          <p className="section-subtitle">
            Descubre los favoritos de nuestros clientes — los platos que no puedes dejar de probar
          </p>
          <div className="menu-grid">
            {popularItems.map(item => (
              <MenuCard key={item.id} item={item} onViewRecipe={setSelectedItem} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/menu" className="btn btn-primary">
              Ver Menú Completo <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" id="testimonials">
        <div className="container">
          <h2 className="section-title">Lo Que Dicen Nuestros Clientes</h2>
          <p className="section-subtitle">
            Miles de colombianos nos eligen cada día. Lee sus experiencias.
          </p>
          <div className="testimonial-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.avatar}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingBottom: '120px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">¿Listo para Saborear Colombia?</h2>
          <p className="section-subtitle">
            Haz tu pedido ahora y recíbelo en la puerta de tu casa. ¡El sabor de Colombia te espera!
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/menu" className="btn btn-primary">
              🍽️ Ordenar Ahora
            </Link>
            <a
              href="https://wa.me/573001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              📱 Pedir por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Recipe Modal */}
      {selectedItem && (
        <RecipeModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onAddToCart={addItem}
        />
      )}
    </>
  );
}
