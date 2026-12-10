import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PartyPopper, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { MorphSection } from './MorphSection';
import { soundEngine } from '../utils/soundEngine';

export const BalloonPopSection: React.FC = () => {
  const [poppedIds, setPoppedIds] = useState<string[]>([]);

  const total = birthdayConfig.balloons.length;
  const poppedCount = poppedIds.length;
  const allPopped = poppedCount === total;

  const handlePop = (
    id: string,
    index: number,
    color: string,
    highlight: string,
    event: React.MouseEvent<HTMLElement>
  ) => {
    if (poppedIds.includes(id)) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;

    soundEngine.playBalloonPop(index);

    confetti({
      particleCount: 48,
      spread: 75,
      startVelocity: 28,
      origin: { x: originX, y: originY },
      colors: [color, highlight, '#e9d5ff', '#ffffff'],
    });

    const next = [...poppedIds, id];
    setPoppedIds(next);

    if (next.length === total) {
      window.setTimeout(() => {
        soundEngine.playMagicChime(523.25);
        confetti({
          particleCount: 120,
          spread: 115,
          origin: { y: 0.6 },
          colors: ['#c084fc', '#e9d5ff', '#f472b6', '#818cf8', '#fde047'],
        });
      }, 280);
    }
  };

  const resetBalloons = () => {
    soundEngine.playMagicChime(440);
    setPoppedIds([]);
  };

  return (
    <MorphSection id="balloons" className="flex flex-col justify-center">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-purple-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
          <PartyPopper className="h-3.5 w-3.5" />
          <span>Slide 04 · Interactive Pop-It Balloons</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          {birthdayConfig.balloonsTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-purple-100/80 sm:text-base">
          {birthdayConfig.balloonsSubtitle}
        </p>

        {/* Progress Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-3 rounded-full border border-purple-200/20 bg-purple-950/60 px-4 py-2 backdrop-blur-md">
            <span className="text-xs font-medium text-purple-100">
              Popped:{' '}
              <strong className="text-purple-300">
                {poppedCount} / {total}
              </strong>
            </span>
            <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-purple-300 via-fuchsia-400 to-pink-400"
                initial={{ width: 0 }}
                animate={{ width: `${(poppedCount / total) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>

          {poppedCount > 0 && (
            <button
              onClick={resetBalloons}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-purple-200/25 bg-purple-400/15 px-3.5 py-2 text-xs font-medium text-purple-100 transition hover:bg-purple-400/30"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Blow Up Again</span>
            </button>
          )}
        </div>
      </div>

      {/* All Popped Banner */}
      <AnimatePresence>
        {allPopped && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mx-auto mb-8 flex max-w-xl items-center justify-center gap-3 rounded-2xl border border-purple-300/40 bg-gradient-to-r from-purple-500/25 via-fuchsia-500/20 to-violet-500/25 px-5 py-3 text-center backdrop-blur-md"
          >
            <Sparkles className="h-5 w-5 shrink-0 text-amber-200" />
            <p className="text-sm font-medium text-purple-100">
              Every balloon popped! And every single word inside them is 100% true about you, Hini 💜
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Balloons Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {birthdayConfig.balloons.map((b, idx) => {
          const isPopped = poppedIds.includes(b.id);

          return (
            <div
              key={b.id}
              className="flex min-h-[275px] flex-col items-center justify-center"
            >
              <AnimatePresence mode="wait">
                {!isPopped ? (
                  <motion.div
                    key="balloon"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      y: [0, idx % 2 === 0 ? -12 : -8, 0],
                    }}
                    exit={{ scale: 1.35, opacity: 0, transition: { duration: 0.16 } }}
                    transition={{
                      y: { duration: 3.4 + (idx % 3) * 0.5, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="flex flex-col items-center"
                  >
                    <motion.button
                      type="button"
                      onClick={(e) => handlePop(b.id, idx, b.color, b.highlightColor, e)}
                      whileHover={{ scale: 1.08, y: -8 }}
                      whileTap={{ scale: 0.92 }}
                      className="cursor-pointer focus:outline-none"
                      aria-label={`Balloon ${idx + 1}`}
                    >
                      <svg
                        width="124"
                        height="172"
                        viewBox="0 0 134 185"
                        fill="none"
                        className="drop-shadow-[0_18px_32px_rgba(0,0,0,0.45)]"
                      >
                        <defs>
                          <radialGradient id={`grad-${b.id}`} cx="35%" cy="30%" r="68%">
                            <stop offset="0%" stopColor={b.highlightColor} />
                            <stop offset="45%" stopColor={b.color} />
                            <stop offset="100%" stopColor={b.color} stopOpacity="0.88" />
                          </radialGradient>
                        </defs>
                        <path
                          d="M67 132 C62 148, 74 160, 65 174 C62 180, 68 184, 66 185"
                          stroke="rgba(233,213,255,0.55)"
                          strokeWidth="1.8"
                          fill="none"
                        />
                        <polygon points="61,126 73,126 67,134" fill={b.color} />
                        <ellipse cx="67" cy="66" rx="48" ry="60" fill={`url(#grad-${b.id})`} />
                        <ellipse
                          cx="47"
                          cy="44"
                          rx="12"
                          ry="22"
                          transform="rotate(-22 47 44)"
                          fill="white"
                          opacity="0.45"
                        />
                        <text
                          x="67"
                          y="70"
                          textAnchor="middle"
                          fill="#1e1b4b"
                          fontSize="14"
                          fontWeight="700"
                          opacity="0.82"
                        >
                          {b.label}
                        </text>
                      </svg>
                    </motion.button>

                    {/* Explicit "Pop It!" Button */}
                    <button
                      type="button"
                      onClick={(e) => handlePop(b.id, idx, b.color, b.highlightColor, e)}
                      className="mt-2 cursor-pointer rounded-full border border-purple-200/35 bg-purple-300/20 px-4 py-1.5 text-xs font-bold text-purple-100 shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-purple-300 hover:text-purple-950"
                    >
                      Pop It! 🎈
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="message"
                    initial={{ scale: 0.65, opacity: 0, rotate: -4 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    className="scrapbook-card relative flex h-full w-full flex-col items-center justify-center rounded-2xl p-6 text-center text-purple-950"
                  >
                    <div
                      className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow-inner"
                      style={{ backgroundColor: `${b.color}35` }}
                    >
                      {b.emoji}
                    </div>
                    <span className="text-[11px] font-bold tracking-wider text-purple-600 uppercase">
                      {b.label}
                    </span>
                    <p className="font-script mt-2 text-2xl leading-snug font-bold text-purple-950">
                      “{b.message}”
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </MorphSection>
  );
};
