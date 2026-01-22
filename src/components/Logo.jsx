import React from 'react';
// Import the image from the assets folder
import logoSrc from '../assets/logo.png';

const Logo = () => (
  <div className="flex items-center">
    <img 
      src={logoSrc} 
      alt="EterniRo Solutions" 
      // h-10 (40px) is a standard height for navbars. 
      // w-auto keeps the aspect ratio correct so it doesn't look stretched.
      className="h-12 w-auto object-contain" 
    />
  </div>
);

export default Logo;