import React from 'react';

const Header = ({ setActiveSection, cartCount }) => {
  return (
    <header className="header">
      <div className="logo">Le Gourmet</div>
      <nav>
        <ul>
          <li><button onClick={() => setActiveSection('home')}>Accueil</button></li>
          <li><button onClick={() => setActiveSection('reservation')}>Réservation</button></li>
          <li>
            <button onClick={() => setActiveSection('order')}>
              Panier ({cartCount})
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;