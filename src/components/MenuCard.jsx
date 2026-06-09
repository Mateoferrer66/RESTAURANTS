import { useState } from 'react';
import { FiClock, FiPlus, FiX } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function MenuCard({ item, onViewRecipe }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="menu-card" onClick={() => onViewRecipe(item)}>
      <div className="menu-card-image-wrapper">
        <img src={item.image} alt={item.name} className="menu-card-image" loading="lazy" />
        <div className="menu-card-badges">
          {item.isPopular && <span className="badge badge-popular">⭐ Popular</span>}
          {item.spicy && <span className="badge badge-spicy">🌶️ Picante</span>}
        </div>
      </div>
      <div className="menu-card-body">
        <h3 className="menu-card-title">{item.name}</h3>
        <p className="menu-card-desc">{item.description}</p>
        <div className="menu-card-footer">
          <div>
            <div className="menu-card-price">{formatPrice(item.price)}</div>
            <div className="menu-card-time">
              <FiClock size={12} />
              {item.prepTime}
            </div>
          </div>
          <button
            className="menu-card-add-btn"
            onClick={handleAdd}
            aria-label={`Agregar ${item.name}`}
            style={added ? { background: '#10b981' } : {}}
          >
            {added ? '✓' : <FiPlus />}
          </button>
        </div>
      </div>
    </div>
  );
}

/* Recipe Modal */
export function RecipeModal({ item, onClose, onAddToCart }) {
  if (!item) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ position: 'relative' }}>
        <button className="modal-close-btn" onClick={onClose}><FiX /></button>
        <img src={item.image} alt={item.name} className="modal-image" />
        <div className="modal-body">
          <h2 className="modal-title">{item.name}</h2>
          <p className="modal-desc">{item.description}</p>

          {item.recipe && (
            <>
              <h3 className="modal-section-title">🥘 Ingredientes</h3>
              <div className="modal-ingredients">
                {item.recipe.ingredients.map((ing, i) => (
                  <span key={i} className="modal-ingredient">{ing}</span>
                ))}
              </div>

              <h3 className="modal-section-title">👨‍🍳 Preparación</h3>
              <div className="modal-steps">
                {item.recipe.steps.map((step, i) => (
                  <div key={i} className="modal-step">
                    <div className="modal-step-num">{i + 1}</div>
                    <p className="modal-step-text">{step}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => { onAddToCart(item); onClose(); }}>
              Agregar al Pedido — {formatPrice(item.price)}
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
