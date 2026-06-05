import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faClock, faSpinner, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import './Contato.css';

const Contato = () => {
  const [form, setForm] = useState({ nome: '', telefone: '', email: '', mensagem: '' });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    const msg = `Olá Dra. Isabela! Meu nome é ${form.nome}.\n\nTelefone: ${form.telefone}\nE-mail: ${form.email}\n\nMensagem: ${form.mensagem}`;
    setTimeout(() => {
      window.open(`https://wa.me/5541997552818?text=${encodeURIComponent(msg)}`, '_blank');
      setSending(false);
      setForm({ nome: '', telefone: '', email: '', mensagem: '' });
    }, 500);
  };

  return (
    <section id="contato" className="contato" aria-label="Contato">
      {/* Imagem de fundo */}
      <div className="contato-bg" aria-hidden="true"></div>
      
      <div className="contato-container">
        <div className="contato-header reveal">
          <p className="section-tag">Contato</p>
          <h2 className="section-title">Vamos Conversar</h2>
          <p className="section-subtitle">
            Estou aqui para tirar suas dúvidas, agendar sua avaliação ou simplesmente conversar 
            sobre o melhor tratamento para você. Sua beleza e bem-estar são minha prioridade.
          </p>
        </div>

        <div className="section-divider">
          <span className="divider-label">Contato</span>
        </div>

        <div className="contato-grid">
          {/* Info Cards */}
          <div className="contato-info reveal-left">
            <div className="info-card">
              <div className="info-icon-wrap">
                <FontAwesomeIcon icon={faLocationDot} />
              </div>
              <div className="info-content">
                <p className="info-label">Endereço</p>
                <p className="info-value">Av. Batel, 1234 — Conj. 567</p>
                <p className="info-complement">Curitiba — PR, 80420-090</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon-wrap">
                <FontAwesomeIcon icon={faPhone} />
              </div>
              <div className="info-content">
                <p className="info-label">Telefone</p>
                <p className="info-value">(41) 99755-2818</p>
                <p className="info-complement">Atendimento direto via WhatsApp</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon-wrap">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <div className="info-content">
                <p className="info-label">E-mail</p>
                <p className="info-value">contato@draisabela.com.br</p>
                <p className="info-complement">Resposta em até 24h</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon-wrap">
                <FontAwesomeIcon icon={faClock} />
              </div>
              <div className="info-content">
                <p className="info-label">Horário de Funcionamento</p>
                <p className="info-value">Segunda a Sexta: 9h às 19h</p>
                <p className="info-complement">Sábado: 9h às 13h | Domingo: Fechado</p>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <div className="contato-form-wrap reveal-right">
            <div className="form-header">
              <h3 className="form-title">Envie sua mensagem</h3>
              <p className="form-subtitle">Preencha o formulário abaixo e entrarei em contato em breve</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="nome">Nome completo</label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  placeholder="Seu nome completo"
                  value={form.nome}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="telefone">Telefone</label>
                  <input
                    id="telefone"
                    name="telefone"
                    type="tel"
                    placeholder="(41) 99999-9999"
                    value={form.telefone}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">E-mail</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="mensagem">Mensagem</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  placeholder="Como posso ajudá-lo? Conte-me um pouco sobre o que você busca..."
                  value={form.mensagem}
                  onChange={handleChange}
                  required
                  className="form-textarea"
                  rows={4}
                />
              </div>

              <button type="submit" className="submit-btn" disabled={sending}>
                {sending ? (
                  <>
                    <FontAwesomeIcon icon={faSpinner} spin />
                    Enviando...
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faWhatsapp} />
                    Enviar via WhatsApp
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contato;