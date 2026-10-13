import React from 'react';

// The EterniRo ring mark beside the wordmark, for the navbar.
export const Logo = () => (
  <div className="flex items-center gap-2.5">
    <img src="/brand/eterniro-mark.svg" alt="" className="h-10 w-10" />
    <span className="font-display font-extrabold text-2xl tracking-tight text-[#05131e]">EterniRo</span>
  </div>
);

// The full stacked logo (mark above wordmark). `light` is the white wordmark for dark backgrounds.
export const StackedLogo = ({ light = false, className = 'h-24 w-auto' }) => (
  <img
    src={light ? '/brand/eterniro-logo-white.svg' : '/brand/eterniro-logo.svg'}
    alt="EterniRo"
    className={className}
  />
);

export default Logo;
