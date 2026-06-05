import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="inicio" className="hero" aria-label="Apresentação">
      <div className="hero-bg">
        <picture>
          <source media="(max-width: 768px)" srcSet="/heromobile.webp" />
          <img
            src="/heroimg.webp"
            alt="Dra. Isabela Teixeira — Harmonização Facial"
            className="hero-img"
            loading="eager"
            fetchPriority="high"
          />
        </picture>
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-tag">Harmonização Facial</p>

          <h1 className="hero-title">
            <span className="hero-name">Dra. Isabela Teixeira</span>
            <span className="hero-role">Especialista em Beleza Natural</span>
          </h1>

          <p className="hero-description">
            Procedimentos personalizados e seguros para realçar sua essência.
            Cada rosto é único, cada tratamento também.
          </p>

          <div className="hero-actions">
            <button className="hero-btn-primary" onClick={() => scrollTo('contato')}>
              Agendar Consulta
            </button>
            <button className="hero-btn-ghost" onClick={() => scrollTo('tratamentos')}>
              Ver Tratamentos
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;