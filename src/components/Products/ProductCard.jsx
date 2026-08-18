import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import './Products.css';

const ProductCard = ({ product, className = '' }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const toggleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const formattedPrice = `₹${product.price.toLocaleString('en-IN')}`;

  return (
    <div className={`product-card ${className}`}>
      <div className="product-card__image-wrapper">
        <img src={product.image} alt={product.name} />
        <button 
          className={`product-card__wishlist ${isWishlisted ? 'active' : ''}`}
          onClick={toggleWishlist}
          aria-label="Add to wishlist"
        >
          <Heart size={18} />
        </button>
        <button className="product-card__add-to-bag">
          ADD TO BAG
        </button>
        {product.isNew && <span className="product-card__badge">NEW</span>}
      </div>
      <div className="product-card__info">
        <div className="product-card__category">{product.category}</div>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__price">{formattedPrice}</div>
      </div>
    </div>
  );
};

export default ProductCard;
