import React, { useEffect, useRef } from 'react';
import './Sobre.css';

const Sobre = () => {
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    );
    if (textRef.current) observer.observe(textRef.current);
    if (imageRef.current) observer.observe(imageRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sobre" className="sobre" aria-label="Sobre a Dra. Isabela">
      <div className="sobre-container">
        <div className="sobre-grid">

          {/* Imagem - apenas a foto, sem moldura */}
          <div className="sobre-image-wrap reveal-left" ref={imageRef}>
            <img
              src="/sobreimg.webp"
              alt="Dra. Isabela Teixeira"
              className="sobre-profile-img"
              loading="lazy"
            />
          </div>

          {/* Texto — direita */}
          <div className="sobre-text reveal-right" ref={textRef}>
            <p className="section-tag">Sobre mim</p>
            <h2 className="section-title">Dra. Isabela Teixeira</h2>

            <p className="sobre-lead">
              Mais de 10 anos dedicados à arte da harmonização facial 
              onde ciência e estética se encontram.
            </p>
            <p className="sobre-body">
              Formada pela Universidade Federal do Paraná e com especializações 
              no Brasil e no exterior, a Dra. Isabela acredita que a beleza 
              verdadeira nasce da harmonia entre técnica apurada, olhar artístico 
              e profundo respeito pela individualidade de cada paciente.
            </p>
            <p className="sobre-body">
              Sua abordagem exclusiva garante resultados naturais, seguros e 
              duradouros respeitando as características únicas de cada rosto.
            </p>

            <div className="sobre-credentials">
              <span className="credential-badge">UFPR</span>
              <span className="credential-badge">Formação Internacional</span>
              <span className="credential-badge">Membro SBCP</span>
              <span className="credential-badge">CFM Certificada</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sobre;