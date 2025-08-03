import React from 'react';

export const LeafShapeLeft = () => (
  <div className="absolute top-0 left-0 w-64 h-64 overflow-hidden pointer-events-none">
    <svg
      width="256"
      height="256"
      viewBox="0 0 256 256"
      className="absolute -top-8 -left-8 opacity-60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 180C20 120 60 60 120 40C140 35 160 35 180 40C220 50 240 80 245 120C250 160 230 200 190 220C150 240 110 230 80 210C50 190 20 180 20 180Z"
        fill="url(#leafGradient1)"
        className="animate-float"
      />
      <path
        d="M40 160C40 140 50 120 70 110C80 105 90 105 100 110C110 115 115 125 115 135C115 145 110 155 100 160C90 165 80 165 70 160C60 155 50 150 40 160Z"
        fill="url(#leafGradient2)"
        className="animate-pulse-glow"
      />
      <defs>
        <linearGradient id="leafGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(140 80% 35%)" />
          <stop offset="50%" stopColor="hsl(150 90% 40%)" />
          <stop offset="100%" stopColor="hsl(160 70% 25%)" />
        </linearGradient>
        <linearGradient id="leafGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(100 50% 45%)" />
          <stop offset="100%" stopColor="hsl(120 60% 50%)" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

export const LeafShapeRight = () => (
  <div className="absolute top-0 right-0 w-64 h-64 overflow-hidden pointer-events-none">
    <svg
      width="256"
      height="256"
      viewBox="0 0 256 256"
      className="absolute -top-8 -right-8 opacity-60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M236 180C236 120 196 60 136 40C116 35 96 35 76 40C36 50 16 80 11 120C6 160 26 200 66 220C106 240 146 230 176 210C206 190 236 180 236 180Z"
        fill="url(#leafGradientRight1)"
        className="animate-float"
        style={{ animationDelay: '1s' }}
      />
      <path
        d="M216 160C216 140 206 120 186 110C176 105 166 105 156 110C146 115 141 125 141 135C141 145 146 155 156 160C166 165 176 165 186 160C196 155 206 150 216 160Z"
        fill="url(#leafGradientRight2)"
        className="animate-pulse-glow"
        style={{ animationDelay: '2s' }}
      />
      <defs>
        <linearGradient id="leafGradientRight1" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(140 80% 35%)" />
          <stop offset="50%" stopColor="hsl(150 90% 40%)" />
          <stop offset="100%" stopColor="hsl(160 70% 25%)" />
        </linearGradient>
        <linearGradient id="leafGradientRight2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(100 50% 45%)" />
          <stop offset="100%" stopColor="hsl(120 60% 50%)" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

export const FloatingLeaves = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 left-1/4 animate-float">
      <svg width="32" height="32" viewBox="0 0 32 32" className="opacity-40">
        <path
          d="M8 24C8 16 12 8 20 6C22 5.5 24 5.5 26 6C28 6.5 30 8 30.5 10C31 12 30 14 28 15C26 16 24 15.5 22 14C20 12.5 18 11 16 12C14 13 12 15 10 17C8 19 8 21 8 24Z"
          fill="url(#floatingLeafGradient)"
        />
        <defs>
          <linearGradient id="floatingLeafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(150 60% 55%)" />
            <stop offset="100%" stopColor="hsl(120 40% 75%)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
    
    <div className="absolute top-40 right-1/3 animate-float" style={{ animationDelay: '3s' }}>
      <svg width="24" height="24" viewBox="0 0 24 24" className="opacity-30">
        <path
          d="M6 18C6 12 9 6 15 4.5C16.5 4 18 4 19.5 4.5C21 5 22.5 6 23 7.5C23.5 9 23 10.5 21.5 11.25C20 12 18.5 11.75 17 10.5C15.5 9.25 14 8.25 12.5 9C11 9.75 9.5 11.25 8 12.75C6.5 14.25 6 15.75 6 18Z"
          fill="url(#floatingLeafGradient2)"
        />
        <defs>
          <linearGradient id="floatingLeafGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(100 50% 45%)" />
            <stop offset="100%" stopColor="hsl(80 40% 40%)" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <div className="absolute bottom-20 left-1/3 animate-float" style={{ animationDelay: '5s' }}>
      <svg width="28" height="28" viewBox="0 0 28 28" className="opacity-35">
        <path
          d="M7 21C7 14 10.5 7 17.5 5.25C19.25 4.75 21 4.75 22.75 5.25C24.5 5.75 26 7 26.5 8.75C27 10.5 26.25 12.25 24.5 13.125C22.75 14 21 13.625 19.25 12.25C17.5 10.875 15.75 9.625 14 10.5C12.25 11.375 10.5 13.125 8.75 14.875C7 16.625 7 18.375 7 21Z"
          fill="url(#floatingLeafGradient3)"
        />
        <defs>
          <linearGradient id="floatingLeafGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(160 70% 25%)" />
            <stop offset="100%" stopColor="hsl(150 90% 40%)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  </div>
);

export const OrganicPattern = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 800 600"
      className="absolute inset-0"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="organicPattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
          <circle cx="50" cy="50" r="2" fill="hsl(140 80% 35%)" opacity="0.3" />
          <circle cx="150" cy="150" r="1.5" fill="hsl(150 90% 40%)" opacity="0.4" />
          <circle cx="100" cy="25" r="1" fill="hsl(100 50% 45%)" opacity="0.2" />
          <circle cx="175" cy="75" r="2.5" fill="hsl(160 70% 25%)" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#organicPattern)" />
    </svg>
  </div>
);