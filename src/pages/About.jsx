import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

const TEAM = [
  { name: 'Chef Carlos Mejía', role: 'Chef Ejecutivo', emoji: '👨‍🍳', desc: 'Más de 15 años de experiencia en gastronomía colombiana. Especialista en platos típicos antioqueños.' },
  { name: 'María Fernanda López', role: 'Chef Pastelera', emoji: '👩‍🍳', desc: 'Maestra en postres y panadería colombiana. Creadora de nuestras arepas y almojábanas artesanales.' },
  { name: 'Andrés Rodríguez', role: 'Parrillero', emoji: '🔥', desc: 'El rey de la brasa. Cortes perfectos y el mejor punto de cocción para nuestras carnes premium.' },
  { name: 'Laura Gómez', role: 'Barista & Bebidas', emoji: '🥤', desc: 'Especialista en jugos naturales, limonadas y bebidas tradicionales colombianas.' },
];

const VALUES = [
  { icon: '🌾', title: 'Ingredientes Locales', desc: 'Trabajamos con agricultores y proveedores colombianos para garantizar frescura y calidad.' },
  { icon: '❤️', title: 'Pasión por la Cocina', desc: 'Cada plato se prepara con amor y respeto por las tradiciones culinarias de Colombia.' },
  { icon: '🌍', title: 'Sostenibilidad', desc: 'Usamos empaques biodegradables y reducimos el desperdicio alimentario en nuestra cocina.' },
  { icon: '🤝', title: 'Comunidad', desc: 'Apoyamos a la comunidad local generando empleo y participando en eventos culturales.' },
];

export default function About() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="section-title">Sobre Nosotros</h1>
          <p className="section-subtitle" style={{ marginBottom: '0' }}>
            Conoce la historia detrás de Sazón Colombia y nuestro compromiso con la gastronomía colombiana
          </p>
        </div>
      </div>

      {/* Our Story */}
      <section className="section" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px',
            alignItems: 'center'
          }}>
            <div>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '2rem', fontWeight: 700, marginBottom: '20px'
              }}>
                Nuestra <span style={{ color: 'var(--accent-gold)' }}>Historia</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '16px' }}>
                Sazón Colombia nació en 2020 con un sueño: llevar los sabores más auténticos de Colombia a cada mesa. 
                Inspirados en las recetas de nuestras abuelas y con la innovación de la cocina moderna, creamos un espacio 
                donde la tradición se encuentra con la vanguardia.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '16px' }}>
                Desde la bandeja paisa más completa hasta las hamburguesas más cargadas, cada plato cuenta una historia. 
                Nuestro equipo de chefs apasionados trabaja diariamente para ofrecerte una experiencia gastronómica única, 
                usando ingredientes frescos y de la mejor calidad.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                Hoy, con más de 10,000 clientes satisfechos y un rating de 4.9 estrellas, seguimos comprometidos con 
                nuestra misión: que cada bocado te haga sentir en casa, sin importar dónde estés.
              </p>
            </div>
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '40px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '30px',
              textAlign: 'center'
            }}>
              {[
                { value: '10K+', label: 'Clientes Felices', color: 'var(--accent-gold)' },
                { value: '4.9★', label: 'Calificación', color: 'var(--accent-emerald)' },
                { value: '24+', label: 'Platos en Carta', color: 'var(--accent-blue)' },
                { value: '5+', label: 'Años de Sabor', color: 'var(--accent-purple)' },
              ].map((stat, i) => (
                <div key={i}>
                  <div style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '2.2rem', fontWeight: 800, color: stat.color
                  }}>{stat.value}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Nuestros Valores</h2>
          <p className="section-subtitle">Lo que nos mueve cada día en la cocina</p>
          <div className="features-grid">
            {VALUES.map((v, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{v.icon}</div>
                <h3 className="feature-title">{v.title}</h3>
                <p className="feature-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ paddingTop: '20px' }}>
        <div className="container">
          <h2 className="section-title">Nuestro Equipo</h2>
          <p className="section-subtitle">Los maestros detrás de cada plato</p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
          }}>
            {TEAM.map((member, i) => (
              <div key={i} className="feature-card" style={{ textAlign: 'center' }}>
                <div style={{
                  width: '80px', height: '80px', borderRadius: '50%',
                  background: 'var(--gradient-gold)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '2rem', margin: '0 auto 16px'
                }}>
                  {member.emoji}
                </div>
                <h3 className="feature-title">{member.name}</h3>
                <p style={{
                  color: 'var(--accent-gold)', fontSize: '0.85rem',
                  fontWeight: 500, marginBottom: '10px'
                }}>
                  {member.role}
                </p>
                <p className="feature-desc">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Location */}
      <section className="section" style={{ paddingTop: '20px' }}>
        <div className="container">
          <h2 className="section-title">Encuéntranos</h2>
          <p className="section-subtitle">Visítanos o haz tu pedido a domicilio</p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
          }}>
            {[
              { icon: <FiMapPin size={24} />, title: 'Dirección', info: 'Calle 45 #12-30, Centro\nBogotá, Colombia' },
              { icon: <FiPhone size={24} />, title: 'Teléfono', info: '(601) 555-0123\n+57 300 123 4567' },
              { icon: <FiMail size={24} />, title: 'Email', info: 'hola@sazoncolombia.com\npedidos@sazoncolombia.com' },
              { icon: <FiClock size={24} />, title: 'Horario', info: 'Lun-Vie: 7AM - 10PM\nSáb: 8AM - 11PM\nDom: 8AM - 9PM' },
            ].map((item, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon" style={{ color: 'var(--accent-gold)' }}>
                  {item.icon}
                </div>
                <h3 className="feature-title">{item.title}</h3>
                <p className="feature-desc" style={{ whiteSpace: 'pre-line' }}>{item.info}</p>
              </div>
            ))}
          </div>

          {/* Map embed */}
          <div style={{
            marginTop: '48px',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            border: '1px solid var(--border-subtle)',
            height: '350px'
          }}>
            <iframe
              title="Ubicación Sazón Colombia"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.9!2d-74.0721!3d4.6097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMzYnMzUuMCJOIDc0wrAwNCcxOS42Ilc!5e0!3m2!1ses!2sco!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) brightness(0.8) contrast(1.2)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
