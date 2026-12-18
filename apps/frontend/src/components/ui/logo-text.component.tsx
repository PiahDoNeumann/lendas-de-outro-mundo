import React from 'react';

export const LogoTextComponent = () => {
  return (
    <svg
      width="330"
      height="48"
      viewBox="0 0 330 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Pato Bragado Studio"
    >
      <text
        x="0"
        y="36"
        fontFamily="Inter, Arial, sans-serif"
        fontSize="34"
        fontWeight="600"
      >
        <tspan fill="#f3f0e6">pato</tspan>
        <tspan fill="#5ecaa8">bragado</tspan>
        <tspan fill="#f3f0e6" fontWeight="400">{' studio'}</tspan>
      </text>
    </svg>
  );
};
