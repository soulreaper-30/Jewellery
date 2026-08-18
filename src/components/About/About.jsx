import React from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionLabel from '../ui/SectionLabel';
import Button from '../ui/Button';
import './About.css';

const About = () => {
  const revealRef = useScrollReveal();

  return (
    <section ref={revealRef} className="about section-padding">
      <div className="about__container container">
        <div className="about__image reveal">
          <div className="about__image-frame">
            <img src="/images/about-craftsmanship.jpg" alt="Jewellery artisan crafting a gold ring" />
          </div>
          <div className="about__image-decoration"></div>
        </div>
        
        <div className="about__content reveal reveal-delay-2">
          <SectionLabel>OUR STORY</SectionLabel>
          <h2>Crafted With Meaning</h2>
          <p>
            At LUMÉRA, every piece of jewellery is more than an accessory — it is a story waiting to be told. We draw inspiration from individuality, artistry, and the meaningful moments that define us.
          </p>
          <p>
            Our artisans combine time-honoured craftsmanship with modern design sensibility to create pieces that are as unique as the people who wear them. From ethically sourced materials to meticulous hand-finishing, every detail matters.
          </p>
          <Button variant="outline">DISCOVER OUR STORY</Button>
        </div>
      </div>
    </section>
  );
};

export default About;
