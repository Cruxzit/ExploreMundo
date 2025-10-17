import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapPin, FaMap, FaCamera } from 'react-icons/fa';
import Card from './components/Card';

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=400&fit=crop" 
            alt="Viagens ao redor do mundo" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-inner">
          <h1>Explora o Mundo com ExploreMundo</h1>
          <p>Descobre destinos incríveis, planeia aventuras inesquecíveis e cria memórias que vão durar para a vida toda.</p>
          <Link className="cta" to="/about">Saber Mais</Link>
        </div>
      </section>

      <section className="cards">
        <Card 
          icon={<FaMapPin />}
          title="Destinos Mágicos"
          desc="De praias paradisíacas a cidades pulsantes. Descobre locais extraordinários onde cada canto guarda uma história única."
          className="destination-card"
        />
        <Card 
          icon={<FaMap />}
          title="Roteiros Perfeitos"
          desc="Deixa-nos planear cada detalhe. Desde os melhores hotéis até experiências locais autênticas, tudo pensado para ti."
          className="guides-card"
        />
        <Card 
          icon={<FaCamera />}
          title="Momentos Inesquecíveis"
          desc="Histórias de viajantes apaixonados e vistas de cortar a respiração. Inspira-te e torna-te parte da nossa aventura global."
          className="inspiration-card"
        />
      </section>
    </div>
  );
}

export default Home;