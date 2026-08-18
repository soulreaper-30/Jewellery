import React from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import SectionLabel from '../ui/SectionLabel';
import ProductCard from '../Products/ProductCard';
import { newArrivals } from '../../data/products';
import './NewArrivals.css';

const NewArrivals = () => {
  const revealRef = useScrollReveal();

  return (
    <section ref={revealRef} className="new-arrivals section-padding">
      <div className="container">
        <div className="new-arrivals__header">
          <SectionLabel>JUST IN</SectionLabel>
          <SectionHeading centered>New Arrivals</SectionHeading>
        </div>
        <div className="new-arrivals__grid">
          {newArrivals.map((product, index) => (
            <div
              key={product.id}
              className={`reveal reveal-delay-${index + 1}`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
