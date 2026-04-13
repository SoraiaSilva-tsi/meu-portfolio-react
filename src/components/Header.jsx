import React from 'react';

const Header = ({ isDark, toggleTheme }) => {
  return (
    <header className="glass-panel">
      <h3>Raimunda Soraia da Silva</h3>
      <nav>
        <a href="#sobre">Sobre mim</a>
        <a href="#projetos">Projetos</a>
        <button id="theme-toggle" onClick={toggleTheme}>
          <i className={isDark ? "fas fa-sun" : "fas fa-moon"}></i>
        </button>
      </nav>
    </header>
  );
};

export default Header;