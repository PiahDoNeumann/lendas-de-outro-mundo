'use client';

export const Logo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="60"
      height="60"
      viewBox="0 0 200 200"
      fill="none"
      className="mt-[8px] min-w-[60px] min-h-[60px]"
    >
      
  <defs>
    <radialGradient id="pbg" cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor="#e8f4ff" stopOpacity="0.95"/>
      <stop offset="0.35" stopColor="#22d3ee" stopOpacity="0.55"/>
      <stop offset="1" stopColor="#a855f7" stopOpacity="0.12"/>
    </radialGradient>
  </defs>
  <circle cx="100" cy="100" r="86" fill="none" stroke="#22d3ee" strokeWidth="10"/>
  <circle cx="100" cy="100" r="66" fill="none" stroke="#a855f7" strokeWidth="5" opacity="0.9"/>
  <ellipse cx="100" cy="100" rx="30" ry="60" fill="url(#pbg)"/>
  <rect x="96" y="44" width="8" height="112" rx="4" fill="#e8f4ff"/>
  <circle cx="148" cy="52" r="5" fill="#e8f4ff"/>
  <circle cx="54" cy="150" r="4" fill="#e8f4ff"/>

    </svg>
  );
};
