import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { AlertTriangle, Camera, Sparkles } from 'lucide-react';
import { MorphSection } from './MorphSection';
import { soundEngine } from '../utils/soundEngine';

const OVERLOAD_MESSAGES = [
  {
    headline: "Couldn't handle your beauty!",
    detail: '⚠ ERROR 404: Lens overloaded by Hini’s radiant smile.',
    meter: '∞ / 100',
    photo: '/photos/her-1.jpg',
  },
  {
    headline: 'WARNING: Too much prettiness!',
    detail: 'Camera memory full from capturing how gorgeous you are 💜',
    meter: '9999%',
    photo: '/photos/her-3.jpg',
  },
  {
    headline: 'Too stunning for one frame!',
    detail: 'Even the flash got shy looking at you, Birthday Girl ✨',
    meter: 'MAXED OUT',
    photo: '/photos/her-7.jpg',
  },
];

export const SayCheeseSection: React.FC = () => {
  const [snapCount, setSnapCount] = useState(0);
  const [flashing, setFlashing] = useState(false);
  const [hasSnapped, setHasSnapped] = useState(false);

  const currentMsg = OVERLOAD_MESSAGES[snapCount % OVERLOAD_MESSAGES.length];

  const handleSnap = () => {
    soundEngine.playCameraShutter();
    setFlashing(true);
    setHasSnapped(true);
    setSnapCount((c) => c + 1);

    confetti({
      particleCount: 55,
      spread: 80,
      origin: { y: 0.58 },
      colors: ['#e9d5ff', '#f472b6', '#c084fc', '#fde047', '#ffffff'],
    });

    window.setTimeout(() => setFlashing(false), 320);
  };

  return (
    <MorphSection id="camera" className="flex flex-col justify-center">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-rose-300/35 bg-rose-500/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-rose-200 uppercase">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-300" />
          <span>Slide 03 · Warning: Too Much Beauty!</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          Say Cheese, Hini! 📸
        </h2>
      </div>

      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 items-center gap-8 rounded-3xl border border-purple-300/25 bg-[#241347]/80 p-6 shadow-2xl backdrop-blur-xl sm:p-10 md:grid-cols-12">
        {/* LEFT: Illustrated Retro Lavender Camera */}
        <div className="relative flex flex-col items-center md:col-span-6">
          {/* Warning Strip */}
          <div className="mb-4 flex items-center gap-2 rounded-full border border-amber-300/45 bg-amber-400/15 px-3.5 py-1 text-xs font-bold text-amber-200">
            <AlertTriangle className="h-3.5 w-3.5 animate-pulse text-amber-300" />
            <span>WARNING: TOO MUCH BEAUTY DETECTED</span>
          </div>

          {/* Camera Body */}
          <div className="relative flex w-full max-w-[290px] flex-col items-center rounded-[2rem] border-2 border-purple-200/40 bg-gradient-to-b from-purple-200 via-purple-100 to-fuchsia-100 p-5 text-purple-950 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            {/* Flash effect overlay */}
            <AnimatePresence>
              {flashing && (
                <motion.div
                  initial={{ opacity: 0.95 }}
                  animate={{ opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none absolute inset-0 z-30 rounded-[2rem] bg-white"
                />
              )}
            </AnimatePresence>

            {/* Top Viewfinder & Flash */}
            <div className="mb-4 flex w-full items-center justify-between px-2">
              <div className="h-7 w-11 rounded-lg border-2 border-purple-400 bg-gradient-to-br from-amber-100 to-amber-300 shadow-inner" />
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 animate-ping rounded-full bg-rose-500" />
                <span className="text-[10px] font-bold tracking-wider text-purple-800 uppercase">
                  REC · HINI
                </span>
              </div>
              <div className="h-7 w-7 rounded-lg border-2 border-purple-400 bg-purple-950" />
            </div>

            {/* Camera Lens */}
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-8 border-purple-300 bg-gradient-to-br from-zinc-900 via-purple-950 to-black shadow-xl">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-purple-400/50 bg-gradient-to-tr from-purple-700/40 via-fuchsia-500/30 to-sky-400/30">
                <div className="text-center">
                  <span className="block text-2xl">✨</span>
                  <span className="text-[9px] font-bold tracking-widest text-purple-100 uppercase">
                    Beauty Lens
                  </span>
                </div>
              </div>
              {/* Lens Glint */}
              <div className="absolute top-5 left-6 h-4 w-7 -rotate-25 rounded-full bg-white/35 blur-[1px]" />
            </div>

            {/* Rainbow Lavender Stripe */}
            <div className="my-4 h-2 w-full rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-400" />

            {/* Say Cheese Shutter Button */}
            <motion.button
              type="button"
              onClick={handleSnap}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-rose-500 px-5 py-3 text-sm font-bold text-white shadow-lg"
            >
              <Camera className="h-4 w-4" />
              <span>{hasSnapped ? 'Snap Again! Say Cheese!' : 'Say Cheese! 📸'}</span>
            </motion.button>
          </div>
        </div>

        {/* RIGHT: Instant Polaroid Warning Output */}
        <div className="flex flex-col items-center justify-center md:col-span-6">
          <AnimatePresence mode="wait">
            {!hasSnapped ? (
              <motion.div
                key="waiting-snap"
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 1 }}
                className="flex min-h-[260px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-purple-300/30 bg-purple-950/35 p-6 text-center"
              >
                <Sparkles className="mb-3 h-9 w-9 text-purple-300" />
                <p className="font-serif-display text-2xl text-purple-100">
                  Smile at the camera, Hini!
                </p>
                <p className="mt-2 text-xs text-purple-200/75">
                  Tap &ldquo;Say Cheese! 📸&rdquo; to print your beauty reading.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={snapCount}
                initial={{ opacity: 0, y: -35, rotate: -4, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, rotate: 1.5, scale: 1 }}
                transition={{ type: 'spring', stiffness: 190, damping: 16 }}
                className="scrapbook-card relative w-full max-w-[300px] rounded-sm p-4 pb-6 text-purple-950"
              >
                {/* Tape */}
                <div className="pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-sm bg-rose-400/60" />

                <div className="relative flex aspect-square flex-col items-center justify-end overflow-hidden rounded-sm bg-purple-950 p-4 text-center text-white shadow-inner">
                  <img
                    src={currentMsg.photo}
                    alt="Hini beauty overload"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-950/40 to-transparent" />
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/90 px-3 py-0.5 text-[10px] font-bold tracking-wider uppercase shadow">
                      <AlertTriangle className="h-3 w-3 text-amber-200" />
                      <span>Warning · Overload</span>
                    </span>
                    <h3 className="font-serif-display mt-2 text-2xl font-bold leading-tight text-amber-100 drop-shadow">
                      {currentMsg.headline}
                    </h3>
                    <p className="mt-1 text-[11px] leading-snug text-purple-100/95">
                      {currentMsg.detail}
                    </p>
                    <div className="mt-2 rounded-xl bg-black/55 px-3 py-1 text-[11px] font-bold text-amber-200 backdrop-blur-sm">
                      Beauty Meter: {currentMsg.meter}
                    </div>
                  </div>
                </div>

                <p className="font-script mt-3 text-center text-2xl font-bold text-purple-900">
                  Too gorgeous to compute! 💜
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MorphSection>
  );
};
