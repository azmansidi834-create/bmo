import React from 'react';

export default function BmoCharacter() {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 300 400" 
      width="250" 
      height="350"
      style={{ filter: "drop-shadow(0px 10px 15px rgba(0,0,0,0.5))" }}
    >
      {/* --- Lengan & Kaki --- */}
      <path d="M 40 220 Q 10 180 20 130" fill="none" stroke="#375551" strokeWidth="8" strokeLinecap="round" />
      <path d="M 260 220 Q 290 180 280 130" fill="none" stroke="#375551" strokeWidth="8" strokeLinecap="round" />
      <path d="M 100 360 Q 90 400 60 390" fill="none" stroke="#375551" strokeWidth="8" strokeLinecap="round" />
      <path d="M 200 360 Q 210 400 240 390" fill="none" stroke="#375551" strokeWidth="8" strokeLinecap="round" />

      {/* --- Badan BMO --- */}
      <rect x="40" y="60" width="220" height="300" rx="20" fill="#5DC3AD" stroke="#1B3A36" strokeWidth="5" />

      {/* --- Teks BMO --- */}
      <text x="-250" y="70" transform="rotate(-90)" fontFamily="monospace" fontWeight="900" fontSize="28" fill="#1B3A36" letterSpacing="5">
        BMO
      </text>

      {/* --- Layar --- */}
      <rect id="layar-bmo" x="70" y="90" width="160" height="110" rx="15" fill="#D8F2C5" stroke="#1B3A36" strokeWidth="5" />

      {/* --- Wajah AI --- */}
      <g id="wajah-ai">
        <circle cx="115" cy="130" r="6" fill="#1B3A36" />
        <circle cx="185" cy="130" r="6" fill="#1B3A36" />
        <path d="M 130 155 Q 150 175 170 155" fill="none" stroke="#1B3A36" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* --- D-Pad (Arah) --- */}
      <path d="M 80 250 L 95 250 L 95 235 L 105 235 L 105 250 L 120 250 L 120 260 L 105 260 L 105 275 L 95 275 L 95 260 L 80 260 Z" fill="#F8D435" stroke="#1B3A36" strokeWidth="4" strokeLinejoin="round" />

      {/* --- Tombol Segitiga --- */}
      <polygon 
        id="tombol-segitiga" 
        points="170,240 190,270 150,270" 
        fill="#36D6E7" 
        stroke="#1B3A36" 
        strokeWidth="4" 
        style={{ cursor: "pointer" }}
      />

      {/* --- Tombol Bulat --- */}
      <circle 
        id="tombol-bulat" 
        cx="215" 
        cy="310" 
        r="18" 
        fill="#EA4159" 
        stroke="#1B3A36" 
        strokeWidth="4" 
        style={{ cursor: "pointer" }}
      />

      {/* --- Tombol Kecil --- */}
      <rect x="145" y="325" width="20" height="6" rx="3" fill="#254B46" />
      <rect x="175" y="325" width="20" height="6" rx="3" fill="#254B46" />
    </svg>
  );
}