import React, { useState } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionLabel from '../ui/SectionLabel';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const revealRef = useScrollReveal();

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <section ref={revealRef} className="newsletter section-padding">
      <div className="container">
        <div className="newsletter__content reveal">
          <SectionLabel>NEWSLETTER</SectionLabel>
          <h2>Stay in the LUMÉRA Circle</h2>
          <p>Discover new collections, exclusive offers and jewellery inspiration.</p>
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
