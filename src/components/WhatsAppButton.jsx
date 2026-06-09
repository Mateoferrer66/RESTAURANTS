import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  const phoneNumber = '573001234567'; // Placeholder — replace with real number
  const message = encodeURIComponent(
    '¡Hola! 🍽️ Me gustaría hacer un pedido a domicilio desde Sazón Colombia.'
  );
  const url = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="whatsapp-float">
      <div className="whatsapp-tooltip">
        💬 ¡Pide por WhatsApp!
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
        aria-label="Contactar por WhatsApp"
        id="whatsapp-button"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
