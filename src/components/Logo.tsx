export default function Logo({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-4 -4 108 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Black circle — 4px padding prevents edge clipping */}
      <circle cx="50" cy="50" r="50" fill="#1C1917" />

      {/* Film strip frame */}
      <rect x="22" y="25" width="56" height="35" rx="2" fill="url(#goldGrad)" />
      {/* Film strip perforations - top */}
      <rect x="25" y="27" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="33" y="27" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="41" y="27" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="49" y="27" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="57" y="27" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="65" y="27" width="4" height="5" rx="1" fill="#1C1917" />
      {/* Film strip perforations - bottom */}
      <rect x="25" y="53" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="33" y="53" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="41" y="53" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="49" y="53" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="57" y="53" width="4" height="5" rx="1" fill="#1C1917" />
      <rect x="65" y="53" width="4" height="5" rx="1" fill="#1C1917" />

      {/* Mountains */}
      <polygon points="28,52 42,36 50,44 58,33 72,52" fill="#1C1917" />
      <polygon points="32,52 44,38 52,46 60,35 68,52" fill="url(#goldGrad2)" opacity="0.4" />

      {/* Text: SAI FILMS PRODUCTION */}
      <text x="50" y="68" textAnchor="middle" fill="#C9884C" fontSize="6" fontFamily="sans-serif" fontWeight="600" letterSpacing="0.8">
        SAI FILMS PRODUCTION
      </text>

      {/* Tagline */}
      <text x="50" y="77" textAnchor="middle" fill="#D4A853" fontSize="3.5" fontFamily="sans-serif" letterSpacing="0.8" opacity="0.8">
        WE TURN VISION INTO REALITY
      </text>

      <defs>
        <linearGradient id="goldGrad" x1="22" y1="25" x2="78" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#C9884C" />
        </linearGradient>
        <linearGradient id="goldGrad2" x1="32" y1="35" x2="68" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#A06B30" />
        </linearGradient>
      </defs>
    </svg>
  );
}
