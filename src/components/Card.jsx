import React from 'react';

function Card({ title, desc, icon, children, className = '' }) {
  return (
    <div className={`card-component ${className}`}>
      {icon && <div className="card-icon-lg">{icon}</div>}
      {title && <h3>{title}</h3>}
      {desc && <p className="card-desc">{desc}</p>}
      {children && <div className="card-content">{children}</div>}
    </div>
  );
}

export default Card;
