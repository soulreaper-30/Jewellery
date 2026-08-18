import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import Button from '../ui/Button';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero section-padding">
      <div className="hero__container container">
        <div className="hero__content">
          <div className="hero__label">
            <SectionLabel>THE NEW COLLECTION</SectionLabel>
          </div>
          
          <h1 className="hero__title">
            Jewellery That Tells<br />
            Your Story
          </h1>
          
          <p className="hero__description">
            Timeless pieces designed to celebrate the moments that matter.
          </p>
          
          <div className="hero__buttons">
            <Button variant="primary">SHOP COLLECTION</Button>
            <Button variant="outline">EXPLORE NEW ARRIVALS</Button>
          </div>
        </div>

        <div className="hero__image-wrapper">
          <div className="hero__decoration hero__decoration--top"></div>
          <div className="hero__decoration hero__decoration--bottom"></div>
          
          <div className="hero__image-frame">
            <img 
              src="/images/hero-jewellery.jpg" 
              alt="Luxury gold diamond ring" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
