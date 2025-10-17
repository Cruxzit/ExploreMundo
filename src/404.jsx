import { useNavigate } from 'react-router-dom';
import { FaPlane, FaMapPin } from 'react-icons/fa';

export default function NotFound() {
  const navigate = useNavigate();

  const goHome = () => {
    navigate('/');
  };

  return (
    <div className="not-found-page">
      {/* Elementos decorativos de fundo */}
      <div className="floating-cloud cloud-1"></div>
      <div className="floating-cloud cloud-2"></div>
      <div className="floating-cloud cloud-3"></div>
      
      <div className="not-found-container">
        {/* Avião perdido */}
        <div className="lost-plane">
          <FaPlane className="plane-icon" />
        </div>
        
        <div className="not-found-content">
          <h1 className="error-code">404</h1>
          <h2 className="error-title">Avião Perdido! 🛫</h2>
          <p className="error-message">
            Parece que o teu avião saiu da rota. Esta página não existe no mapa da ExploreMundo.
          </p>
          
          <div className="map-pin">
            <FaMapPin />
            <p>Vamos regressar ao ponto de partida?</p>
          </div>
          
          <button className="btn-back" onClick={goHome}>
            Retornar ao Início ✈️
          </button>
        </div>

        {/* Decoração de linhas */}
        <div className="decoration-lines">
          <div className="line line-1"></div>
          <div className="line line-2"></div>
        </div>
      </div>
    </div>
  );
}