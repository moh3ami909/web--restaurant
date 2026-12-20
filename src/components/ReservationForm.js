import React, { useState } from 'react';

const ReservationForm = ({ setActiveSection, addReservation }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: '',
    tablePreference: 'indifférent'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addReservation(formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setActiveSection('home');
    }, 3000);
  };

  const availableTimes = ['12:00', '12:30', '13:00', '19:00', '19:30', '20:00', '20:30'];

  return (
    <section className="reservation-form">
      <h2>Réserver une table</h2>
      
      {isSubmitted ? (
        <div className="confirmation-message">
          <h3>Réservation confirmée!</h3>
          <p>Merci {formData.name}, votre table est réservée pour {formData.guests} personnes le {formData.date} à {formData.time}.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom complet:</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Email:</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </div>
            
            <div className="form-group">
              <label>Téléphone:</label>
              <input 
                type="tel" 
                name="phone" 
                value={formData.phone} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Date:</label>
              <input 
                type="date" 
                name="date" 
                value={formData.date} 
                onChange={handleChange} 
                min={new Date().toISOString().split('T')[0]}
                required 
              />
            </div>
            
            <div className="form-group">
              <label>Heure:</label>
              <select 
                name="time" 
                value={formData.time} 
                onChange={handleChange} 
                required
              >
                <option value="">Sélectionnez une heure</option>
                {availableTimes.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label>Nombre de personnes:</label>
              <select 
                name="guests" 
                value={formData.guests} 
                onChange={handleChange}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label>Préférence de table:</label>
            <select 
              name="tablePreference" 
              value={formData.tablePreference} 
              onChange={handleChange}
            >
              <option value="indifférent">Indifférent</option>
              <option value="terrasse">Terrasse</option>
              <option value="fenêtre">Près de la fenêtre</option>
              <option value="salon privé">Salon privé</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Demandes spéciales:</label>
            <textarea 
              name="specialRequests" 
              value={formData.specialRequests} 
              onChange={handleChange}
              placeholder="Allergies, besoins particuliers..."
            />
          </div>
          
          <div className="form-actions">
            <button type="button" onClick={() => setActiveSection('home')}>Annuler</button>
            <button type="submit">Confirmer la réservation</button>
          </div>
        </form>
      )}
    </section>
  );
};

export default ReservationForm;