import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import ReservationForm from './components/ReservationForm';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [cart, setCart] = useState([]);
  const [reservations, setReservations] = useState([]);

  const addReservation = (reservation) => {
    setReservations([...reservations, reservation]);
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div className="app">
      <Header setActiveSection={setActiveSection} cartCount={cart.length} />
      
      {activeSection === 'home' && (
        <>
          <Hero />
          <About />
          <Menu setActiveSection={setActiveSection} />
        </>
      )}
      
      {activeSection === 'reservation' && (
        <ReservationForm 
          setActiveSection={setActiveSection} 
          addReservation={addReservation}
        />
      )}
      
      {activeSection === 'order' && (
        <OrderForm 
          addToCart={addToCart} 
          cart={cart} 
          setCart={setCart} 
          setActiveSection={setActiveSection} 
        />
      )}
      
      <Footer />
    </div>
  );
}

export default App;