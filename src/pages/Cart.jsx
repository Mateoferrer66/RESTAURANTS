import { Link } from 'react-router-dom';
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const deliveryFee = totalPrice >= 50000 ? 0 : 5000;

  if (items.length === 0) {
    return (
      <>
        <div className="page-header">
          <div className="container">
            <h1 className="section-title">Tu Pedido</h1>
          </div>
        </div>
        <div className="container">
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <p className="cart-empty-text">Tu carrito está vacío</p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '28px', fontSize: '0.9rem' }}>
              Explora nuestro menú y agrega deliciosos platos colombianos a tu pedido.
            </p>
            <Link to="/menu" className="btn btn-primary">
              Ver Menú <FiArrowRight />
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="section-title">Tu Pedido ({totalItems} {totalItems === 1 ? 'producto' : 'productos'})</h1>
        </div>
      </div>

      <div className="container">
        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <div>
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-price">{formatPrice(item.price)}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div className="cart-item-controls">
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Reducir cantidad"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Aumentar cantidad"
                      >
                        <FiPlus size={14} />
                      </button>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 600, color: 'var(--text-primary)'
                      }}>
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button
                        className="cart-item-remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Eliminar ${item.name}`}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
              <Link to="/menu" className="btn btn-secondary btn-sm">
                <FiArrowLeft /> Seguir Pidiendo
              </Link>
              <button className="btn btn-secondary btn-sm" onClick={clearCart} style={{ color: 'var(--accent-red)' }}>
                <FiTrash2 /> Vaciar Carrito
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h3 className="cart-summary-title">Resumen del Pedido</h3>
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="cart-summary-row">
              <span>Domicilio</span>
              <span style={{ color: deliveryFee === 0 ? 'var(--accent-emerald)' : '' }}>
                {deliveryFee === 0 ? '¡Gratis!' : formatPrice(deliveryFee)}
              </span>
            </div>
            {deliveryFee > 0 && (
              <p style={{
                fontSize: '0.78rem', color: 'var(--text-muted)',
                marginBottom: '8px', fontStyle: 'italic'
              }}>
                * Envío gratis en pedidos mayores a $50.000
              </p>
            )}
            <div className="cart-summary-row total">
              <span>Total</span>
              <span>{formatPrice(totalPrice + deliveryFee)}</span>
            </div>
            <Link
              to="/checkout"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
            >
              Confirmar Pedido <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
