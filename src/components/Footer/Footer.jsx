import React from 'react';
import './Footer.css';

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const PinterestIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 12a4 4 0 1 1 8 0c0 2.5-1.5 4.5-3 6l-1 4" />
    <path d="M12 2a10 10 0 1 0 4 19.2" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__top">
          <div className="footer__brand">
            <h3>LUMÉRA</h3>
            <p>Timeless jewellery for meaningful moments.</p>
          </div>
          
          <div className="footer__links-group">
            <h4>SHOP</h4>
            <ul>
              <li><a href="#rings">Rings</a></li>
              <li><a href="#necklaces">Necklaces</a></li>
              <li><a href="#earrings">Earrings</a></li>
              <li><a href="#bracelets">Bracelets</a></li>
            </ul>
          </div>
          
          <div className="footer__links-group">
            <h4>CUSTOMER CARE</h4>
            <ul>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#shipping">Shipping</a></li>
              <li><a href="#returns">Returns</a></li>
              <li><a href="#faqs">FAQs</a></li>
            </ul>
          </div>
          
          <div className="footer__links-group">
            <h4>ABOUT</h4>
            <ul>
              <li><a href="#story">Our Story</a></li>
              <li><a href="#craftsmanship">Craftsmanship</a></li>
              <li><a href="#sustainability">Sustainability</a></li>
            </ul>
          </div>
          
          <div className="footer__links-group">
            <h4>FOLLOW US</h4>
            <div className="footer__social">
              <a href="#instagram" aria-label="Instagram"><InstagramIcon /></a>
              <a href="#facebook" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#pinterest" aria-label="Pinterest"><PinterestIcon /></a>
            </div>
          </div>
        </div>
        
        <div className="footer__bottom">
          <p>© 2026 LUMÉRA JEWELS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
