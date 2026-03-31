import React from 'react';

export const NovaLogo = ({ size = 32 }: { size?: number }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <linearGradient id="nova-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
        <filter id="nova-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="nova-ambient" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" result="ambient" />
          <feFlood floodColor="#38bdf8" floodOpacity="0.5" />
          <feComposite in2="ambient" operator="in" />
          <feComposite in="SourceGraphic" operator="over" />
        </filter>
      </defs>

      {/* Ambient background glow */}
      <circle cx="50" cy="50" r="25" fill="var(--primary)" style={{ filter: 'url(#nova-ambient)' }} opacity="0.4" />

      {/* Code Brackets */}
      <path 
        d="M25 35 L10 50 L25 65" 
        stroke="url(#nova-grad)" 
        strokeWidth="8" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        filter="url(#nova-glow)" 
      />
      <path 
        d="M75 35 L90 50 L75 65" 
        stroke="url(#nova-grad)" 
        strokeWidth="8" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        filter="url(#nova-glow)" 
      />

      {/* The Nova Star Core */}
      <path 
        d="M50 15 C50 35 35 50 15 50 C35 50 50 65 50 85 C50 65 65 50 85 50 C65 50 50 35 50 15 Z" 
        fill="url(#nova-grad)" 
        filter="url(#nova-glow)"
        style={{
          transformOrigin: '50px 50px',
          animation: 'nova-pulse 4s infinite ease-in-out'
        }}
      />
    </svg>
  );
};
