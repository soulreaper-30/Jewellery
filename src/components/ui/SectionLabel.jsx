import React from 'react';
import './SectionLabel.css';

const SectionLabel = ({ children, className = '', ...props }) => {
  return (
    <span className={`section-label ${className}`} {...props}>
      {children}
    </span>
  );
};

export default SectionLabel;
