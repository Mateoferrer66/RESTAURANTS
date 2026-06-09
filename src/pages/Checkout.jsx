import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMapPin, FiUser, FiPhone, FiFileText, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, totalPrice, clearCart, deliveryInfo, setDeliveryInfo } = useCart();
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const [form, setForm] = useState({
    name: deliveryInfo.name || '',
    phone: deliveryInfo.phone || '',
    address: deliveryInfo.address || '',
    notes: deliveryInfo.notes || '',
    paymentMethod: 'cash',
  });

  const deliveryFee = totalPrice >= 50000 ? 0 : 5000;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDeliveryInfo(form);

    // Build WhatsApp message
    const orderSummary = items.map(i =>
      `• ${i.name} x${i.quantity} — ${formatPrice(i.price * i.quantity)}`
    ).join('\n');

    const waMessage = encodeURIComponent(
      `🍽️ *NUEVO PEDIDO — Sazón Colombia*\n\n` +
      `👤 *Cliente:* ${form.name}\n` +
      `📞 *Teléfono:* ${form.phone}\n` +
      `📍 *Dirección:* ${form.address}\n` +
      `${form.notes ? `📝 *Notas:* ${form.notes}\n` : ''}` +
      `💳 *Pago:* ${form.paymentMethod === 'cash' ? 'Efectivo' : form.paymentMethod === 'nequi' ? 'Nequi' : 'Tarjeta'}\n\n` +
      `*Pedido:*\n${orderSummary}\n\n` +
      `🚗 Domicilio: ${deliveryFee === 0 ? 'GRATIS' : formatPrice(deliveryFee)}\n` +
      `💰 *TOTAL: ${formatPrice(totalPrice + deliveryFee)}*\n\n` +
      `¡Gracias por tu pedido! 🎉`
    );

    // Show success and open WhatsApp
    setShowSuccess(true);
    setTimeout(() => {
      window.open(`https://wa.me/573001234567?text=${waMessage}`, '_blank');
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (items.length === 0 && !showSuccess) {
    return (
      <>
        <div className="page-header">
          <div className="container">
            <h1 className="section-title">Checkout</h1>
          </div>
        </div>
        <div className="container">
          <div className="cart-empty">
            <div className="cart-empty-icon">📦</div>
            <p className="cart-empty-text">No hay productos en tu pedido</p>
            <Link to="/menu" className="btn btn-primary">Ver Menú</Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="section-title">Confirmar Pedido</h1>
          <p className="section-subtitle" style={{ marginBottom: '0' }}>
            Completa tus datos para recibir tu pedido a domicilio
          </p>
        </div>
      </div>

      <div className="container">
        <div className="checkout-layout">
          {/* Form */}
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h3 className="form-title"><FiUser /> Datos de Entrega</h3>

            <div className="form-group">
              <label className="form-label" htmlFor="checkout-name">Nombre Completo</label>
              <input
                type="text"
                id="checkout-name"
                name="name"
                className="form-input"
                placeholder="Tu nombre completo"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="checkout-phone">Teléfono / Celular</label>
              <input
                type="tel"
                id="checkout-phone"
                name="phone"
                className="form-input"
                placeholder="300 123 4567"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="checkout-address">Dirección de Entrega</label>
              <input
                type="text"
                id="checkout-address"
                name="address"
                className="form-input"
                placeholder="Calle, número, barrio, ciudad"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="checkout-notes">Notas adicionales (opcional)</label>
              <textarea
                id="checkout-notes"
                name="notes"
                className="form-input"
                placeholder="Ej: Apartamento 301, sin cebolla, timbre no funciona..."
                value={form.notes}
                onChange={handleChange}
              />
            </div>

            <h3 className="form-title" style={{ marginTop: '28px' }}>💳 Método de Pago</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
              {[
                { value: 'cash', label: '💵 Efectivo' },
                { value: 'nequi', label: '📱 Nequi' },
                { value: 'card', label: '💳 Tarjeta' },
              ].map(method => (
                <label
                  key={method.value}
                  style={{
                    padding: '12px 20px',
                    borderRadius: 'var(--radius-md)',
                    background: form.paymentMethod === method.value ? 'var(--gradient-gold)' : 'var(--bg-glass)',
                    color: form.paymentMethod === method.value ? '#0a0a0f' : 'var(--text-secondary)',
                    border: `1px solid ${form.paymentMethod === method.value ? 'transparent' : 'var(--border-subtle)'}`,
                    cursor: 'pointer',
                    fontWeight: form.paymentMethod === method.value ? 600 : 400,
                    transition: 'var(--transition-fast)',
                    fontSize: '0.9rem',
                  }}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.value}
                    checked={form.paymentMethod === method.value}
                    onChange={handleChange}
                    style={{ display: 'none' }}
                  />
                  {method.label}
                </label>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <Link to="/cart" className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                <FiArrowLeft /> Volver
              </Link>
              <button type="submit" className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }}>
                <FiCheck /> Enviar Pedido por WhatsApp
              </button>
            </div>
          </form>

          {/* Order Summary */}
          <div className="cart-summary">
            <h3 className="cart-summary-title">Resumen</h3>
            {items.map(item => (
              <div key={item.id} className="cart-summary-row">
                <span style={{ fontSize: '0.88rem' }}>
                  {item.name} <span style={{ color: 'var(--text-muted)' }}>x{item.quantity}</span>
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="cart-summary-row" style={{ marginTop: '12px' }}>
              <span>Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="cart-summary-row">
              <span>Domicilio</span>
              <span style={{ color: deliveryFee === 0 ? 'var(--accent-emerald)' : '' }}>
                {deliveryFee === 0 ? '¡Gratis!' : formatPrice(deliveryFee)}
              </span>
            </div>
            <div className="cart-summary-row total">
              <span>Total</span>
              <span>{formatPrice(totalPrice + deliveryFee)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="success-overlay">
          <div className="success-modal">
            <div className="success-icon">🎉</div>
            <h2 className="success-title">¡Pedido Enviado!</h2>
            <p className="success-text">
              Tu pedido se está procesando. Serás redirigido a WhatsApp para confirmar con nuestro equipo.
              ¡Gracias por elegir Sazón Colombia!
            </p>
            <div style={{
              width: '40px', height: '4px', borderRadius: '2px',
              background: 'var(--gradient-gold)', margin: '0 auto',
              animation: 'pulse 1s ease infinite'
            }} />
          </div>
        </div>
      )}
    </>
  );
}
