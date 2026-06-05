import React, { useState, useEffect, useCallback } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp, faInstagram, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faChevronRight, faTimes } from '@fortawesome/free-solid-svg-icons';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Início', id: 'inicio' },
  { label: 'Sobre', id: 'sobre' },
  { label: 'Tratamentos', id: 'tratamentos' },
  { label: 'Contato', id: 'contato' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const goTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">

        <div className="logo">
          <img
            src="/logoimg.webp"
            alt="Dra. Isabela Teixeira"
            className="logo-img"
          />
        </div>

        {/* Desktop */}
        <nav className="nav-desktop" aria-label="Menu principal">
          <ul className="nav-list" role="list">
            {NAV_ITEMS.map(({ label, id }) => (
              <li key={id}>
                <button className="nav-link" onClick={() => goTo(id)}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          className={`mobile-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Overlay */}
        <div
          className={`mobile-overlay ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Mobile drawer */}
        <nav className={`nav-mobile ${menuOpen ? 'open' : ''}`} aria-label="Menu mobile">
          {/* Header do menu com botão fechar */}
          <div className="mobile-menu-header">
            <button 
              className="mobile-close-btn" 
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
          </div>

          <ul className="mobile-nav-list">
            {NAV_ITEMS.map(({ label, id }, index) => (
              <li key={id} style={{ animationDelay: `${index * 0.08}s` }}>
                <button className="mobile-nav-link" onClick={() => goTo(id)}>
                  <span className="nav-number">0{index + 1}</span>
                  <span className="nav-label">{label}</span>
                  <FontAwesomeIcon icon={faChevronRight} className="nav-arrow" />
                </button>
              </li>
            ))}
          </ul>

          <div className="mobile-social">
            <a href="#" className="mobile-social-link" aria-label="Instagram">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="#" className="mobile-social-link" aria-label="Facebook">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a 
              href="https://wa.me/5541997552818" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mobile-social-link" 
              aria-label="WhatsApp"
            >
              <FontAwesomeIcon icon={faWhatsapp} />
            </a>
          </div>

          <div className="mobile-footer">
            <a
              href="https://wa.me/5541997552818"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-whatsapp"
            >
              <FontAwesomeIcon icon={faWhatsapp} />
              <span>Agendar Consulta</span>
            </a>
          </div>
        </nav>

      </div>
    </header>
  );
};

export default Header;