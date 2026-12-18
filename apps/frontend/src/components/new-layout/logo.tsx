'use client';

export const Logo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="64"
      height="41"
      viewBox="0 0 260 165"
      fill="none"
      role="img"
      aria-label="Pato Bragado Studio"
      className="mt-[8px] min-w-[64px]"
    >
      <defs><clipPath id="dt"><rect x="0" y="0" width="260" height="103"/></clipPath><clipPath id="db"><rect x="0" y="103" width="260" height="70"/></clipPath></defs>
      <polygon points="3,50 44,76 18,80" fill="#f3f0e6"/>
      <ellipse cx="115" cy="103" rx="95" ry="58" fill="#f3f0e6" clipPath="url(#dt)"/>
      <ellipse cx="115" cy="103" rx="95" ry="58" fill="#5ecaa8" clipPath="url(#db)"/>
      <line x1="20" y1="103" x2="210" y2="103" stroke="#114d5a" strokeWidth="3"/>
      <circle cx="180" cy="30" r="30" fill="#f3f0e6"/>
      <polygon points="207,29 250,40 207,51" fill="#f5a83c"/>
      <circle cx="189" cy="31" r="4.5" fill="#114d5a"/>
    </svg>
  );
};
