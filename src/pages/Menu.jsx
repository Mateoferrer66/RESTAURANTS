import { useState } from 'react';
import { menuItems, categories } from '../data/menuData';
import MenuCard, { RecipeModal } from '../components/MenuCard';
import { useCart } from '../context/CartContext';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { addItem } = useCart();

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="section-title">Nuestro Menú</h1>
          <p className="section-subtitle" style={{ marginBottom: '28px' }}>
            Explora nuestra carta completa con más de 24 platos colombianos, comidas rápidas y bebidas naturales.
          </p>
          {/* Search */}
          <div style={{ maxWidth: '480px', margin: '0 auto 20px' }}>
            <input
              type="text"
              className="form-input"
              placeholder="🔍 Buscar platos..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              id="menu-search"
              style={{ textAlign: 'center' }}
            />
          </div>
        </div>
      </div>

      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          {/* Category Tabs */}
          <div className="category-tabs">
            <button
              className={`category-tab ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              <span className="tab-icon">🍽️</span> Todos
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

          {/* Results count */}
          <p style={{
            color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '24px'
          }}>
            {filteredItems.length} plato{filteredItems.length !== 1 ? 's' : ''} encontrado{filteredItems.length !== 1 ? 's' : ''}
          </p>

          {/* Grid */}
          {filteredItems.length > 0 ? (
            <div className="menu-grid">
              {filteredItems.map(item => (
                <MenuCard key={item.id} item={item} onViewRecipe={setSelectedItem} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔍</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                No se encontraron platos con esos criterios.
              </p>
            </div>
          )}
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
