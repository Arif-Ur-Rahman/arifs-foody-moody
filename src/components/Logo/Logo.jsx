import React from "react";

/**
 * Vector wordmark for the navbar. The old PNG was a low-res raster with a
 * baked-in black box, so it went soft and boxy against the richblack bar.
 * This keeps the vintage-emblem look (gold foil gradient, double ring,
 * ornamental rules) but stays sharp at any width.
 */
const Logo = ({ className = "" }) => (
  <svg
    viewBox="0 0 340 78"
    role="img"
    aria-label="Foody-Moody, Arif Ur Rahman"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      {/* Brushed-gold sheen: shade -> highlight -> shade, angled like foil. */}
      <linearGradient id="fm-gold" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0%" stopColor="#8C7434" />
        <stop offset="22%" stopColor="#DCCA87" />
        <stop offset="45%" stopColor="#FFF6DA" />
        <stop offset="62%" stopColor="#DCCA87" />
        <stop offset="85%" stopColor="#A98C42" />
        <stop offset="100%" stopColor="#EBDCA6" />
      </linearGradient>
      <linearGradient id="fm-gold-soft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B49A55" />
        <stop offset="50%" stopColor="#F5EFDB" />
        <stop offset="100%" stopColor="#B49A55" />
      </linearGradient>
    </defs>

    {/* --- Emblem --- */}
    <g fill="none" stroke="url(#fm-gold-soft)" strokeLinecap="round">
      <circle cx="39" cy="39" r="28" strokeWidth="1.6" />
      <circle cx="39" cy="39" r="23.5" strokeWidth="0.8" />
      {/* Filigree flicks at the four corners of the badge. */}
      <path d="M39 8.5c2.6 2 2.6 4.4 0 6.4-2.6-2-2.6-4.4 0-6.4Z" strokeWidth="0.9" />
      <path d="M39 69.5c2.6-2 2.6-4.4 0-6.4-2.6 2-2.6 4.4 0 6.4Z" strokeWidth="0.9" />
      <path d="M8.5 39c2-2.6 4.4-2.6 6.4 0-2 2.6-4.4 2.6-6.4 0Z" strokeWidth="0.9" />
      <path d="M69.5 39c-2-2.6-4.4-2.6-6.4 0 2 2.6 4.4 2.6 6.4 0Z" strokeWidth="0.9" />
    </g>
    {/* Cloche + fork/knife monogram mark. */}
    <g stroke="url(#fm-gold)" fill="none" strokeLinecap="round" strokeWidth="1.7">
      <path d="M27 45.5h24" />
      <path d="M30 45.5a9 9 0 0 1 18 0" />
      <path d="M39 36.5v-3.4" />
      <path d="M32.5 30.5v9M35.5 30.5v9" strokeWidth="1.1" />
      <path d="M45.5 30.5v9" strokeWidth="1.1" />
    </g>

    {/* --- Wordmark --- */}
    <text
      x="86"
      y="41"
      fill="url(#fm-gold)"
      fontFamily="'Cormorant Upright', serif"
      fontWeight="700"
      fontSize="30"
      letterSpacing="1.2"
    >
      Foody-Moody
    </text>

    {/* --- Rule + tagline --- */}
    <g stroke="url(#fm-gold-soft)" strokeWidth="0.9" strokeLinecap="round" fill="none">
      <path d="M86 52h44" />
      <path d="M134 52.5l3.5-3.5 3.5 3.5-3.5 3.5-3.5-3.5Z" />
      <path d="M288 52.5l3.5-3.5 3.5 3.5-3.5 3.5-3.5-3.5Z" />
      <path d="M299 52h33" />
    </g>
    <text
      x="214"
      y="56"
      textAnchor="middle"
      fill="url(#fm-gold-soft)"
      fontFamily="'Open Sans', sans-serif"
      fontWeight="600"
      fontSize="9.5"
      letterSpacing="3.2"
    >
      ARIF UR RAHMAN
    </text>
  </svg>
);

export default Logo;
