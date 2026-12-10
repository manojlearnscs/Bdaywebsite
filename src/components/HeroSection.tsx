import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { birthdayConfig } from '../data/birthdayConfig';
import { LilySvg, RoseSvg } from './CuteIllustrations';
import { soundEngine } from '../utils/soundEngine';

interface HeroSectionProps {
  onScrollTo: (id: string) => void;
  entranceDone: boolean;
}

const SPARKLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${((i * 29 + 7) % 92) + 4}%`,
  top: `${((i * 41 + 11) % 86) + 6}%`,
  size: i % 3 === 0 ? 18 : i % 2 === 0 ? 13 : 10,
  delay: (i % 6) * 0.45,
  duration: 2.6 + (i % 4) * 0.7,
}));

const DRIFTING_PETALS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 8.5 + 3) % 95}%`,
  delay: i * 0.7,
  duration: 8 + (i % 4) * 2.2,
  isRose: i % 3 === 0,
}));

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollTo,
  entranceDone,
}) => {
  const [kittyBubble, setKittyBubble] = useState<string | null>(null);
  const [showHeart, setShowHeart] = useState<boolean>(true);

  useEffect(() => {
    if (!entranceDone) return;
    setShowHeart(true);
    const timer = window.setTimeout(() => {
      setShowHeart(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [entranceDone]);

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#f8f1ff] via-[#efe0ff] to-[#e5cffd] px-4 py-24 text-center"
    >
      {/* Moving Glowing Aurora & Bokeh Orbs in Hero BG */}
      <motion.div
        animate={{
          x: [-30, 55, -30],
          y: [-20, 35, -20],
          scale: [1, 1.22, 1],
          opacity: [0.45, 0.72, 0.45],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-purple-300/60 blur-[110px]"
      />
      <motion.div
        animate={{
          x: [30, -60, 30],
          y: [20, -40, 20],
          scale: [1, 1.25, 1],
          opacity: [0.4, 0.68, 0.4],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-rose-300/55 blur-[110px]"
      />
      <motion.div
        animate={{
          scale: [0.95, 1.18, 0.95],
          opacity: [0.35, 0.62, 0.35],
        }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-fuchsia-200/65 via-white/60 to-amber-100/50 blur-[90px]"
      />

      {/* Twinkling Starlight Glints */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {SPARKLES.map((sp) => (
          <motion.span
            key={sp.id}
            style={{ left: sp.left, top: sp.top, fontSize: sp.size }}
            animate={{
              opacity: [0.15, 0.95, 0.15],
              scale: [0.7, 1.25, 0.7],
              rotate: [0, 45, 0],
            }}
            transition={{
              duration: sp.duration,
              delay: sp.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute text-[#a855f7]/60 drop-shadow-[0_0_8px_rgba(255,255,255,0.9)] select-none"
          >
            ✦
          </motion.span>
        ))}

        {/* Floating Little Gift Boxes, Birthday Cakes & Little Hearts */}
        {[
          { icon: '🎁', left: '6%', top: '38%', size: 'text-2xl', dur: 5.2, delay: 0.2 },
          { icon: '🎂', left: '91%', top: '40%', size: 'text-2xl', dur: 5.8, delay: 0.9 },
          { icon: '🎁', left: '25%', top: '82%', size: 'text-xl', dur: 4.8, delay: 0.5 },
          { icon: '🎂', left: '72%', top: '12%', size: 'text-xl', dur: 5.4, delay: 1.1 },
          { icon: '💜', left: '28%', top: '14%', size: 'text-lg', dur: 4.4, delay: 0.3 },
          { icon: '🩷', left: '76%', top: '80%', size: 'text-lg', dur: 4.9, delay: 0.7 },
          { icon: '❤️', left: '14%', top: '52%', size: 'text-sm', dur: 4.1, delay: 1.3 },
          { icon: '💜', left: '84%', top: '56%', size: 'text-sm', dur: 4.6, delay: 0.4 },
        ].map((item, idx) => (
          <motion.span
            key={`hero-charm-${idx}`}
            style={{ left: item.left, top: item.top }}
            animate={{
              y: [0, -14, 0],
              rotate: [-6, 6, -6],
              opacity: [0.45, 0.85, 0.45],
            }}
            transition={{
              duration: item.dur,
              delay: item.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute select-none drop-shadow-sm ${item.size}`}
          >
            {item.icon}
          </motion.span>
        ))}
      </div>

      {/* Gently Falling White Lily & Rose Petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {DRIFTING_PETALS.map((p) => (
          <motion.div
            key={p.id}
            style={{ left: p.left }}
            initial={{ y: '-8vh', opacity: 0 }}
            animate={{
              y: ['-8vh', '108vh'],
              x: [0, p.id % 2 === 0 ? 35 : -35, 0],
              rotate: [0, 220],
              opacity: [0, 0.85, 0.85, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className={`absolute h-3 w-5 rounded-full shadow-sm ${
              p.isRose ? 'bg-rose-300/70' : 'bg-white/85'
            }`}
          />
        ))}
      </div>

      {/* TOP-LEFT: Floating Interactive Balloon */}
      <motion.button
        type="button"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          soundEngine.playBalloonPop(1);
          confetti({
            particleCount: 45,
            spread: 65,
            origin: {
              x: (rect.left + rect.width / 2) / window.innerWidth,
              y: (rect.top + rect.height / 2) / window.innerHeight,
            },
            colors: ['#f43f5e', '#c084fc', '#fb7185', '#ffffff'],
          });
        }}
        animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.16 }}
        whileTap={{ scale: 0.9 }}
        className="absolute top-[14%] left-[10%] z-20 cursor-pointer text-4xl drop-shadow-md focus:outline-none sm:top-[16%] sm:left-[18%] sm:text-5xl"
        title="Tap balloon!"
      >
        🎈
      </motion.button>

      {/* TOP-RIGHT: Floating Glowing Crescent Moon */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [-6, 6, -6] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="pointer-events-none absolute top-[18%] right-[10%] z-20 text-4xl drop-shadow-[0_6px_22px_rgba(251,191,36,0.55)] sm:top-[20%] sm:right-[16%] sm:text-5xl"
      >
        🌙
      </motion.div>

      {/* BOTTOM-LEFT: Cute Interactive Kitty */}
      <motion.button
        type="button"
        onClick={() => {
          soundEngine.playCatMeow();
          setKittyBubble('Meow! Happy Birthday, Hini! 💜');
          window.setTimeout(() => setKittyBubble(null), 2200);
        }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.92 }}
        className="absolute bottom-[13%] left-[9%] z-20 flex cursor-pointer flex-col items-center focus:outline-none sm:bottom-[16%] sm:left-[19%]"
        title="Pet the kitty!"
      >
        {kittyBubble && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: -4 }}
            className="mb-1 whitespace-nowrap rounded-full bg-[#4a2b6e] px-3 py-1 text-[11px] font-semibold text-white shadow-md"
          >
            {kittyBubble}
          </motion.span>
        )}
        <span className="text-4xl drop-shadow-md sm:text-5xl">🐈</span>
      </motion.button>

      {/* BOTTOM-RIGHT: White Lily & Rose Cluster */}
      <motion.button
        type="button"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          soundEngine.playMagicChime(659.25);
          confetti({
            particleCount: 45,
            spread: 70,
            origin: {
              x: (rect.left + rect.width / 2) / window.innerWidth,
              y: (rect.top + rect.height / 2) / window.innerHeight,
            },
            colors: ['#ffffff', '#fb7185', '#e9d5ff', '#fda4af'],
          });
        }}
        animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        whileHover={{ scale: 1.15 }}
        className="absolute right-[8%] bottom-[13%] z-20 flex cursor-pointer items-center focus:outline-none sm:right-[15%] sm:bottom-[15%]"
        title="Bloom lilies & roses!"
      >
        <LilySvg size={54} spin />
        <RoseSvg size={38} className="-ml-4 mt-4" />
      </motion.button>

      {/* GLOWING RED HEART OUTLINE COVERING CENTER HERO (visible for 3s then fades out) */}
      <AnimatePresence>
        {entranceDone && showHeart && (
          <motion.div
            key="hero-red-heart"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: [1, 1.028, 1] }}
            exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.65, ease: 'easeOut' } }}
            transition={{
              opacity: { duration: 0.35 },
              scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="pointer-events-none absolute top-1/2 left-1/2 z-[5] -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 640 580"
              fill="none"
              className="h-[460px] w-[420px] drop-shadow-[0_0_24px_rgba(239,68,68,0.5)] sm:h-[640px] sm:w-[760px] md:h-[700px] md:w-[860px]"
            >
              <defs>
                <linearGradient id="heroHeartRed" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#dc2626" />
                </linearGradient>
              </defs>
              {/* Outer glowing red heart outline */}
              <motion.path
                d="M320 538 C295 516, 48 355, 48 182 C48 92, 118 32, 198 32 C258 32, 298 68, 320 108 C342 68, 382 32, 442 32 C522 32, 592 92, 592 182 C592 355, 345 516, 320 538 Z"
                stroke="url(#heroHeartRed)"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 1.15, ease: 'easeInOut' }}
              />
              {/* Subtle delicate inner red heart echo */}
              <path
                d="M320 520 C298 500, 66 346, 66 184 C66 104, 128 50, 200 50 C255 50, 294 84, 320 122 C346 84, 385 50, 440 50 C512 50, 574 104, 574 184 C574 346, 342 500, 320 520 Z"
                stroke="#ef4444"
                strokeWidth="1.3"
                strokeDasharray="6 8"
                opacity="0.4"
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CENTERED MINIMAL EDITORIAL HERO */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 mx-auto max-w-xl px-4 sm:max-w-2xl"
      >
        <p className="mb-4 text-[11px] font-semibold tracking-[0.28em] text-[#6d4c8f] uppercase sm:text-xs">
          A TINY UNIVERSE MADE JUST FOR YOU
        </p>

        <h1 className="font-serif-display text-5xl font-bold leading-[1.05] tracking-tight text-[#3d1e5f] drop-shadow-[0_4px_24px_rgba(255,255,255,0.85)] sm:text-7xl md:text-8xl">
          Happy Birthday,
          <span className="font-hini-glow mt-2 block bg-gradient-to-r from-[#b83280] via-[#d946ef] to-[#7e22ce] bg-clip-text text-5xl font-black tracking-wider text-transparent sm:text-7xl md:text-8xl">
            HINI!
          </span>
        </h1>

        <p className="mt-5 text-sm font-medium text-[#5c3e7d] sm:text-base">
          Today, the universe is celebrating you. ✨
        </p>

        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#6b4d8e]/90 sm:text-sm">
          {birthdayConfig.heroSubtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <motion.button
            type="button"
            onClick={() => onScrollTo('gallery')}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="cursor-pointer rounded-full bg-gradient-to-r from-[#7e56a8] to-[#684392] px-8 py-3.5 text-xs font-semibold tracking-wide text-white shadow-[0_12px_30px_rgba(104,67,146,0.35)] transition hover:shadow-[0_16px_38px_rgba(104,67,146,0.48)] sm:text-sm"
          >
            Begin your little adventure ↓
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};
