import React from 'react';
import { motion } from 'framer-motion';

interface LilySvgProps {
  size?: number;
  className?: string;
  petalColor?: string;
  innerColor?: string;
  spin?: boolean;
}

export const LilySvg: React.FC<LilySvgProps> = ({
  size = 64,
  className = '',
  petalColor = '#ffffff',
  innerColor = '#fb7185',
  spin = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    className={`${spin ? 'animate-spin-lily' : ''} ${className}`}
  >
    {/* 6 Graceful White Lily Petals */}
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <g key={deg} transform={`translate(60 60) rotate(${deg})`}>
        <path
          d="M0 0 C-14 -16, -15 -42, 0 -54 C15 -42, 14 -16, 0 0 Z"
          fill={petalColor}
          stroke="#e9d5ff"
          strokeWidth="1.2"
          opacity="0.96"
        />
        <path
          d="M0 -6 L0 -36"
          stroke={innerColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>
    ))}
    {/* Stamens */}
    {[30, 90, 150, 210, 270, 330].map((deg) => (
      <g key={`stamen-${deg}`} transform={`translate(60 60) rotate(${deg})`}>
        <line x1="0" y1="0" x2="0" y2="-20" stroke="#fde047" strokeWidth="1.4" />
        <circle cx="0" cy="-21" r="2.2" fill="#f59e0b" />
      </g>
    ))}
    <circle cx="60" cy="60" r="7" fill="#fef08a" />
  </svg>
);

export const RoseSvg: React.FC<{
  size?: number;
  petalColor?: string;
  innerColor?: string;
  className?: string;
}> = ({
  size = 56,
  petalColor = '#fb7185',
  innerColor = '#be123c',
  className = '',
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
    <circle cx="50" cy="50" r="34" fill={petalColor} opacity="0.9" />
    {[0, 72, 144, 216, 288].map((deg) => (
      <ellipse
        key={deg}
        cx="50"
        cy="26"
        rx="20"
        ry="15"
        transform={`rotate(${deg} 50 50)`}
        fill={petalColor}
        stroke="#ffe4e6"
        strokeWidth="1.2"
      />
    ))}
    <circle cx="50" cy="50" r="21" fill="#f43f5e" />
    <path
      d="M50 37 C58 37, 63 44, 60 52 C57 59, 44 60, 40 53 C36 46, 42 40, 49 41 C54 42, 55 48, 50 51"
      stroke={innerColor}
      strokeWidth="2.6"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export type CatMood = 'idle' | 'happy' | 'purr' | 'annoyed';

interface CosmicCatProps {
  onPet?: () => void;
  size?: number;
  bubbleText?: string | null;
  mood?: CatMood;
}

export const CosmicCatSvg: React.FC<CosmicCatProps> = ({
  onPet,
  size = 150,
  bubbleText,
  mood = 'idle',
}) => {
  const isAnnoyed = mood === 'annoyed';
  const isHappy = mood === 'happy' || mood === 'purr';

  return (
    <div className="relative inline-flex flex-col items-center">
      {bubbleText && (
        <motion.div
          key={bubbleText}
          initial={{ opacity: 0, y: 10, scale: 0.85 }}
          animate={{ opacity: 1, y: -4, scale: 1 }}
          className={`mb-1 rounded-full px-3.5 py-1 text-xs font-semibold shadow-lg ${
            isAnnoyed
              ? 'bg-rose-500 text-white'
              : 'bg-purple-200 text-purple-950'
          }`}
        >
          {bubbleText}
        </motion.div>
      )}
      <motion.button
        type="button"
        onClick={onPet}
        whileHover={{ scale: 1.07, rotate: isAnnoyed ? 3 : -2 }}
        whileTap={{ scale: 0.94 }}
        animate={isAnnoyed ? { x: [0, -4, 4, -3, 3, 0] } : { x: 0 }}
        transition={{ duration: 0.35 }}
        className="group relative cursor-pointer focus:outline-none"
        title="Tap the kitty!"
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 180 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_12px_28px_rgba(192,132,252,0.34)]"
        >
          <circle cx="90" cy="94" r="64" fill="url(#catAura)" opacity="0.45" />

          {/* Wagging / Swishing Tail */}
          <motion.path
            d="M126 128 C156 122, 162 92, 144 82"
            stroke="#e9d5ff"
            strokeWidth="12"
            strokeLinecap="round"
            animate={{
              d: isAnnoyed
                ? [
                    'M126 128 C160 112, 168 85, 138 72',
                    'M126 128 C152 140, 166 116, 152 94',
                    'M126 128 C160 112, 168 85, 138 72',
                  ]
                : [
                    'M126 128 C156 122, 162 92, 144 82',
                    'M126 128 C158 134, 166 105, 148 92',
                    'M126 128 C156 122, 162 92, 144 82',
                  ],
            }}
            transition={{ duration: isAnnoyed ? 0.9 : 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Body */}
          <ellipse cx="90" cy="118" rx="38" ry="34" fill="#faf5ff" />
          {/* Lavender Collar */}
          <path d="M62 94 Q90 107 118 94 Q112 106 90 108 Q68 106 62 94Z" fill="#a855f7" />
          <circle cx="90" cy="106" r="5" fill="#fde047" />

          {/* Head */}
          <circle cx="90" cy="70" r="32" fill="#faf5ff" />
          {/* Left Ear (flattens slightly if annoyed) */}
          <motion.g
            animate={{ rotate: isAnnoyed ? -18 : 0 }}
            style={{ transformOrigin: '68px 46px' }}
          >
            <path d="M61 54 L54 24 L80 43 Z" fill="#faf5ff" />
            <path d="M63 50 L59 31 L75 43 Z" fill="#f5d0fe" />
          </motion.g>
          {/* Right Ear */}
          <motion.g
            animate={{ rotate: isAnnoyed ? 18 : 0 }}
            style={{ transformOrigin: '112px 46px' }}
          >
            <path d="M119 54 L126 24 L100 43 Z" fill="#faf5ff" />
            <path d="M117 50 L121 31 L105 43 Z" fill="#f5d0fe" />
          </motion.g>

          {/* Forehead Star */}
          <path
            d="M90 48 L92 52 L96 53 L92 55 L90 59 L88 55 L84 53 L88 52 Z"
            fill={isAnnoyed ? '#f43f5e' : '#c084fc'}
          />

          {/* Eyes based on mood */}
          {isAnnoyed ? (
            <g>
              {/* Playful Angry Eyebrows & Slanted Eyes */}
              <path d="M69 61 L82 66" stroke="#3b0764" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M111 61 L98 66" stroke="#3b0764" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="77" cy="69" r="4.2" fill="#3b0764" />
              <circle cx="103" cy="69" r="4.2" fill="#3b0764" />
              <text x="128" y="45" fontSize="16">💢</text>
            </g>
          ) : isHappy ? (
            <g>
              {/* Happy curved purr eyes */}
              <path d="M71 69 Q77 62 83 69" stroke="#3b0764" strokeWidth="2.6" strokeLinecap="round" fill="none" />
              <path d="M97 69 Q103 62 109 69" stroke="#3b0764" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            <motion.g
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.45, 0.48, 0.52, 1] }}
              style={{ transformOrigin: '90px 68px' }}
            >
              <circle cx="77" cy="68" r="4.8" fill="#2e1065" />
              <circle cx="75.5" cy="66.5" r="1.6" fill="#ffffff" />
              <circle cx="103" cy="68" r="4.8" fill="#2e1065" />
              <circle cx="101.5" cy="66.5" r="1.6" fill="#ffffff" />
            </motion.g>
          )}

          {/* Blush */}
          <ellipse cx="68" cy="76" rx="5.5" ry="3" fill={isAnnoyed ? '#fb7185' : '#e879f9'} opacity="0.55" />
          <ellipse cx="112" cy="76" rx="5.5" ry="3" fill={isAnnoyed ? '#fb7185' : '#e879f9'} opacity="0.55" />

          {/* Nose & Mouth */}
          <polygon points="87,74 93,74 90,77" fill="#ec4899" />
          {isAnnoyed ? (
            <path d="M83 82 Q90 77 97 82" stroke="#3b0764" strokeWidth="2" strokeLinecap="round" fill="none" />
          ) : (
            <path d="M84 79 Q87 83 90 78 Q93 83 96 79" stroke="#3b0764" strokeWidth="2" strokeLinecap="round" fill="none" />
          )}

          {/* Whiskers */}
          <path d="M52 70 L66 72 M50 77 L66 76" stroke="#c4b5fd" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M128 70 L114 72 M130 77 L114 76" stroke="#c4b5fd" strokeWidth="1.6" strokeLinecap="round" />

          {/* Paws */}
          <ellipse cx="74" cy="144" rx="10" ry="7" fill="#ffffff" />
          <ellipse cx="106" cy="144" rx="10" ry="7" fill="#ffffff" />

          <defs>
            <radialGradient id="catAura" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#7e22ce" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </motion.button>
    </div>
  );
};

interface PlaceholderArtProps {
  motif: 'cat' | 'rain' | 'guitar' | 'space' | 'flowers' | 'star' | 'icecream' | 'scooter';
  label: string;
}

export const PhotoPlaceholderArtwork: React.FC<PlaceholderArtProps> = ({
  motif,
  label,
}) => {
  const palettes: Record<
    PlaceholderArtProps['motif'],
    { bg: string; accent: string; emoji: string; title: string }
  > = {
    flowers: {
      bg: 'from-purple-950 via-fuchsia-900/75 to-violet-900/70',
      accent: '#e9d5ff',
      emoji: '💐',
      title: 'Purple Lilies & Smiles',
    },
    rain: {
      bg: 'from-slate-900 via-indigo-950 to-purple-950',
      accent: '#93c5fd',
      emoji: '🌧️',
      title: 'Rainy Day Vibes',
    },
    guitar: {
      bg: 'from-purple-950 via-violet-900/75 to-rose-950',
      accent: '#fcd34d',
      emoji: '🎸',
      title: 'Acoustic Melodies',
    },
    cat: {
      bg: 'from-violet-950 via-purple-900/80 to-fuchsia-950',
      accent: '#e9d5ff',
      emoji: '🐱',
      title: 'Cozy Kitty Vibes',
    },
    space: {
      bg: 'from-indigo-950 via-purple-950 to-slate-950',
      accent: '#c4b5fd',
      emoji: '🌙',
      title: 'Starlight & Moon',
    },
    star: {
      bg: 'from-fuchsia-950 via-purple-900/70 to-indigo-950',
      accent: '#f5d0fe',
      emoji: '💜',
      title: 'Me & Hini Forever',
    },
    icecream: {
      bg: 'from-pink-950 via-purple-900/75 to-indigo-950',
      accent: '#fbcfe8',
      emoji: '🍦',
      title: 'Sweet Ice Cream Date',
    },
    scooter: {
      bg: 'from-indigo-950 via-violet-900/80 to-purple-950',
      accent: '#a5b4fc',
      emoji: '🛵',
      title: 'Scooter Road Trip',
    },
  };

  const p = palettes[motif];

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${p.bg} p-4 text-center`}
    >
      <div
        className="absolute -top-6 -right-6 h-28 w-28 rounded-full opacity-25 blur-xl"
        style={{ backgroundColor: p.accent }}
      />
      <div
        className="absolute -bottom-8 -left-6 h-24 w-24 rounded-full opacity-20 blur-xl"
        style={{ backgroundColor: p.accent }}
      />

      <span className="mb-2 text-5xl drop-shadow-md">{p.emoji}</span>
      <p className="font-serif-display text-lg font-semibold text-white/95">
        {p.title}
      </p>
      <span className="mt-2 rounded-full border border-white/20 bg-black/35 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-purple-100/85 backdrop-blur-sm">
        {label}
      </span>
    </div>
  );
};
