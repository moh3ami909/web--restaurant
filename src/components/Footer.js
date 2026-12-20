import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="contact-info">
          <h3>Contact</h3>
          <p>123 Rue Gourmande, 75000 Paris</p>
          <p>Tél: 01 23 45 67 89</p>
          <p>Email: contact@legourmet.com</p>
        </div>
        
        <div className="opening-hours">
          <h3>Horaires d'ouverture</h3>
          <p>Lundi - Vendredi: 12h - 14h30 / 19h - 22h30</p>
          <p>Samedi - Dimanche: 12h - 23h</p>
        </div>
        
        <div className="social-links">
          <h3>Suivez-nous</h3>
          <div className="social-icons">
            <a href="#facebook">Facebook</a>
            <a href="#instagram">Instagram</a>
            <a href="#twitter">Twitter</a>
          </div>
        </div>
      </div>
      
      <div className="copyright">
        <p>&copy; 2023 Restaurant Le Gourmet. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;