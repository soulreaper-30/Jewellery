import React from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import SectionLabel from '../ui/SectionLabel';
import { Star } from 'lucide-react';
import { testimonials } from '../../data/products';
import './Testimonials.css';

const Testimonials = () => {
  const revealRef = useScrollReveal();

  return (
    <section ref={revealRef} className="testimonials section-padding">
      <div className="container">
        <div className="testimonials__header">
          <SectionLabel>TESTIMONIALS</SectionLabel>
          <SectionHeading centered>What Our Clients Say</SectionHeading>
        </div>
        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className={`testimonials__card reveal reveal-delay-${index + 1}`}>
              <div className="testimonials__stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} />
                ))}
              </div>
              <p className="testimonials__text">"{testimonial.text}"</p>
              <span className="testimonials__author">— {testimonial.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
