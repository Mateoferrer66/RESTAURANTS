import { useState } from 'react';
import { menuItems, categories } from '../data/menuData';
import { RecipeModal } from '../components/MenuCard';
import { useCart } from '../context/CartContext';
import { FiClock, FiBookOpen } from 'react-icons/fi';

export default function Recipes() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const { addItem } = useCart();

  const recipesWithContent = menuItems.filter(item => item.recipe);
  const filtered = activeCategory === 'all'
    ? recipesWithContent
    : recipesWithContent.filter(i => i.category === activeCategory);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="section-title">🍳 Recetas Colombianas</h1>
          <p className="section-subtitle">
            Descubre los secretos de la cocina colombiana. Aprende a preparar nuestros platos paso a paso
            y lleva el sabor de Colombia a tu hogar.
          </p>
        </div>
      </div>

      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          {/* Category filter */}
          <div className="category-tabs">
            <button
              className={`category-tab ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              📖 Todas las Recetas
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span className="tab-icon">{cat.icon}</span> {cat.name}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {filtered.map(item => (
              <div
                key={item.id}
                className="menu-card"
                onClick={() => setSelectedItem(item)}
                style={{ cursor: 'pointer' }}
              >
                <div className="menu-card-image-wrapper">
                  <img src={item.image} alt={item.name} className="menu-card-image" loading="lazy" />
                  <div className="menu-card-badges">
                    <span className="badge badge-popular" style={{
                      background: 'rgba(139, 92, 246, 0.9)'
                    }}>
                      <FiBookOpen size={10} style={{ marginRight: '4px' }} />
                      Receta
                    </span>
                  </div>
                </div>
                <div className="menu-card-body">
                  <h3 className="menu-card-title">{item.name}</h3>
                  <p className="menu-card-desc">{item.description}</p>
                  <div className="menu-card-footer">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span className="menu-card-time">
                        <FiClock size={12} /> {item.prepTime}
                      </span>
                      <span style={{
                        fontSize: '0.8rem', color: 'var(--accent-purple)',
                        display: 'flex', alignItems: 'center', gap: '4px'
                      }}>
                        🥘 {item.recipe.ingredients.length} ingredientes
                      </span>
                    </div>
                    <button className="btn btn-sm btn-secondary" onClick={e => {
                      e.stopPropagation();
                      setSelectedItem(item);
                    }}>
                      Ver Receta
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
