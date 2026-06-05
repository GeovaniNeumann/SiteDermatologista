import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  const openWhatsApp = () => {
    const mensagem = "Olá Dra. Isabela! Gostaria de mais informações sobre os procedimentos.";
    const whatsappUrl = `https://wa.me/5541997552818?text=${encodeURIComponent(mensagem)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button onClick={openWhatsApp} className="whatsapp-button" aria-label="WhatsApp">
      <FontAwesomeIcon icon={faWhatsapp} className="whatsapp-icon" />
    </button>
  );
};

export default WhatsAppButton;