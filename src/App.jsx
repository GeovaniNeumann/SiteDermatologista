import React, { useEffect } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Sobre from './components/Sobre/Sobre';
import Tratamentos from './components/Tratamentos/Tratamentos';
import Contato from './components/Contato/Contato';
import Footer from './components/Footer/Footer';
import WhatsAppButton from './components/Whatsapp/WhatsAppButton';
import './App.css';

function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Adiciona a classe visible com um pequeno delay para suavidade
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, 50);
          
          // Opcional: desobservar após animar para melhor performance
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observa todas as seções e elementos com animação
    const animatedElements = document.querySelectorAll('.fade-section, .fade-up, .fade-left, .fade-right, .scale-in, .reveal-left, .reveal-right');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Header />
      <Hero />
      <Sobre />
      <Tratamentos />
      <Contato />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;