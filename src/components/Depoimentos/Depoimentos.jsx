import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Depoimentos.css';

const DEPOIMENTOS = [
  {
    id: 1,
    texto: 'Resultado absolutamente natural. A Dra. Isabela tem um olhar artístico incrível — após a harmonização, recebi elogios de todo mundo, mas ninguém soube exatamente o que havia mudado. Exatamente o que eu queria.',
    nome: 'Ana Beatriz M.',
    iniciais: 'AB',
    tratamento: 'Harmonização Facial',
    estrelas: 5,
  },
  {
    id: 2,
    texto: 'Fui com muito receio de ficar com lábios exagerados. A Dra. Isabela me tranquilizou desde o primeiro momento, explicou cada passo e o resultado ficou delicado e proporcional. Me sinto mais eu mesma.',
    nome: 'Camila R.',
    iniciais: 'CR',
    tratamento: 'Preenchimento Labial',
    estrelas: 5,
  },
  {
    id: 3,
    texto: 'Fiz toxina botulínica pela primeira vez e a experiência superou todas as minhas expectativas. A profissional é extremamente competente, atenciosa e o ambiente da clínica transmite muita confiança.',
    nome: 'Fernanda S.',
    iniciais: 'FS',
    tratamento: 'Toxina Botulínica',
    estrelas: 5,
  },
  {
    id: 4,
    texto: 'Os bioestimuladores trouxeram um rejuvenescimento progressivo e completamente natural. Depois de 3 meses, minha pele está muito mais firme e luminosa. Vale cada centavo e cada visita à clínica.',
    nome: 'Marcela T.',
    iniciais: 'MT',
    tratamento: 'Bioestimuladores',
    estrelas: 5,
  },
  {
    id: 5,
    texto: 'Atendimento humanizado, sem julgamentos. A Dra. Isabela é paciente, explica tudo com clareza e respeita o ritmo de cada pessoa. Fiz o skin booster e a hidratação da minha pele melhorou visivelmente.',
    nome: 'Julia P.',
    iniciais: 'JP',
    tratamento: 'Skin Booster',
    estrelas: 5,
  },
  {
    id: 6,
    texto: 'Lifting de fios com resultado imediato e que só melhora com o tempo. Impressionante a diferença no contorno facial. Recomendo de olhos fechados — profissionalismo e técnica impecáveis.',
    nome: 'Renata C.',
    iniciais: 'RC',
    tratamento: 'Lifting de Fios',
    estrelas: 5,
  },
];

const getVisibleCount = () => {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 960) return 2;
  return 3;
};

const Depoimentos = () => {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(getVisibleCount());
  const [isVisible, setIsVisible] = useState(false);
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const autoRef = useRef(null);

  const maxIndex = DEPOIMENTOS.length - visible;

  useEffect(() => {
    const handleResize = () => {
      const v = getVisibleCount();
      setVisible(v);
      setCurrent(prev => Math.min(prev, DEPOIMENTOS.length - v));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback((index) => {
    const clamped = Math.max(0, Math.min(index, maxIndex));
    setCurrent(clamped);
  }, [maxIndex]);

  // Auto-play
  useEffect(() => {
    autoRef.current = setInterval(() => {
      setCurrent(prev => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(autoRef.current);
  }, [maxIndex]);

  const resetAuto = () => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setCurrent(prev => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
  };

  const handlePrev = () => { goTo(current - 1); resetAuto(); };
  const handleNext = () => { goTo(current + 1); resetAuto(); };

  // Card width = (100% - gaps) / visible
  const cardWidthPct = 100 / visible;
  const gapPx = visible > 1 ? 24 : 16;

  const trackStyle = {
    transform: `translateX(calc(-${current * cardWidthPct}% - ${current * gapPx / visible}px))`,
  };

  return (
    <section className="depoimentos" ref={sectionRef} aria-label="Depoimentos de pacientes">
      <div className="depoimentos-container">

        <div className={`depoimentos-header reveal ${isVisible ? 'visible' : ''}`}>
          <p className="section-tag">Depoimentos</p>
          <h2 className="section-title">O que dizem nossas pacientes</h2>
          <p className="section-subtitle">
            Resultados reais, histórias reais. Cada depoimento reflete o cuidado e a dedicação que coloco em cada tratamento.
          </p>

          <div className="rating-summary">
            <span className="rating-number">5.0</span>
            <div className="rating-details">
              <div className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="rating-star">★</span>
                ))}
              </div>
              <span className="rating-count">+200 avaliações verificadas</span>
            </div>
          </div>
        </div>

        <div className={`dep-track-wrap reveal ${isVisible ? 'visible' : ''}`}>
          <div className="dep-track" ref={trackRef} style={trackStyle}>
            {DEPOIMENTOS.map((dep, index) => (
              <div
                key={dep.id}
                className="dep-card"
                style={{
                  flex: `0 0 calc(${cardWidthPct}% - ${gapPx * (visible - 1) / visible}px)`,
                }}
                aria-hidden={index < current || index >= current + visible}
              >
                <span className="dep-quote-icon" aria-hidden="true">"</span>

                <div className="dep-stars">
                  {[...Array(dep.estrelas)].map((_, i) => (
                    <span
                      key={i}
                      className="dep-star"
                      style={{ animationDelay: `${i * 0.07}s` }}
                    >★</span>
                  ))}
                </div>

                <p className="dep-text">{dep.texto}</p>

                <div className="dep-author">
                  <div className="dep-avatar" aria-hidden="true">{dep.iniciais}</div>
                  <div className="dep-author-info">
                    <p className="dep-author-name">{dep.nome}</p>
                    <p className="dep-author-treatment">{dep.tratamento}</p>
                  </div>
                  <div className="dep-verified" aria-label="Paciente verificada">
                    <span className="dep-verified-dot" />
                    Verificada
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dep-nav">
          <button
            className="dep-nav-btn"
            onClick={handlePrev}
            disabled={current === 0}
            aria-label="Anterior"
          >‹</button>

          <div className="dep-dots" role="tablist" aria-label="Navegação dos depoimentos">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                className={`dep-dot ${current === i ? 'active' : ''}`}
                onClick={() => { goTo(i); resetAuto(); }}
                role="tab"
                aria-selected={current === i}
                aria-label={`Depoimento grupo ${i + 1}`}
              />
            ))}
          </div>

          <button
            className="dep-nav-btn"
            onClick={handleNext}
            disabled={current >= maxIndex}
            aria-label="Próximo"
          >›</button>
        </div>

      </div>
    </section>
  );
};

export default Depoimentos;