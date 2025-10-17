import React from 'react';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} ExploreMundo - Todos os direitos reservados</span>
      </div>
    </footer>
  );
}

export default Footer;