import { useState, useRef, useEffect } from 'react';
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi';

const BOT_RESPONSES = {
  greeting: '¡Hola! 👋 Soy el asistente virtual de Sazón Colombia. ¿En qué puedo ayudarte hoy?',
  menu: '📋 Nuestro menú incluye:\n\n🇨🇴 Platos Típicos (Bandeja Paisa, Ajiaco, Sancocho...)\n🍳 Desayunos\n🍽️ Almuerzos ejecutivos\n🥩 Carnes a la parrilla\n🍗 Pollo (Broaster, Plancha)\n🐟 Pescados y mariscos\n🍔 Comidas Rápidas (Hamburguesas, Pizza, Perros)\n🥤 Bebidas naturales\n\n¿Qué te gustaría pedir?',
  delivery: '🚗 ¡Sí, hacemos domicilios! Puedes:\n\n1️⃣ Agregar productos al carrito en nuestra web\n2️⃣ Completar tu dirección en el checkout\n3️⃣ O pedir directamente por WhatsApp\n\n⏱️ Tiempo de entrega: 30-45 minutos\n💰 Domicilio desde $5.000 COP',
  hours: '🕐 Nuestro horario es:\n\nLunes a Viernes: 7:00 AM - 10:00 PM\nSábados: 8:00 AM - 11:00 PM\nDomingos y Festivos: 8:00 AM - 9:00 PM\n\n¡Te esperamos!',
  location: '📍 Nos encontramos en:\n\nCalle 45 #12-30, Centro\nBogotá, Colombia\n\n🅿️ Parqueadero disponible\n📞 Teléfono: (601) 555-0123',
  popular: '⭐ Nuestros platos más populares son:\n\n1. 🥘 Bandeja Paisa — $32.000\n2. 🍲 Ajiaco Bogotano — $28.000\n3. 🥩 Carne Asada Premium — $38.000\n4. 🍗 Pollo Broaster — $24.000\n5. 🍔 Hamburguesa Colombiana — $22.000\n\n¿Quieres agregar alguno a tu pedido?',
  payment: '💳 Aceptamos:\n\n• Efectivo\n• Tarjeta débito/crédito\n• Nequi\n• Daviplata\n• Transferencia bancaria\n\n¡Paga como prefieras!',
  default: '🤔 No estoy seguro de entender tu pregunta. Puedes preguntar sobre:\n\n• Nuestro menú\n• Domicilios\n• Horarios\n• Ubicación\n• Platos populares\n• Métodos de pago\n\nO si prefieres, contáctanos por WhatsApp para atención personalizada. 😊',
};

const QUICK_ACTIONS = [
  { label: '📋 Ver menú', key: 'menu' },
  { label: '🚗 Domicilios', key: 'delivery' },
  { label: '⭐ Populares', key: 'popular' },
  { label: '🕐 Horarios', key: 'hours' },
  { label: '📍 Ubicación', key: 'location' },
  { label: '💳 Pagos', key: 'payment' },
];

function getResponse(input) {
  const lower = input.toLowerCase();
  if (/men[uú]|carta|plato|com(er|ida)|qué tienen|que tienen/i.test(lower)) return BOT_RESPONSES.menu;
  if (/domic|envio|envío|entreg|llev/i.test(lower)) return BOT_RESPONSES.delivery;
  if (/hora|abier|cerrad|cuándo|cuando/i.test(lower)) return BOT_RESPONSES.hours;
  if (/ubica|direcc|donde|dónde|llegar|mapa/i.test(lower)) return BOT_RESPONSES.location;
  if (/popula|mejor|recomen|favorit|special/i.test(lower)) return BOT_RESPONSES.popular;
  if (/pago|pagar|tarjeta|efectivo|nequi|davi/i.test(lower)) return BOT_RESPONSES.payment;
  if (/hola|buenas|hey|hello|hi|saludos|qué tal|que tal/i.test(lower)) return BOT_RESPONSES.greeting;
  return BOT_RESPONSES.default;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: BOT_RESPONSES.greeting, sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { text: text.trim(), sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate typing delay
    setTimeout(() => {
      const response = getResponse(text);
      setMessages(prev => [...prev, { text: response, sender: 'bot' }]);
    }, 600);
  };

  const handleQuickAction = (key) => {
    const action = QUICK_ACTIONS.find(a => a.key === key);
    if (action) {
      sendMessage(action.label);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir chat"
        id="chatbot-toggle"
      >
        {isOpen ? <FiX /> : <FiMessageCircle />}
      </button>

      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-avatar">🤖</div>
            <div className="chatbot-header-info">
              <h4>Asistente Virtual</h4>
              <p>Sazón Colombia • En línea</p>
            </div>
            <button className="chatbot-close" onClick={() => setIsOpen(false)}>
              <FiX />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.sender}`}>
                {msg.text.split('\n').map((line, j) => (
                  <span key={j}>{line}<br /></span>
                ))}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-quick-actions">
            {QUICK_ACTIONS.map(action => (
              <button
                key={action.key}
                className="quick-action-btn"
                onClick={() => handleQuickAction(action.key)}
              >
                {action.label}
              </button>
            ))}
          </div>

          <form className="chatbot-input-wrapper" onSubmit={handleSubmit}>
            <input
              type="text"
              className="chatbot-input"
              placeholder="Escribe tu mensaje..."
              value={input}
              onChange={e => setInput(e.target.value)}
              id="chatbot-input"
            />
            <button type="submit" className="chatbot-send" aria-label="Enviar mensaje">
              <FiSend />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
