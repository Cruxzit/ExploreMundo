import React, { useEffect, useState } from 'react';
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

function PopUp({ type = 'success', message = '', duration = 3000, onClose }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!message) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);
    setIsExiting(false);
    
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        setIsVisible(false);
        onClose && onClose();
      }, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message || !isVisible) return null;

  const getIcon = () => {
    if (type === 'success') return <FaCheckCircle className="popup-icon" />;
    if (type === 'error') return <FaExclamationCircle className="popup-icon" />;
    return null;
  };

  const getTitle = () => {
    return type === 'success' ? 'Sucesso!' : 'Aviso!';
  };

  return (
    <div 
      className={`popup popup-${type} ${isExiting ? 'popup-exiting' : ''}`} 
      role="status" 
      aria-live="polite"
      aria-label={`${getTitle()} ${message}`}
    >
      <div className="popup-content">
        <div className="popup-icon-wrapper" title={getTitle()}>
          {getIcon()}
        </div>
        <div className="popup-text-wrapper">
          <span className="popup-message">{message}</span>
        </div>
        <button 
          className="popup-close" 
          onClick={() => {
            setIsExiting(true);
            setTimeout(() => {
              setIsVisible(false);
              onClose && onClose();
            }, 300);
          }} 
          aria-label="Fechar notificação"
          type="button"
          title="Fechar"
        >
          ✕
        </button>
      </div>
      <div className="popup-progress-bar" style={{ animationDuration: `${duration}ms` }}></div>
    </div>
  );
}

export default PopUp;
