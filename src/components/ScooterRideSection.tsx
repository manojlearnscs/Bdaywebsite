import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Sparkles, Volume2 } from 'lucide-react';
import { MorphSection } from './MorphSection';
import { LilySvg } from './CuteIllustrations';
import { soundEngine } from '../utils/soundEngine';

interface ScooterRideSectionProps {
  rainEnabled: boolean;
  onToggleRain: () => void;
}

export const ScooterRideSection: React.FC<ScooterRideSectionProps> = ({
  rainEnabled,
  onToggleRain,
}) => {
  const [honkBubble, setHonkBubble] = useState(false);
  const [fastMode, setFastMode] = useState(false);

  const handleHonk = () => {
    soundEngine.playScooterHonk();
    setHonkBubble(true);
    window.setTimeout(() => setHonkBubble(false), 1200);
  };

  return (
    <MorphSection id="scooter" className="flex flex-col justify-center">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-indigo-200 uppercase">
          <CloudRain className="h-3.5 w-3.5" />
          <span>Slide 05 · Rainy Scooter Adventures</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          Riding Through the Rain &amp; Lilies 🛵
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-purple-100/80 sm:text-base">
          No destination in mind, just rainy roads, listening to songs, silly conversations, and good company.
        </p>
      </div>

      {/* Scrapbook Animated Cartoon Scene */}
      <div className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-purple-300/25 bg-gradient-to-b from-[#1e113d] via-[#2b1756] to-[#190e33] p-4 shadow-2xl sm:p-6">
        {/* Scene Viewport */}
        <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-purple-200/15 bg-gradient-to-b from-[#170c30] via-[#2b1854] to-[#1e123b] sm:h-[360px]">
          {/* Crescent Moon & Stars */}
          <div className="absolute top-6 right-10 h-14 w-14 rounded-full bg-purple-100/90 shadow-[0_0_40px_rgba(233,213,255,0.65)]" />
          <div className="absolute top-5 right-7 h-12 w-12 rounded-full bg-[#1a0d36]" />

          {/* Falling Cartoon Rain inside Scene */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 28 }).map((_, i) => (
              <motion.div
                key={`drop-${i}`}
                className="absolute w-[1.5px] rounded-full bg-gradient-to-b from-transparent via-purple-200/60 to-sky-200/80"
                style={{
                  left: `${(i * 19) % 100}%`,
                  height: `${18 + (i % 4) * 8}px`,
                }}
                animate={{ y: [-30, 380], x: [0, -18] }}
                transition={{
                  duration: (fastMode ? 0.55 : 0.9) + (i % 5) * 0.12,
                  repeat: Infinity,
                  delay: (i % 7) * 0.14,
                  ease: 'linear',
                }}
              />
            ))}
          </div>

          {/* Rolling Hills Silhouette */}
          <svg
            className="pointer-events-none absolute bottom-[88px] left-0 w-full"
            viewBox="0 0 800 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0 120 L0 65 Q130 15 280 68 T560 56 T800 72 L800 120 Z"
              fill="#351d68"
              opacity="0.7"
            />
          </svg>

          {/* Drifting Lilies Here and There */}
          {[0, 1, 2, 3, 4].map((idx) => (
            <motion.div
              key={`road-lily-${idx}`}
              className="pointer-events-none absolute"
              style={{ bottom: idx % 2 === 0 ? '94px' : '150px' }}
              animate={{
                x: ['105vw', '-120px'],
                rotate: [0, 360],
              }}
              transition={{
                duration: (fastMode ? 4.5 : 8) + idx * 1.1,
                repeat: Infinity,
                delay: idx * 1.4,
                ease: 'linear',
              }}
            >
              <LilySvg size={idx % 2 === 0 ? 44 : 32} />
            </motion.div>
          ))}

          {/* Roadside Lilies along the sidewalk */}
          <div className="pointer-events-none absolute bottom-[84px] left-0 right-0 flex justify-around px-4 opacity-90">
            <LilySvg size={38} />
            <LilySvg size={30} petalColor="#f5d0fe" />
            <LilySvg size={42} />
            <LilySvg size={32} petalColor="#e9d5ff" />
            <LilySvg size={38} />
          </div>

          {/* Asphalt Road */}
          <div className="absolute right-0 bottom-0 left-0 h-[92px] border-t-2 border-purple-300/30 bg-[#140a29]">
            {/* Moving dashed lane markers */}
            <motion.div
              className="mt-10 flex w-[200%] gap-12"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                duration: fastMode ? 0.7 : 1.5,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {Array.from({ length: 18 }).map((_, i) => (
                <div
                  key={i}
                  className="h-2 w-16 shrink-0 rounded-full bg-purple-200/45"
                />
              ))}
            </motion.div>
          </div>

          {/* Cartoon Scooter & Two Best Friends */}
          <motion.div
            className="absolute bottom-[46px] left-1/2 -translate-x-1/2"
            animate={{ y: [0, -4, 0, -2, 0] }}
            transition={{ duration: fastMode ? 0.45 : 0.85, repeat: Infinity }}
          >
            {honkBubble && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: -6 }}
                className="absolute -top-9 right-2 rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-purple-950 shadow-lg"
              >
                Beep Beep! 💜
              </motion.div>
            )}

            <svg
              width="270"
              height="165"
              viewBox="0 0 270 165"
              fill="none"
              className="drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
            >
              {/* Headlight Glow Beam */}
              <polygon
                points="222,86 270,66 270,116"
                fill="url(#headlight)"
                opacity="0.7"
              />

              {/* Flowing Scarf in the wind */}
              <motion.path
                d="M95 56 C70 50, 50 64, 30 52"
                stroke="#f472b6"
                strokeWidth="6"
                strokeLinecap="round"
                animate={{
                  d: [
                    'M95 56 C70 50, 50 64, 30 52',
                    'M95 56 C70 62, 50 48, 28 60',
                    'M95 56 C70 50, 50 64, 30 52',
                  ],
                }}
                transition={{ duration: 0.9, repeat: Infinity }}
              />

              {/* Back Rider (Hini) */}
              <g>
                {/* Body */}
                <rect x="86" y="48" width="28" height="38" rx="12" fill="#e9d5ff" />
                {/* Head */}
                <circle cx="100" cy="34" r="14" fill="#fde6d8" />
                {/* Hair */}
                <path d="M86 34 C86 16, 114 16, 114 34 L116 45 L84 45 Z" fill="#2e1065" />
                {/* Smiling Face */}
                <circle cx="105" cy="34" r="1.6" fill="#1e1b4b" />
                <path d="M102 39 Q105 42 108 39" stroke="#be185d" strokeWidth="1.6" fill="none" />
                {/* Cute Lily tucked in hair */}
                <circle cx="91" cy="24" r="4" fill="#d8b4fe" />
              </g>

              {/* Front Rider (Bestie Driving) */}
              <g>
                {/* Body */}
                <rect x="130" y="45" width="30" height="42" rx="13" fill="#a855f7" />
                {/* Head */}
                <circle cx="147" cy="30" r="14" fill="#fde6d8" />
                {/* Cute Helmet */}
                <path d="M132 30 C132 14, 162 14, 162 30 Z" fill="#c084fc" />
                {/* Arm holding handlebar */}
                <path d="M154 62 L182 70" stroke="#e9d5ff" strokeWidth="7" strokeLinecap="round" />
              </g>

              {/* Lavender Vintage Scooter Body */}
              <path
                d="M66 112 C66 86, 102 82, 134 86 L154 114 L184 114 L182 64 L198 64 L214 116 C214 128, 198 134, 180 134 L82 134 C70 134, 66 124, 66 112 Z"
                fill="#d8b4fe"
                stroke="#f3e8ff"
                strokeWidth="2"
              />
              {/* Seat */}
              <rect x="86" y="79" width="66" height="12" rx="6" fill="#4c1d95" />
              {/* Handlebar & Mirror */}
              <line x1="184" y1="64" x2="176" y2="56" stroke="#f5f3ff" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="212" cy="86" r="7" fill="#fef08a" />

              {/* Rear Wheel */}
              <g transform="translate(90 134)">
                <circle cx="0" cy="0" r="22" fill="#18181b" />
                <circle cx="0" cy="0" r="11" fill="#e9d5ff" />
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: fastMode ? 0.35 : 0.75, repeat: Infinity, ease: 'linear' }}
                >
                  <line x1="-11" y1="0" x2="11" y2="0" stroke="#6b21a8" strokeWidth="2.5" />
                  <line x1="0" y1="-11" x2="0" y2="11" stroke="#6b21a8" strokeWidth="2.5" />
                </motion.g>
              </g>

              {/* Front Wheel */}
              <g transform="translate(198 134)">
                <circle cx="0" cy="0" r="22" fill="#18181b" />
                <circle cx="0" cy="0" r="11" fill="#e9d5ff" />
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: fastMode ? 0.35 : 0.75, repeat: Infinity, ease: 'linear' }}
                >
                  <line x1="-11" y1="0" x2="11" y2="0" stroke="#6b21a8" strokeWidth="2.5" />
                  <line x1="0" y1="-11" x2="0" y2="11" stroke="#6b21a8" strokeWidth="2.5" />
                </motion.g>
              </g>

              <defs>
                <linearGradient id="headlight" x1="222" y1="88" x2="270" y2="88" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </div>

        {/* Interactive Scooter Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-2">
          <p className="font-script text-xl text-purple-200 sm:text-2xl">
            “Me, you, a scooter, rain &amp; lilies on every road.”
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleHonk}
              className="flex cursor-pointer items-center gap-1.5 rounded-full bg-purple-300 px-4 py-2 text-xs font-bold text-purple-950 shadow transition hover:scale-105"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>Honk! 🛵</span>
            </button>
            <button
              onClick={() => setFastMode((f) => !f)}
              className={`flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                fastMode
                  ? 'bg-fuchsia-400 text-purple-950 shadow'
                  : 'border border-purple-200/30 bg-white/10 text-purple-100 hover:bg-white/20'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{fastMode ? 'Cruising Fast ⚡' : 'Speed Up'}</span>
            </button>
            <button
              onClick={onToggleRain}
              className={`flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                rainEnabled
                  ? 'bg-sky-300 text-slate-950 shadow'
                  : 'border border-purple-200/30 bg-white/10 text-purple-100 hover:bg-white/20'
              }`}
            >
              <CloudRain className="h-3.5 w-3.5" />
              <span>{rainEnabled ? 'Rain Sound On' : 'Rain Sound'}</span>
            </button>
          </div>
        </div>
      </div>
    </MorphSection>
  );
};
