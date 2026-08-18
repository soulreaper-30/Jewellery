import React from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import Button from '../ui/Button';
import './Promo.css';

const Promo = () => {
  const revealRef = useScrollReveal();

  return (
    <section ref={revealRef} className="promo">
      <div className="promo__decoration-top"></div>
      <div className="promo__content container">
        <div className="promo__text reveal">
          <h2>
            TIMELESS PIECES.<br />
            MODERN ELEGANCE.
          </h2>
          <p>Enjoy 15% OFF your first order.</p>
          <Button variant="primary">SHOP NOW</Button>
        </div>
      </div>
      <div className="promo__decoration-bottom"></div>
    </section>
  );
};

export default Promo;
