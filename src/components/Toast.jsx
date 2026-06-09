import { useState, useEffect } from 'react';
import { FiCheckCircle } from 'react-icons/fi';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="toast">
      <FiCheckCircle size={18} />
      {message}
    </div>
  );
}
