import React, { useState } from 'react';

const OrderForm = ({ addToCart, cart, setCart, setActiveSection }) => {
  const menuCategories = [
    {
      id: 1,
      name: 'Entrées',
      items: [
        { id: 1, name: 'Salade César', price: 12, image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1' },
        { id: 2, name: 'Foie Gras', price: 18, image: 'https://www.culinaryculture.co/wp-content/uploads/2022/03/IMG_0332.jpg' }
      ]
    },
    {
      id: 2,
      name: 'Plats Principaux',
      items: [
        { id: 3, name: 'Bœuf Bourguignon', price: 24, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143' },
        { id: 4, name: 'Risotto aux Truffes', price: 22, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950' }
      ]
    },
    {
      id: 3,
      name: 'Desserts',
      items: [
        { id: 5, name: 'Soufflé au Chocolat', price: 10, image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e' },
        { id: 6, name: 'Tarte aux Fruits', price: 9, image: 'https://fruitsfromchile.com/wp-content/uploads/2023/11/PJMP9281.jpg' }
      ]
    }
  ];

  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    address: '',
    phone: '',
    deliveryOption: 'livraison',
    deliveryTime: '',
    instructions: ''
  });

  const [activeCategory, setActiveCategory] = useState(1);
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);

  const handleDeliveryChange = (e) => {
    const { name, value } = e.target;
    setDeliveryInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Votre panier est vide!');
      return;
    }
    
    const orderData = {
      items: cart,
      delivery: deliveryInfo,
      total: calculateTotal(),
      date: new Date().toISOString()
    };
    
    console.log('Commande envoyée:', orderData);
    setIsOrderConfirmed(true);
    setCart([]);
  };

  const calculateTotal = () => {
    const subtotal = cart.reduce((total, item) => total + item.price, 0);
    const deliveryFee = deliveryInfo.deliveryOption === 'livraison' ? 3 : 0;
    return subtotal + deliveryFee;
  };

  if (isOrderConfirmed) {
    return (
      <div className="order-confirmation">
        <h2>Commande confirmée!</h2>
        <p>Merci pour votre commande. Elle sera prête pour {deliveryInfo.deliveryTime || 'dans 30 minutes'}.</p>
        {deliveryInfo.deliveryOption === 'livraison' && (
          <p>Votre livraison arrivera à l'adresse: {deliveryInfo.address}</p>
        )}
        <button onClick={() => setActiveSection('home')}>Retour à l'accueil</button>
      </div>
    );
  }

  return (
    <section className="order-form">
      <h2>Commander en ligne</h2>
      
      <div className="order-container">
        <div className="menu-selection">
          <div className="category-tabs">
            {menuCategories.map(category => (
              <button
                key={category.id}
                className={activeCategory === category.id ? 'active' : ''}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          <div className="menu-items">
            {menuCategories
              .find(cat => cat.id === activeCategory)
              .items.map(item => (
                <div key={item.id} className="menu-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p>{item.price}€</p>
                    <button onClick={() => addToCart(item)}>Ajouter</button>
                  </div>
                </div>
              ))}
          </div>
        </div>
        
        <div className="cart-section">
          <h3>Votre Panier ({cart.length})</h3>
          {cart.length === 0 ? (
            <p>Votre panier est vide</p>
          ) : (
            <>
              <ul>
                {cart.map((item, index) => (
                  <li key={index}>
                    <div className="cart-item">
                      <img src={item.image} alt={item.name} width="50" />
                      <span>{item.name}  {item.price}€</span>
                      <button 
                        className="remove-btn"
                        onClick={() => setCart(cart.filter((_, i) => i !== index))}
                      >
                        ×
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              {deliveryInfo.deliveryOption === 'livraison' && (
                <p className="delivery-fee">Frais de livraison: 3€</p>
              )}
              <p className="total">Total: {calculateTotal()}€</p>
            </>
          )}
        </div>
      </div>
      
      <form onSubmit={handleSubmitOrder} className="delivery-form">
        <h3>Options de livraison</h3>
        
        <div className="delivery-options">
          <label>
            <input
              type="radio"
              name="deliveryOption"
              value="livraison"
              checked={deliveryInfo.deliveryOption === 'livraison'}
              onChange={handleDeliveryChange}
            />
            Livraison à domicile (+3€)
          </label>
          
          <label>
            <input
              type="radio"
              name="deliveryOption"
              value="emporter"
              checked={deliveryInfo.deliveryOption === 'emporter'}
              onChange={handleDeliveryChange}
            />
            À emporter
          </label>
        </div>
        
        <div className="form-group">
          <label>Nom complet:</label>
          <input 
            type="text" 
            name="name" 
            value={deliveryInfo.name} 
            onChange={handleDeliveryChange} 
            required 
          />
        </div>
        
        {deliveryInfo.deliveryOption === 'livraison' && (
          <div className="form-group">
            <label>Adresse complète:</label>
            <input 
              type="text" 
              name="address" 
              value={deliveryInfo.address} 
              onChange={handleDeliveryChange} 
              required
              placeholder="N° et rue, code postal, ville"
            />
          </div>
        )}
        
        <div className="form-group">
          <label>Téléphone:</label>
          <input 
            type="tel" 
            name="phone" 
            value={deliveryInfo.phone} 
            onChange={handleDeliveryChange} 
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Heure de {deliveryInfo.deliveryOption === 'livraison' ? 'livraison' : 'retrait'}:</label>
          <input 
            type="time" 
            name="deliveryTime" 
            value={deliveryInfo.deliveryTime} 
            onChange={handleDeliveryChange} 
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Instructions spéciales:</label>
          <textarea 
            name="instructions" 
            value={deliveryInfo.instructions} 
            onChange={handleDeliveryChange}
            placeholder="Allergies, code de la porte, etc."
          />
        </div>
        
        <div className="form-actions">
          <button type="button" onClick={() => setActiveSection('home')}>Annuler</button>
          <button type="submit" disabled={cart.length === 0}>Confirmer la commande</button>
        </div>
      </form>
    </section>
  );
};

export default OrderForm;