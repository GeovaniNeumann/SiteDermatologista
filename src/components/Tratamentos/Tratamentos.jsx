import React, { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faClock,
  faCalendarCheck
} from '@fortawesome/free-solid-svg-icons';
import './Tratamentos.css';

const TRATAMENTOS = [
  {
    id: 1,
    title: 'Harmonização Facial',
    desc: 'Procedimento completo para equilibrar e realçar os traços faciais com resultado natural e elegante.',
    image: 'https://i.ibb.co/gZTXYK32/doctor-examining-womans-face-cosmetic-treatment.webp',
    duration: '60-90 min',
    recovery: '24h',
    benefits: ['Rosto equilibrado', 'Traços harmonizados', 'Naturalidade']
  },
  {
    id: 2,
    title: 'Preenchimento Labial',
    desc: 'Lábios mais volumosos e definidos com ácido hialurônico premium — resultado proporcional e natural.',
    image: 'https://i.ibb.co/8nS988wc/close-up-woman-getting-lip-fillers.webp',
    duration: '30-45 min',
    recovery: '48h',
    benefits: ['Volume natural', 'Definição', 'Hidratação']
  },
  {
    id: 3,
    title: 'Toxina Botulínica',
    desc: 'Suavização precisa de linhas de expressão, preservando os movimentos naturais e a expressividade.',
    image: 'https://i.ibb.co/LXJcvWMv/doctor-giving-woman-lip-fillers-high-angle.webp',
    duration: '20-30 min',
    recovery: '24h',
    benefits: ['Suaviza rugas', 'Previne envelhecimento', 'Resultado natural']
  },
  {
    id: 4,
    title: 'Bioestimuladores',
    desc: 'Estímulo profundo de colágeno para rejuvenescimento progressivo, gradual e duradouro.',
    image: 'https://i.ibb.co/spqSwz4y/woman-getting-injection-clinic-high-angle.webp',
    duration: '45-60 min',
    recovery: '48-72h',
    benefits: ['Colágeno natural', 'Efeito lifting', 'Dura até 18 meses']
  },
  {
    id: 5,
    title: 'Skin Booster',
    desc: 'Hidratação intensa e melhora real da qualidade, textura e luminosidade da pele.',
    image: 'https://i.ibb.co/VWfpMv45/young-woman-getting-beauty-injection.webp',
    duration: '30-45 min',
    recovery: '24h',
    benefits: ['Hidratação profunda', 'Pele radiante', 'Textura uniforme']
  },
  {
    id: 6,
    title: 'Lifting de Fios',
    desc: 'Suspensão e definição de contornos faciais com efeito imediato e progressivo.',
    image: 'https://i.ibb.co/VWXY4VqY/man-receiving-botox-injection-his-face.webp',
    duration: '60-90 min',
    recovery: '72h',
    benefits: ['Efeito imediato', 'Estímulo colágeno', 'Dura até 24 meses']
  },
];

const Tratamentos = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = gridRef.current?.querySelectorAll('.trat-card');
            cards?.forEach((card, i) => {
              setTimeout(() => card.classList.add('visible'), i * 90);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="tratamentos" className="tratamentos" aria-label="Tratamentos Dermatológicos">
      <div className="tratamentos-container">
        <div className="tratamentos-header reveal">
          <span className="section-tag">Tratamentos</span>
          <h2 className="section-title">Especialidades</h2>
          <p className="section-subtitle">
            Procedimentos dermatológicos personalizados e seguros para realçar sua beleza com naturalidade
          </p>
        </div>

        <div className="section-divider">
          <span className="divider-label">Nossos Procedimentos</span>
        </div>

        <div className="tratamentos-grid" ref={gridRef}>
          {TRATAMENTOS.map((t, index) => (
            <div
              key={t.id}
              className="trat-card reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="trat-card-image">
                <img 
                  src={t.image} 
                  alt={t.title}
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1576091160399-112ba8c25d7a?w=600&h=400&fit=crop';
                  }}
                />
              </div>
              
              <div className="trat-card-content">
                <h3 className="trat-title">{t.title}</h3>
                <p className="trat-desc">{t.desc}</p>
                
                <div className="trat-info">
                  <div className="trat-duration">
                    <FontAwesomeIcon icon={faClock} />
                    <span>{t.duration}</span>
                  </div>
                  <div className="trat-recovery">
                    <FontAwesomeIcon icon={faCalendarCheck} />
                    <span>Recuperação: {t.recovery}</span>
                  </div>
                </div>

                <div className="trat-benefits">
                  {t.benefits.map((benefit, i) => (
                    <span key={i} className="benefit-tag">{benefit}</span>
                  ))}
                </div>

                <button className="trat-btn-agendar" onClick={() => {
                  const contatoSection = document.getElementById('contato');
                  if (contatoSection) {
                    contatoSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}>
                  Agendar Consulta
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tratamentos;