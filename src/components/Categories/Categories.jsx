import React from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import { categories } from '../../data/products';
import './Categories.css';

const Categories = () => {
  const revealRef = useScrollReveal();

  return (
    <section ref={revealRef} className="categories section-padding">
      <div className="container">
        <SectionHeading centered>Explore Our Collections</SectionHeading>
        <div className="categories__grid">
          {categories.map((cat, index) => (
            <div key={cat.id} className={`categories__card reveal reveal-delay-${index + 1}`}>
              <div className="categories__image-wrapper">
                <img src={cat.image} alt={cat.name} />
                <div className="categories__overlay"></div>
              </div>
              <div className="categories__info">
                <h3>{cat.name}</h3>
                <a href={`/category/${cat.id}`}>Explore →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
