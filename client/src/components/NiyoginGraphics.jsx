import React from "react";
import { motion } from "motion/react";

// --- Vector Wave Graphic spanning the page (with Self-Drawing Animation on Scroll) ---
export function FlowingLinesWave({ className = "", opacity = 0.85 }) {
  // Generate 26 parallel smooth bezier lines creating the signature guilloche ribbon effect
  const lines = Array.from({ length: 26 }, (_, i) => {
    const offset = i * 7;
    const yStart = 450 - offset * 1.5;
    const cp1x = 250 + offset * 8;
    const cp1y = 200 + offset * 6;
    const cp2x = 650 + offset * 12;
    const cp2y = 80 + offset * 14;
    const yEnd = 180 + offset * 18;
    return `M 0,${yStart} C ${cp1x},${cp1y} ${cp2x},${cp2y} 1440,${yEnd}`;
  });

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        preserveAspectRatio="none"
        style={{ opacity }}
      >
        {lines.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="#38b6ff"
            strokeWidth="1.1"
            strokeOpacity={0.4 + (i % 5) * 0.12}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              pathLength: { duration: 2.2, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.3, delay: i * 0.035 },
            }}
          />
        ))}
      </svg>
    </div>
  );
}

// Wave specifically for Subsidiaries & Stats sections (with Self-Drawing Animation)
export function FlowingLinesWaveAcross({ className = "", opacity = 0.8 }) {
  const lines = Array.from({ length: 28 }, (_, i) => {
    const o = i * 6;
    return `M -100,${700 - o * 4} C ${300 + o * 5},${500 - o * 2} ${800 + o * 8},${250 + o * 4} 1540,${450 + o * 8}`;
  });

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1440 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="none"
        style={{ opacity }}
      >
        {lines.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="#38b6ff"
            strokeWidth="1.1"
            strokeOpacity={0.35 + (i % 6) * 0.1}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              pathLength: { duration: 2.2, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.3, delay: i * 0.035 },
            }}
          />
        ))}
      </svg>
    </div>
  );
}

// Dedicated Stats Diagonal Wave (Self-Drawing on Viewport Entry)
export function StatsDiagonalWave({ className = "", opacity = 0.85 }) {
  const lines = Array.from({ length: 24 }, (_, i) => {
    const o = i * 14;
    return `M -100,${20 + o * 12} C ${320 + o * 4},${50 + o * 7} ${660 + o * 8},${210 + o * 4} 1540,${340 + o * 12}`;
  });

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      {/* Mobile-optimized centered wave ribbon passing directly behind the middle blue circle */}
      <svg
        viewBox="0 0 400 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full md:hidden"
        preserveAspectRatio="none"
        style={{ opacity }}
      >
        {Array.from({ length: 22 }, (_, i) => {
          const o = i * 8;
          const y1 = 290 + o * 3;
          const cp1x = 110 + o * 1.5;
          const cp1y = 310 + o * 2;
          const cp2x = 270 - o * 1.5;
          const cp2y = 360 + o * 2;
          const y2 = 345 + o * 3;
          return (
            <motion.path
              key={`mob-${i}`}
              d={`M -40,${y1} C ${cp1x},${cp1y} ${cp2x},${cp2y} 440,${y2}`}
              stroke="#29b6f6"
              strokeWidth="1.1"
              strokeOpacity={0.35 + (i % 5) * 0.12}
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                pathLength: { duration: 2.2, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.3, delay: i * 0.035 },
              }}
            />
          );
        })}
      </svg>

      {/* Desktop wave */}
      <svg
        viewBox="0 0 1440 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full hidden md:block"
        preserveAspectRatio="none"
        style={{ opacity }}
      >
        {lines.map((d, i) => (
          <motion.path
            key={`desk-${i}`}
            d={d}
            stroke="#29b6f6"
            strokeWidth="1.2"
            strokeOpacity={0.32 + (i % 5) * 0.12}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              pathLength: { duration: 2.2, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.3, delay: i * 0.035 },
            }}
          />
        ))}
      </svg>
    </div>
  );
}

// --- EXACT HERO LAPTOP BACKGROUND (Matching Laptop Screenshot 1) ---
export function HeroLaptopBackground({ className = "" }) {
  // 26 parallel smooth bezier lines creating the signature cyan wavy ribbon strip
  const lines = Array.from({ length: 26 }, (_, i) => {
    const startX = -60 + i * 4;
    const startY = 510 + i * 11;
    const cp1x = 420 + i * 7;
    const cp1y = 660 - i * 5;
    const cp2x = 900 + i * 9;
    const cp2y = 350 - i * 11;
    const endX = 1520;
    const endY = -20 + i * 10;
    return `M ${startX},${startY} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${endX},${endY}`;
  });

  return (
    <div className={`absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none z-0 ${className}`}>
      {/* 1. Deep Navy Base Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#081028] via-[#0b173b] to-[#0f2252]" />

      {/* 2. Official Hero Desktop Image from public/images/hero-lap.png */}
      <img
        src="/images/hero-lap.png"
        alt="Niyogin Hero Desktop Graphics"
        className="absolute inset-0 w-full h-full object-cover object-right md:object-center pointer-events-none select-none z-0 opacity-90"
      />

      {/* 3. Background Contour Shade & Animated Looping Cyan Ribbon Strip */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="hero-laptop-shade-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="40" />
          </filter>
        </defs>

        {/* Organic Background Contour Shade (Darker Midnight Blue on upper-left for text contrast) */}
        <path
          d="M -50,-50 L 720,-50 C 590,160 480,260 370,400 C 240,550 110,670 -50,740 Z"
          fill="#050a1a"
          opacity="0.65"
          filter="url(#hero-laptop-shade-blur)"
        />

        {/* The Signature Wavy Cyan Ribbon Strip (Sweeping from bottom-left to top-right in continuous slow loop) */}
        {lines.map((d, i) => {
          // Central lines are brighter and more opaque
          const isCore = i >= 8 && i <= 18;
          const strokeOpacity = isCore ? 0.65 + (i % 4) * 0.08 : 0.3 + (i % 5) * 0.08;
          const strokeColor = isCore ? "#38b6ff" : "#29b6f6";
          const strokeWidth = isCore ? 1.3 : 1.05;
          return (
            <motion.path
              key={`lap-line-${i}`}
              d={d}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeOpacity={strokeOpacity}
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: {
                  duration: 5.5,
                  delay: i * 0.05,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 0.8,
                  ease: "easeInOut",
                },
                opacity: {
                  duration: 5.5,
                  delay: i * 0.05,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 0.8,
                  ease: "easeInOut",
                },
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}

// --- EXACT HERO MOBILE BACKGROUND (Matching Mobile Screenshot media_1791225569111.png) ---
export function HeroMobileBackground({ className = "" }) {
  // 28 parallel smooth bezier lines creating the signature pinched-waist to radiating fan sweep
  const lines = Array.from({ length: 28 }, (_, i) => {
    const startX = -25;
    const startY = 620 + i * 0.55; // Tightly pinched waist on left edge (only 15px spread)
    const cp1x = 110 + i * 1.5;
    const cp1y = 624 + i * 1.2;
    const cp2x = 240 - i * 1.0;
    const cp2y = 540 + i * 7.5;   // Expanding outward
    const endX = 425;
    const endY = 445 + i * 12.5;  // Broad fan radiating upward and across the right edge
    return `M ${startX},${startY} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${endX},${endY}`;
  });

  return (
    <div className={`absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none z-0 ${className}`}>
      {/* 1. Deep Navy Base Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08102a] via-[#0b173c] to-[#0e204e]" />

      {/* 2. Official Hero Mobile Image from public/images/hero-mobile.png */}
      <img
        src="/images/hero-mobile.png"
        alt="Niyogin Hero Mobile Graphics"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0 opacity-90"
      />

      {/* 3. Organic Background Contour Shade & Animated Looping Cyan Ribbon Strip */}
      <svg
        viewBox="0 0 390 844"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="hero-mob-shade-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="35" />
          </filter>
        </defs>

        {/* Organic Background Contour Shade (Darker Midnight Blue on upper-left matching screenshot) */}
        <path
          d="M -30,-30 L 260,-30 C 200,110 140,220 80,340 C 25,460 -10,580 -30,680 Z"
          fill="#050a1a"
          opacity="0.7"
          filter="url(#hero-mob-shade-blur)"
        />

        {/* The Exact Wavy Cyan Ribbon Strip (Pinched waist on left, upward radiating fan on right) */}
        {lines.map((d, i) => {
          let strokeColor = "#38b6ff";
          let strokeWidth = 1.1;
          let strokeOpacity = 0.55;

          if (i === 0) {
            // Topmost sharp line
            strokeColor = "#38b6ff";
            strokeWidth = 1.5;
            strokeOpacity = 0.95;
          } else if (i <= 5) {
            strokeColor = "#38b6ff";
            strokeWidth = 1.25;
            strokeOpacity = 0.8;
          } else if (i <= 14) {
            strokeColor = "#2bb8ff";
            strokeWidth = 1.1;
            strokeOpacity = 0.65;
          } else if (i <= 21) {
            strokeColor = "#1e88e5";
            strokeWidth = 1.0;
            strokeOpacity = 0.45;
          } else {
            strokeColor = "#1565c0";
            strokeWidth = 0.9;
            strokeOpacity = 0.3;
          }

          return (
            <motion.path
              key={`mob-line-${i}`}
              d={d}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeOpacity={strokeOpacity}
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: strokeOpacity * 0.25 }}
              animate={{ pathLength: 1, opacity: strokeOpacity }}
              transition={{
                pathLength: {
                  duration: 5.2,
                  delay: i * 0.045,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 0.8,
                  ease: "easeInOut",
                },
                opacity: {
                  duration: 5.2,
                  delay: i * 0.045,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 0.8,
                  ease: "easeInOut",
                },
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}


// --- Hero Target / Bullseye watermark (with outer crosshair ticks matching Screenshot 2) ---
export function TargetBullseye({ size = 180, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} animate-niyogin-float`}
    >
      {/* 4 Crosshairs protruding from outer ring matching Screenshot 2 */}
      <line x1="100" y1="28" x2="100" y2="12" stroke="#38b6ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      <line x1="100" y1="172" x2="100" y2="188" stroke="#38b6ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      <line x1="28" y1="100" x2="12" y2="100" stroke="#38b6ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
      <line x1="172" y1="100" x2="188" y2="100" stroke="#38b6ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />

      {/* Concentric circles */}
      <circle cx="100" cy="100" r="72" stroke="#38b6ff" strokeWidth="2.2" opacity="0.38" />
      <circle cx="100" cy="100" r="54" stroke="#38b6ff" strokeWidth="2" strokeDasharray="4 4" opacity="0.45" />
      <circle cx="100" cy="100" r="36" stroke="#38b6ff" strokeWidth="2.2" opacity="0.55" />
      <circle cx="100" cy="100" r="18" stroke="#38b6ff" strokeWidth="2.2" opacity="0.65" />
      <circle cx="100" cy="100" r="6" fill="#38b6ff" opacity="0.75" />

      {/* Arrow dart piercing center diagonally from top-right */}
      <line x1="172" y1="28" x2="104" y2="96" stroke="#38b6ff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <path d="M102 98 L114 92 L108 86 Z" fill="#38b6ff" opacity="0.8" />
      {/* Feathered flights at dart tail */}
      <path d="M172 28 L185 24 L175 39 Z" fill="#38b6ff" opacity="0.7" />
      <path d="M165 35 L175 33 L169 43 Z" fill="#38b6ff" opacity="0.6" />
      <path d="M157 43 L165 41 L161 49 Z" fill="#38b6ff" opacity="0.5" />
    </svg>
  );
}

// --- Rupee Watermark Symbol ---
export function RupeeWatermark({ size = 120, className = "", opacity = 0.35, color = "#224894" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} animate-niyogin-float-reverse pointer-events-none select-none`}
      style={{ opacity }}
    >
      <text
        x="50%"
        y="78%"
        textAnchor="middle"
        fontSize="88"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        fill={color}
      >
        ₹
      </text>
    </svg>
  );
}

// --- Embedded Lending Illustration (matching Image 2) ---
export function EmbeddedLendingGraphic({ className = "h-32 sm:h-40 md:h-44" }) {
  return (
    <div className={`relative w-full ${className} flex items-center justify-center select-none`}>
      <svg viewBox="0 0 280 160" className="w-full h-full">
        {/* Tablet / Screen Card */}
        <rect x="25" y="15" width="150" height="135" rx="8" fill="#e8f1fb" stroke="#7eb4ea" strokeWidth="2" />
        {/* Tablet Header */}
        <rect x="25" y="15" width="150" height="30" rx="8" fill="#d2e3f8" />
        {/* Profile Avatar inside screen */}
        <circle cx="50" cy="30" r="10" fill="#9bc2f0" />
        <path d="M43 38 C43 34, 46 32, 50 32 C54 32, 57 34, 57 38 Z" fill="#699fda" />
        {/* Document lines */}
        <rect x="70" y="24" width="45" height="5" rx="2.5" fill="#a4c6f0" />
        <rect x="70" y="32" width="30" height="4" rx="2" fill="#bfd9f7" />
        
        {/* Content rows inside tablet */}
        <rect x="36" y="56" width="12" height="12" rx="3" fill="#ffffff" stroke="#9bc2f0" strokeWidth="1.5" />
        <path d="M39 62 L42 65 L46 59" stroke="#0074c8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="54" y="60" width="70" height="5" rx="2.5" fill="#c3dbf7" />

        <rect x="36" y="78" width="12" height="12" rx="3" fill="#ffffff" stroke="#9bc2f0" strokeWidth="1.5" />
        <path d="M39 84 L42 87 L46 81" stroke="#0074c8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="54" y="82" width="60" height="5" rx="2.5" fill="#c3dbf7" />

        <rect x="36" y="100" width="12" height="12" rx="3" fill="#ffffff" stroke="#9bc2f0" strokeWidth="1.5" />
        <rect x="54" y="104" width="50" height="5" rx="2.5" fill="#c3dbf7" />

        {/* Person Silhouette (Blue guy pointing/interacting) */}
        <g transform="translate(100, 70)">
          {/* Head */}
          <circle cx="22" cy="10" r="7" fill="#1d4ed8" />
          {/* Hair */}
          <path d="M16 8 Q22 2 28 8" stroke="#0f172a" strokeWidth="3" fill="none" />
          {/* Torso */}
          <path d="M15 18 L29 18 L32 48 L12 48 Z" fill="#1e40af" />
          {/* Arms reaching */}
          <path d="M15 22 L-4 15 L2 28" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M28 22 L38 20" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Pants */}
          <path d="M13 48 L11 75 M31 48 L33 75" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* Big Rupee Coin */}
        <g transform="translate(180, 80)">
          <circle cx="0" cy="0" r="28" fill="#1e293b" stroke="#ffffff" strokeWidth="3" />
          <circle cx="0" cy="0" r="23" fill="#0f172a" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="2 3" />
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="28"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            ₹
          </text>
        </g>

        {/* Small female figure on right */}
        <g transform="translate(205, 80)">
          {/* Hair */}
          <circle cx="18" cy="8" r="8" fill="#b91c1c" />
          {/* Head */}
          <circle cx="18" cy="8" r="6" fill="#fcd34d" />
          {/* Dress */}
          <path d="M14 16 L22 16 L27 42 L9 42 Z" fill="#059669" />
          {/* Legs */}
          <line x1="14" y1="42" x2="14" y2="60" stroke="#fcd34d" strokeWidth="3" />
          <line x1="22" y1="42" x2="22" y2="60" stroke="#fcd34d" strokeWidth="3" />
        </g>

        {/* Percentage +% Symbol */}
        <text
          x="235"
          y="45"
          fill="#38b6ff"
          fontSize="24"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          +%
        </text>
      </svg>
    </div>
  );
}

// --- Distribution Illustration (matching Image 2) ---
export function DistributionGraphic({ className = "h-32 sm:h-40 md:h-44" }) {
  return (
    <div className={`relative w-full ${className} flex items-center justify-center select-none`}>
      <svg viewBox="0 0 280 160" className="w-full h-full">
        {/* Ascending Blue Arrow Bars on left */}
        <g transform="translate(25, 45)">
          {/* Bar 1 */}
          <rect x="0" y="65" width="12" height="35" rx="3" fill="#2563eb" />
          <polygon points="-3,65 6,52 15,65" fill="#2563eb" />

          {/* Bar 2 */}
          <rect x="22" y="45" width="12" height="55" rx="3" fill="#1d4ed8" />
          <polygon points="19,45 28,32 37,45" fill="#1d4ed8" />

          {/* Bar 3 */}
          <rect x="44" y="25" width="12" height="75" rx="3" fill="#1e40af" />
          <polygon points="41,25 50,12 59,25" fill="#1e40af" />

          {/* Bar 4 */}
          <rect x="66" y="5" width="12" height="95" rx="3" fill="#1e3a8a" />
          <polygon points="63,5 72,-8 81,5" fill="#1e3a8a" />
        </g>

        {/* Money Bag Mascot Character on right */}
        <g transform="translate(160, 30)">
          {/* Gold coins popping from top */}
          <circle cx="28" cy="10" r="8" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
          <circle cx="44" cy="14" r="7" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="6" fill="#fcd34d" stroke="#d97706" strokeWidth="1.5" />

          {/* Bag neck tie ribbon */}
          <polygon points="26,20 42,20 48,27 20,27" fill="#60a5fa" stroke="#2563eb" strokeWidth="1" />

          {/* Main Bag Body */}
          <path
            d="M10,48 C5,85 15,100 34,100 C53,100 63,85 58,48 C55,30 45,28 34,28 C23,28 13,30 10,48 Z"
            fill="#dbeafe"
            stroke="#3b82f6"
            strokeWidth="2.5"
          />

          {/* Glasses */}
          <circle cx="26" cy="52" r="7" fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
          <circle cx="42" cy="52" r="7" fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
          <line x1="33" y1="52" x2="35" y2="52" stroke="#1e3a8a" strokeWidth="2" />
          {/* Eyes behind glasses */}
          <circle cx="27" cy="52" r="2.5" fill="#1e3a8a" />
          <circle cx="43" cy="52" r="2.5" fill="#1e3a8a" />

          {/* Smiling mouth */}
          <path d="M30,64 Q34,70 38,64" stroke="#1e3a8a" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Rupee watermark on bag belly */}
          <text x="34" y="88" textAnchor="middle" fill="#93c5fd" fontSize="16" fontWeight="bold">₹</text>

          {/* Mascot Hands gesturing / waving */}
          {/* Left hand */}
          <path d="M12,65 Q-2,60 2,75" stroke="#1e3a8a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="1" cy="74" r="3.5" fill="#60a5fa" />
          {/* Right hand waving */}
          <path d="M56,65 Q70,55 68,45" stroke="#1e3a8a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="68" cy="45" r="3.5" fill="#60a5fa" />

          {/* Navy feet / base */}
          <ellipse cx="26" cy="103" rx="7" ry="4" fill="#1e293b" />
          <ellipse cx="42" cy="103" rx="7" ry="4" fill="#1e293b" />
        </g>
      </svg>
    </div>
  );
}

// --- Subsidiaries Outline Illustrations (matching Image 3) ---

// 1. iServeU: Hand holding money pouch with Rupee symbol
export function IServeUIcon({ size = 110, color = "#2c2668" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hand holding money pouch */}
      {/* Money Pouch */}
      <g transform="translate(10, 0)">
        {/* Tied pouch top ruffle */}
        <path d="M42 34 C38 27, 43 24, 48 24 C53 24, 58 27, 54 34 Z" stroke={color} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        {/* Tie string */}
        <ellipse cx="48" cy="34" rx="8" ry="3" stroke={color} strokeWidth="2" fill="none" />
        {/* Pouch body */}
        <path
          d="M38 36 C28 42, 28 58, 38 64 C43 67, 53 67, 58 64 C68 58, 68 42, 58 36 Z"
          stroke={color}
          strokeWidth="2.5"
          fill="none"
        />
        {/* Rupee symbol on pouch */}
        <text
          x="48"
          y="56"
          textAnchor="middle"
          fill={color}
          fontSize="18"
          fontWeight="bold"
          fontFamily="sans-serif"
        >
          ₹
        </text>
      </g>

      {/* Hand supporting from underneath */}
      <path
        d="M22 65 L36 65 C40 65, 45 68, 55 68 L68 63 C72 61, 74 64, 71 67 L58 75 C52 79, 44 79, 38 75 L22 75 Z"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M22 65 L18 70 L22 75" stroke={color} strokeWidth="2.5" fill="none" />
      {/* Wrist sleeve */}
      <line x1="18" y1="62" x2="18" y2="78" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

// 2. Moneyfront: Piggy bank with Rupee coin dropping in
export function MoneyfrontIcon({ size = 110, color = "#2c2668" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Dropping Rupee Coin */}
      <circle cx="50" cy="22" r="9" stroke={color} strokeWidth="2" fill="none" />
      <text
        x="50"
        y="26"
        textAnchor="middle"
        fill={color}
        fontSize="10"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        ₹
      </text>

      {/* Piggy Bank Body */}
      {/* Coin slot */}
      <line x1="44" y1="36" x2="56" y2="36" stroke={color} strokeWidth="2.5" strokeLinecap="round" />

      {/* Pig Outline */}
      <path
        d="M40 36 C30 38, 22 46, 22 58 C22 68, 30 76, 42 76 
           L44 82 L49 82 L49 76 
           L62 76 L62 82 L67 82 L67 76 
           C75 75, 80 68, 80 60 
           L84 60 C86 60, 87 58, 86 56 L83 54 
           C81 44, 74 38, 66 36 
           L68 30 L62 33 Z"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Snout detail */}
      <ellipse cx="82" cy="57" rx="1.5" ry="2.5" stroke={color} strokeWidth="1.5" />

      {/* Eye */}
      <circle cx="70" cy="48" r="2.5" fill={color} />

      {/* Curly Tail */}
      <path d="M22 55 C16 53, 14 58, 17 61 C19 63, 21 60, 19 57" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// 3. Niyogin AI: Circular AI radar/chip badge
export function NiyoginAIIcon({ size = 110, color = "#2c2668" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer broken circular rings / radar tech lines */}
      <circle cx="50" cy="50" r="38" stroke={color} strokeWidth="1.8" strokeDasharray="18 8 30 8" />
      <circle cx="50" cy="50" r="32" stroke={color} strokeWidth="2" strokeDasharray="12 6 24 6 8 6" />
      <circle cx="50" cy="50" r="26" stroke={color} strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Small tech notches / radar blips */}
      <circle cx="50" cy="12" r="2" fill={color} />
      <circle cx="88" cy="50" r="2" fill={color} />
      <circle cx="50" cy="88" r="2" fill={color} />
      <circle cx="12" cy="50" r="2" fill={color} />

      {/* Inner AI typography */}
      <text
        x="50"
        y="58"
        textAnchor="middle"
        fill={color}
        fontSize="24"
        fontWeight="bold"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        AI
      </text>
    </svg>
  );
}

// --- PARTNERS LOGOS (Image 5) ---

// 1. Khatabook
export function KhatabookLogo() {
  return (
    <div className="flex items-center gap-3">
      {/* Red book icon */}
      <div className="w-10 h-10 bg-[#e52f36] rounded-md flex items-center justify-center shadow-sm relative overflow-hidden">
        <div className="w-2.5 h-6 border-r-2 border-white/60 mr-4" />
        <div className="w-3 h-4 bg-white/20 rounded-sm" />
      </div>
      <div className="flex flex-col">
        <div className="flex items-center">
          <span className="text-2xl font-black text-[#e52f36] tracking-tight">Khatabook</span>
          <span className="text-[10px] text-[#e52f36] font-bold align-top ml-0.5">®</span>
        </div>
        <span className="text-[10px] text-[#e52f36] font-medium tracking-wide -mt-1">Business hua Easy</span>
      </div>
    </div>
  );
}

// 2. Meesho
export function MeeshoLogo() {
  return (
    <div className="flex items-center gap-2.5">
      {/* Purple squircle with white 'm' */}
      <div className="w-12 h-12 bg-[#570054] rounded-2xl flex items-center justify-center shadow-sm">
        <span className="text-white text-3xl font-extrabold font-sans leading-none -mt-1">m</span>
      </div>
      <span className="text-2xl font-bold text-[#570054] tracking-tight lowercase">meesho</span>
    </div>
  );
}

// 3. NIRA
export function NiraLogo() {
  return (
    <div className="flex items-center gap-2">
      {/* Red geometric diamond chevron icon */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <polygon points="12,2 22,12 18,12 12,6 6,12 2,12" fill="#ef4444" />
        <polygon points="12,10 18,16 14,16 12,14 10,16 6,16" fill="#ef4444" />
      </svg>
      <span className="text-2xl font-extrabold text-[#1e293b] tracking-widest font-sans">NIRA</span>
    </div>
  );
}

// 4. Profectus Capital
export function ProfectusCapitalLogo() {
  return (
    <div className="flex items-center gap-2.5">
      {/* Yellow square with red dash */}
      <div className="w-6 h-6 bg-[#facc15] flex items-end justify-start p-0.5">
        <div className="w-2.5 h-1.5 bg-[#dc2626]" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-black text-[#0f172a] tracking-wider uppercase font-sans">PROFECTUS</span>
        <div className="flex items-center gap-1">
          <div className="w-2 h-1 bg-[#dc2626]" />
          <span className="text-xs font-bold text-[#dc2626] tracking-widest uppercase font-sans">CAPITAL</span>
        </div>
      </div>
    </div>
  );
}

// 5. Lendingkart
export function LendingkartLogo() {
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline">
        <span className="text-xl font-black text-[#0b1f48] tracking-tight uppercase font-sans">LENDINGKA</span>
        <span className="text-xl font-black text-[#f97316] font-sans">₹</span>
        <span className="text-xl font-black text-[#0b1f48] tracking-tight uppercase font-sans">T</span>
      </div>
      <span className="text-[9px] text-[#f97316] font-semibold tracking-normal -mt-0.5">
        Simplifying MSME Finance
      </span>
    </div>
  );
}

// 6. L&T Finance (matching Image 4)
export function LTFinanceLogo() {
  return (
    <div className="bg-[#ffcc00] px-3.5 py-1.5 rounded-sm flex items-center gap-2 shadow-xs border border-[#e0aa00]">
      {/* Circle L&T Monogram */}
      <div className="w-5 h-5 rounded-full border-[1.5px] border-black flex items-center justify-center font-serif font-black text-[10px] text-black">
        L&T
      </div>
      <div className="flex flex-col">
        <span className="text-[13px] font-bold text-black tracking-tight leading-tight">
          L&T Finance
        </span>
        <div className="w-full h-[2px] bg-[#0074c8] mt-0.5" />
      </div>
    </div>
  );
}

// 7. efl (Electronica Finance Limited - matching Image 4)
export function EflLogo() {
  return (
    <div className="flex items-center gap-1.5">
      {/* Infinity gradient ribbon symbol */}
      <svg width="34" height="24" viewBox="0 0 34 24" fill="none">
        <path
          d="M7 17C3.5 17 2 14.5 2 12C2 9.5 3.5 7 7 7C11.5 7 15.5 17 20 17C23.5 17 26 14.5 26 12C26 9.5 23.5 7 20 7C15.5 7 11.5 17 7 17Z"
          stroke="url(#efl-gradient)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="efl-gradient" x1="2" y1="12" x2="26" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e83e8c" />
            <stop offset="0.5" stopColor="#fd7e14" />
            <stop offset="1" stopColor="#0074c8" />
          </linearGradient>
        </defs>
      </svg>
      <span className="text-[26px] font-extrabold text-[#11234c] tracking-tight lowercase font-sans">
        efl
      </span>
    </div>
  );
}

// --- NEWS MEDIA LOGOS (Image 5) ---

// 1. The Economic Times (Original image from public/images)
export function EconomicTimesLogo() {
  return (
    <img
      src="/images/economics_times_logo.png"
      alt="The Economic Times"
      className="h-10 sm:h-12 w-auto object-contain rounded-xs shadow-xs border border-slate-100"
    />
  );
}

// 2. The SME Times (Original image from public/images)
export function SmeTimesLogo() {
  return (
    <img
      src="/images/SME_logo.png"
      alt="The SME Times"
      className="h-10 sm:h-12 w-auto object-contain"
    />
  );
}

// 3. The Hindu (Original image from public/images)
export function TheHinduLogo() {
  return (
    <img
      src="/images/hindhu_logo.jpg"
      alt="The Hindu"
      className="h-14 sm:h-16 w-auto object-contain"
    />
  );
}

// --- NIYOGIN FEED ILLUSTRATION (Matching Image 1 & 2) ---
export function NiyoginFeedGraphic() {
  return (
    <div className="relative w-full max-w-2xl h-[340px] sm:h-[400px] flex items-center justify-center select-none overflow-visible">
      <svg
        viewBox="0 0 700 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Radial Gradient for Glowing Center Circle */}
          <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff8f0" />
            <stop offset="65%" stopColor="#ffeed9" />
            <stop offset="100%" stopColor="#fed7aa" stopOpacity="0.8" />
          </radialGradient>

          {/* Gold Coin Gradient */}
          <linearGradient id="goldCoin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>

          {/* Upward Blue Arrow Ribbon Gradient */}
          <linearGradient id="blueArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0074c8" />
            <stop offset="60%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
        </defs>

        {/* Floating Coin 1 (Top Left) */}
        <g transform="translate(40, 40)" className="animate-coin-1">
          <circle cx="20" cy="20" r="18" fill="url(#goldCoin)" stroke="#ca8a04" strokeWidth="2" />
          <circle cx="20" cy="20" r="14" stroke="#fef9c3" strokeWidth="1" strokeDasharray="2 2" fill="none" />
          <text x="20" y="27" textAnchor="middle" fill="#854d0e" fontSize="20" fontWeight="bold">₹</text>
        </g>

        {/* Floating Coin 2 (Mid Left) */}
        <g transform="translate(240, 210)" className="animate-coin-2">
          <circle cx="24" cy="24" r="22" fill="url(#goldCoin)" stroke="#ca8a04" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="18" stroke="#fef9c3" strokeWidth="1.5" strokeDasharray="2 3" fill="none" />
          <text x="24" y="32" textAnchor="middle" fill="#854d0e" fontSize="24" fontWeight="bold">₹</text>
        </g>

        {/* Large Glowing Sun / Orb (Behind Businessman & Arrow) */}
        <circle cx="460" cy="200" r="145" fill="url(#orbGlow)" />
        <circle cx="460" cy="200" r="145" stroke="#fed7aa" strokeWidth="3" opacity="0.6" />

        {/* Big Blue Swooping Wave into Upward Arrow */}
        <path
          d="M 40,360 C 200,340 320,380 430,300 C 530,230 580,140 660,10"
          stroke="url(#blueArrowGrad)"
          strokeWidth="110"
          strokeLinecap="round"
          fill="none"
        />

        {/* White Arrowhead pointing Up-Right */}
        <g transform="translate(560, 40) rotate(52)">
          <polygon points="0,0 50,75 25,70 25,120 -25,120 -25,70 -50,75" fill="#ffffff" />
        </g>

        {/* Looping Red Ribbon Trail wrapping through */}
        <path
          d="M 310,270 C 260,280 340,380 410,280 C 440,240 380,180 355,220 C 330,260 400,320 540,290"
          stroke="#e11d48"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />

        {/* Small Coin inside ribbon loop */}
        <g transform="translate(370, 220)" className="animate-coin-3">
          <circle cx="10" cy="10" r="10" fill="url(#goldCoin)" stroke="#ca8a04" strokeWidth="1.5" />
          <text x="10" y="14" textAnchor="middle" fill="#854d0e" fontSize="11" fontWeight="bold">₹</text>
        </g>

        {/* Dotted Trail along arrow curve */}
        <path
          d="M 400,325 Q 520,290 600,140"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeDasharray="4 6"
          fill="none"
        />
        <circle cx="430" cy="320" r="3" fill="#ffffff" />
        <circle cx="480" cy="308" r="3" fill="#ffffff" />
        <circle cx="530" cy="275" r="3" fill="#ffffff" />
        <circle cx="570" cy="220" r="3" fill="#ffffff" />

        {/* Skateboard & Businessman Figure */}
        <g transform="translate(390, 105) rotate(-16)">
          <motion.g
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          >
            {/* Skateboard Deck */}
            <rect x="0" y="145" width="165" height="15" rx="7" fill="#1e293b" />
            <rect x="5" y="143" width="155" height="4" rx="2" fill="#cbd5e1" />
            {/* Wheels */}
            <circle cx="35" cy="164" r="8" fill="#0f172a" />
            <circle cx="35" cy="164" r="3" fill="#64748b" />
            <circle cx="130" cy="164" r="8" fill="#0f172a" />
            <circle cx="130" cy="164" r="3" fill="#64748b" />

            {/* Legs & Trousers (Wide stance) */}
            {/* Left leg */}
            <path d="M 45,145 L 60,85 L 85,85" stroke="#0f172a" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Right leg */}
            <path d="M 120,145 L 98,85 L 80,85" stroke="#0f172a" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />

            {/* White Torso / Shirt */}
            <path d="M 68,85 L 72,25 L 98,25 L 96,85 Z" fill="#ffffff" />

            {/* Flying White Papers trailing behind Briefcase */}
            <rect x="-4" y="38" width="13" height="17" rx="2" fill="#ffffff" opacity="0.9" transform="rotate(-15)" />
            <rect x="-18" y="30" width="13" height="17" rx="2" fill="#ffffff" opacity="0.85" transform="rotate(20)" />

            {/* Red Briefcase in Right Hand */}
            <g transform="translate(10, 50)">
              <rect x="0" y="0" width="34" height="26" rx="4" fill="#b91c1c" />
              <rect x="12" y="-5" width="10" height="6" rx="2" stroke="#7f1d1d" strokeWidth="2" fill="none" />
              <rect x="15" y="11" width="4" height="4" rx="1" fill="#facc15" />
            </g>

            {/* Right Arm holding briefcase */}
            <path d="M 72,30 L 40,45 L 26,55" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Right hand (skin-tone) */}
            <circle cx="26" cy="55" r="4.5" fill="#e5a87b" />

            {/* Left Arm outstretched balancing */}
            <path d="M 98,30 L 140,35 L 165,30" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Left hand (skin-tone) */}
            <circle cx="167" cy="30" r="4.5" fill="#e5a87b" />

            {/* Neck (skin-tone connecting to collar) */}
            <rect x="80" y="16" width="10" height="12" rx="3" fill="#e5a87b" />

            {/* White Shirt Collar */}
            <polygon points="73,26 97,26 85,35" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />

            {/* Dark Navy Tie blowing backwards */}
            <path d="M 85,27 C 82,34 72,40 54,38" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" fill="none" />

            {/* Head (proper skin-tone and proportions) */}
            <circle cx="85" cy="14" r="9" fill="#e5a87b" />

            {/* Dark Styled Hair */}
            <path d="M 76,14 C 76,6 82,4 90,5 C 95,6 96,11 96,15 C 93,12 88,11 84,12 C 80,13 77,14 76,14 Z" fill="#1e293b" />
          </motion.g>
        </g>

        {/* Large Floating Coin 4 (Right) */}
        <g transform="translate(540, 120)">
          <circle cx="28" cy="28" r="26" fill="url(#goldCoin)" stroke="#ca8a04" strokeWidth="2.5" />
          <circle cx="28" cy="28" r="21" stroke="#fef9c3" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
          <text x="28" y="38" textAnchor="middle" fill="#854d0e" fontSize="28" fontWeight="bold">₹</text>
        </g>

        {/* Small Floating Coin 5 (Bottom Right) */}
        <g transform="translate(540, 245)">
          <circle cx="16" cy="16" r="15" fill="url(#goldCoin)" stroke="#ca8a04" strokeWidth="2" />
          <text x="16" y="22" textAnchor="middle" fill="#854d0e" fontSize="16" fontWeight="bold">₹</text>
        </g>
      </svg>
    </div>
  );
}

// --- FOOTER DIAGONAL CYAN WAVE GRAPHIC (Matching Image 3) ---
export function FooterDiagonalWave({ className = "" }) {
  // Beautiful vector lines swooping diagonally from bottom-left to upper-right across footer
  const lines = Array.from({ length: 30 }, (_, i) => {
    const offset = i * 8;
    const yStart = 380 - offset * 1.5;
    const cp1x = 350 + offset * 7;
    const cp1y = 280 - offset * 4;
    const cp2x = 800 + offset * 8;
    const cp2y = 80 - offset * 2;
    const yEnd = 0 + offset * 4;
    return `M -50,${yStart} C ${cp1x},${cp1y} ${cp2x},${cp2y} 1440,${yEnd}`;
  });

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1440 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        {lines.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="#0ea5e9"
            strokeWidth="1.1"
            strokeOpacity={0.25 + (i % 6) * 0.08}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              pathLength: { duration: 2.0, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.3, delay: i * 0.03 },
            }}
          />
        ))}
      </svg>
    </div>
  );
}

// --- SOCIAL MEDIA OUTLINE ICONS (Matching Image 3) ---

// Facebook [f]
export function FacebookSquareIcon() {
  return (
    <div className="w-8 h-8 rounded-lg border border-white/80 hover:border-[#38b6ff] flex items-center justify-center text-white hover:text-[#38b6ff] transition-colors cursor-pointer">
      <span className="text-sm font-bold font-serif leading-none">f</span>
    </div>
  );
}

// X [𝕏]
export function XTwitterIcon() {
  return (
    <div className="w-8 h-8 rounded-lg border border-white/80 hover:border-[#38b6ff] flex items-center justify-center text-white hover:text-[#38b6ff] transition-colors cursor-pointer">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    </div>
  );
}

// LinkedIn [in]
export function LinkedInSquareIcon() {
  return (
    <div className="w-8 h-8 rounded-lg border border-white/80 hover:border-[#38b6ff] flex items-center justify-center text-white hover:text-[#38b6ff] transition-colors cursor-pointer">
      <span className="text-xs font-bold leading-none">in</span>
    </div>
  );
}

// Instagram [IG]
export function InstagramSquareIcon() {
  return (
    <div className="w-8 h-8 rounded-lg border border-white/80 hover:border-[#38b6ff] flex items-center justify-center text-white hover:text-[#38b6ff] transition-colors cursor-pointer">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    </div>
  );
}

// YouTube [YT]
export function YouTubeSquareIcon() {
  return (
    <div className="w-8 h-8 rounded-lg border border-white/80 hover:border-[#38b6ff] flex items-center justify-center text-white hover:text-[#38b6ff] transition-colors cursor-pointer">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    </div>
  );
}
