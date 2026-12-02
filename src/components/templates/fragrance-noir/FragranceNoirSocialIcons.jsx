import React from 'react';

// Logos vectoriales oficiales y originales de Redes Sociales y WhatsApp

export const BrandInstagramLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#noir-ig-grad)" />
    <circle cx="12" cy="12" r="4.2" stroke="#FFFFFF" strokeWidth="1.9" />
    <circle cx="17.3" cy="6.7" r="1.2" fill="#FFFFFF" />
    <defs>
      <linearGradient id="noir-ig-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F58529" />
        <stop offset="0.35" stopColor="#DD2A7B" />
        <stop offset="0.7" stopColor="#8134AF" />
        <stop offset="1" stopColor="#515BD4" />
      </linearGradient>
    </defs>
  </svg>
);

export const BrandTikTokLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="22" height="22" rx="6" fill="#0B0B0F" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
    <path
      d="M16.6 8.2a3.7 3.7 0 0 1-2.7-3.2V4.5h-2.4v9.8a2.1 2.1 0 1 1-1.5-2V9.8a4.6 4.6 0 1 0 3.9 4.5V9.3a6.1 6.1 0 0 0 3.5 1.1V8.1c-.3 0-.6 0-.8.1z"
      fill="#25F4EE"
      transform="translate(-0.5, -0.4)"
    />
    <path
      d="M16.6 8.2a3.7 3.7 0 0 1-2.7-3.2V4.5h-2.4v9.8a2.1 2.1 0 1 1-1.5-2V9.8a4.6 4.6 0 1 0 3.9 4.5V9.3a6.1 6.1 0 0 0 3.5 1.1V8.1c-.3 0-.6 0-.8.1z"
      fill="#FE2C55"
      transform="translate(0.5, 0.4)"
    />
    <path
      d="M16.6 8.2a3.7 3.7 0 0 1-2.7-3.2V4.5h-2.4v9.8a2.1 2.1 0 1 1-1.5-2V9.8a4.6 4.6 0 1 0 3.9 4.5V9.3a6.1 6.1 0 0 0 3.5 1.1V8.1c-.3 0-.6 0-.8.1z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandYouTubeLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="1.5" y="4.5" width="21" height="15" rx="4.2" fill="#FF0000" />
    <path d="M10 9.1L15.6 12L10 14.9V9.1Z" fill="#FFFFFF" />
  </svg>
);

export const BrandFacebookLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
    <path
      d="M15.4 12.6L15.9 9.7H13.1V7.8C13.1 7 13.5 6.2 14.8 6.2H16V3.7C16 3.7 14.9 3.5 13.8 3.5C11.5 3.5 10.1 4.9 10.1 7.4V9.7H7.6V12.6H10.1V19.6C10.7 19.7 11.3 19.8 12 19.8C12.4 19.8 12.8 19.7 13.1 19.7V12.6H15.4Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const BrandWhatsAppLogo = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16 3C8.82 3 3 8.82 3 16c0 2.45.68 4.84 1.96 6.91L3.32 29l6.26-1.64A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.62c-2.06 0-4.08-.56-5.84-1.61l-.42-.25-3.71.97.99-3.62-.27-.44A10.59 10.59 0 0 1 5.38 16c0-5.86 4.76-10.62 10.62-10.62 5.86 0 10.62 4.76 10.62 10.62 0 5.86-4.76 10.62-10.62 10.62zm5.82-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"
      fill="#FFFFFF"
    />
  </svg>
);

export const SOCIAL_META = [
  { id: 'instagram', label: 'Instagram', Component: BrandInstagramLogo },
  { id: 'tiktok', label: 'TikTok', Component: BrandTikTokLogo },
  { id: 'youtube', label: 'YouTube', Component: BrandYouTubeLogo },
  { id: 'facebook', label: 'Facebook', Component: BrandFacebookLogo }
];
