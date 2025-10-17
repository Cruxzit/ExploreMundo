import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="logo">
          <NavLink to="/" onClick={closeMenu}>ExploreMundo</NavLink>
        </div>

        <button className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Menu">
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <nav className={`nav-links ${isOpen ? 'open' : ''}`}>
          <NavLink to="/" onClick={closeMenu}>Início</NavLink>
          <NavLink to="/about" onClick={closeMenu}>Sobre</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contato</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;