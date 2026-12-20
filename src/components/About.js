import React from 'react';

const About = () => {
  return (
    <section className="about">
      <h2>Notre Philosophie</h2>
      <p>
        Depuis 2010, Le Gourmet propose une expérience culinaire exceptionnelle 
        avec des produits locaux et de saison. Notre chef étoilé revisite les 
        classiques avec une touche moderne.
      </p>
      <div className="gallery">
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4" alt="Intérieur du restaurant" />
        <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5" alt="Notre chef en cuisine" />
        <img src="https://images.unsplash.com/photo-1544025162-d76694265947" alt="Présentation des plats" />
      </div>
    </section>
  );
};

export default About;