import React from 'react';

const Menu = ({ setActiveSection }) => {
  const menuCategories = [
    {
      id: 1,
      name: 'Entrées',
      items: [
        { id: 1, name: 'Salade César', price: 12, description: 'Laitue romaine, croûtons, parmesan, sauce césar', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1' },
        { id: 2, name: 'Foie Gras', price: 18, description: 'Foie gras de canard maison, toast brioché', image: 'https://www.culinaryculture.co/wp-content/uploads/2022/03/IMG_0332.jpg' }
      ]
    },
    {
      id: 2,
      name: 'Plats Principaux',
      items: [
        { id: 3, name: 'Bœuf Bourguignon', price: 24, description: 'Bœuf mariné au vin rouge, carottes, champignons (halal)', image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143' },
        { id: 4, name: 'Risotto aux Truffes', price: 22, description: 'Risotto crémeux avec truffes noires', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950' }
      ]
    },
    {
      id: 3,
      name: 'Desserts',
      items: [
        { id: 5, name: 'Soufflé au Chocolat', price: 10, description: 'Soufflé moelleux servi avec glace vanille', image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e' },
        { id: 6, name: 'Tarte aux Fruits', price: 9, description: 'Tarte fine avec fruits de saison', image: 'https://fruitsfromchile.com/wp-content/uploads/2023/11/PJMP9281.jpg' }
      ]
    }
  ];

  return (
    <section className="menu">
      <h2>Notre Carte Gastronomique</h2>
      
      {menuCategories.map(category => (
        <div key={category.id} className="menu-category">
          <h3>{category.name}</h3>
          <div className="category-items">
            {category.items.map(item => (
              <div key={item.id} className="menu-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p className="description">{item.description}</p>
                  <p className="price">{item.price}€</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      
      <button 
        className="order-btn" 
        onClick={() => setActiveSection('order')}
      >
        Commander en ligne
      </button>
    </section>
  );
};

export default Menu;