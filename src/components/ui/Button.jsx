import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', className = '', href, ...props }) => {
  const buttonClass = `btn btn-${variant} ${className}`;
  
  if (href) {
    return (
      <a href={href} className={buttonClass} {...props}>
        {children}
      </a>
    );
  }
  
  return (
    <button className={buttonClass} {...props}>
      {children}
    </button>
  );
};

export default Button;
