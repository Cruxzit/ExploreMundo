import React from 'react';
import { Link } from 'react-router-dom';
import Card from './components/Card';
import { FaCompass, FaGlobeAmericas, FaUsers } from 'react-icons/fa';

function Sobre() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&h=400&fit=crop" 
            alt="Agência de viagens" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="about-inner">
          <h1>Sobre a ExploreMundo</h1>
          <p>A tua companheira de viagens para descobrir o melhor que o mundo tem para oferecer.</p>
        </div>
      </section>

      <section className="about-cards">
        <Card
          icon={<FaCompass />}
          title="Nossa Missão"
          desc="Inspirar viagens únicas e sustentáveis que transformam vidas e conectam culturas. Acreditamos que viajar responsavelmente enriquece não apenas o viajante, mas também os destinos que visitamos."
          className="mission-card"
        />
        <Card
          icon={<FaGlobeAmericas />}
          title="Destinos Exóticos"
          desc="Exploramos locais exóticos e repletos de cultura. Desde praias paradisíacas até aldeias históricas, cada destino é cuidadosamente selecionado para oferecer experiências autênticas e memoráveis."
          className="destinations-card"
        />
        <Card
          icon={<FaUsers />}
          title="Nossa Equipa"
          desc="Guias experientes e apaixonados por aventura. Cada membro da nossa equipa traz anos de experiência, conhecimento local e um amor genuíno por criar momentos inesquecíveis para os nossos clientes."
          className="team-card"
        />
      </section>

        <section className="about-cta">
        <div className="cta-section">
          <h2>Pronto para a Tua Próxima Aventura?</h2>
          <p>Entra em contacto connosco hoje e vamos planear uma viagem que vais nunca esquecer.</p>
          <Link className="cta cta-large" to="/contact">Contacta-nos Agora</Link>
        </div>
      </section>
    </div>
  );
}

export default Sobre;
