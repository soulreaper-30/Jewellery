import React from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import SectionHeading from '../ui/SectionHeading';
import ProductCard from './ProductCard';
import { featuredProducts } from '../../data/products';
import './Products.css';

const ProductGrid = () => {
  const revealRef = useScrollReveal();

  return (
    <section ref={revealRef} className="products section-padding">
      <div className="container">
        <SectionHeading centered>Curated For You</SectionHeading>
        <div className="products__grid">
          {featuredProducts.map((product, index) => (
            <div key={product.id} className={`reveal reveal-delay-${index + 1}`}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
