import React from 'react';
import './SectionHeading.css';

const SectionHeading = ({ children, centered = false, className = '', ...props }) => {
  return (
    <div className={`section-heading-container ${centered ? 'centered' : ''} ${className}`} {...props}>
      <h2 className="section-heading">
        {children}
      </h2>
      {centered && <div className="section-heading-line"></div>}
    </div>
  );
};

export default SectionHeading;
