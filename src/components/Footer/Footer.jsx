import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faInstagram, 
  faFacebook, 
  faWhatsapp 
} from '@fortawesome/free-brands-svg-icons';
import { 
  faLocationDot, 
  faPhone, 
  faEnvelope, 
  faClock,
  faHeart
} from '@fortawesome/free-solid-svg-icons';
import './Footer.css';

const Footer = () => {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand">
            <img
              src="https://i.ibb.co/LdxW99m6/Design-sem-nome-10.webp"
              alt="Dra. Isabela Teixeira"
              className="footer-logo"
            />
            <p className="footer-desc">
              Especialista em Harmonização Facial dedicada a realçar sua 
              beleza natural com segurança, técnica e excelência.
            </p>
            <div className="footer-social">
              <a href="#" className="social-btn" aria-label="Instagram">
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a href="#" className="social-btn" aria-label="Facebook">
                <FontAwesomeIcon icon={faFacebook} />
              </a>
              <a 
                href="https://wa.me/5541997552818" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-btn" 
                aria-label="WhatsApp"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="footer-col-title">Navegação</h3>
            <ul className="footer-links-list">
              {[
                { id: 'inicio', label: 'Início' },
                { id: 'sobre', label: 'Sobre' },
                { id: 'tratamentos', label: 'Tratamentos' },
                { id: 'contato', label: 'Contato' }
              ].map((item) => (
                <li key={item.id}>
                  <button onClick={() => goTo(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="footer-col-title">Contato</h3>
            <ul className="footer-info-list">
              <li>
                <FontAwesomeIcon icon={faLocationDot} />
                <span>Av. Batel, 1234 — Conj. 567, Curitiba — PR</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faPhone} />
                <span>(41) 99755-2818</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faEnvelope} />
                <span>contato@draisabela.com.br</span>
              </li>
            </ul>
          </div>

          {/* Atendimento */}
          <div>
            <h3 className="footer-col-title">Atendimento</h3>
            <ul className="footer-info-list">
              <li>
                <FontAwesomeIcon icon={faClock} />
                <span>Seg a Sex: 9h às 19h</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faClock} />
                <span>Sábado: 9h às 13h</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faClock} />
                <span>Domingo: Fechado</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {year} Dra. Isabela Teixeira — Todos os direitos reservados.
          </p>
          <p className="footer-credits">
            Desenvolvido por Geovani Neumann
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;