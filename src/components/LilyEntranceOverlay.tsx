import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { LilySvg, RoseSvg } from './CuteIllustrations';
import { soundEngine } from '../utils/soundEngine';

interface LilyEntranceOverlayProps {
  onStartMusic: () => void;
  onComplete: () => void;
}

const BLOOM_ITEMS = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  kind: i % 3 === 0 ? 'rose' : 'lily',
  x: ((i * 37) % 92) + 4,
  y: ((i * 53) % 88) + 6,
  size: 56 + (i % 4) * 24,
  delay: (i % 8) * 0.08,
  rotateTo: (i % 2 === 0 ? 1 : -1) * (45 + (i % 5) * 20),
  petalColor: i % 3 === 0 ? '#fb7185' : '#ffffff',
  innerColor: i % 3 === 0 ? '#be123c' : '#f472b6',
}));

export const LilyEntranceOverlay: React.FC<LilyEntranceOverlayProps> = ({
  onStartMusic,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'waiting' | 'blooming' | 'done'>('waiting');

  const handleClickLily = () => {
    if (phase !== 'waiting') return;

    onStartMusic();
    soundEngine.playBloomChime();

    confetti({
      particleCount: 100,
      spread: 115,
      origin: { y: 0.5 },
      colors: ['#ffffff', '#fda4af', '#e9d5ff', '#c084fc', '#f472b6'],
    });

    setPhase('blooming');

    window.setTimeout(() => {
      setPhase('done');
      window.setTimeout(() => {
        onComplete();
      }, 550);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="lily-entrance"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#190d33] via-[#2b1554] to-[#140a29] px-4 text-center"
        >
          <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-purple-500/25 blur-[130px]" />

          {phase === 'waiting' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 flex flex-col items-center"
            >
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-purple-300/30 bg-purple-400/10 px-4 py-1 text-xs font-medium tracking-widest text-purple-200 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                <span>For Hini · Tap to Begin</span>
              </span>

              <motion.button
                type="button"
                onClick={handleClickLily}
                whileHover={{ scale: 1.09 }}
                whileTap={{ scale: 0.93 }}
                className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
                aria-label="Click the White Lily to bloom and open birthday surprise"
              >
                <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-white/30 bg-purple-500/15 shadow-[0_0_75px_rgba(255,255,255,0.28)] backdrop-blur-md">
                  <LilySvg size={128} spin />
                </div>

                <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-white via-purple-200 to-rose-200 px-8 py-3.5 text-sm font-bold text-purple-950 shadow-[0_12px_35px_rgba(233,213,255,0.45)] transition group-hover:shadow-[0_14px_45px_rgba(253,164,175,0.65)]">
                  <span>Click the Lily</span>
                  <span>🤍</span>
                </span>
              </motion.button>
            </motion.div>
          )}

          {/* 2-Second Whole-Screen White Lilies & Roses Blooming Spectacle */}
          {phase === 'blooming' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="pointer-events-none fixed inset-0 flex items-center justify-center"
            >
              {BLOOM_ITEMS.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ scale: 0, opacity: 0, rotate: 0 }}
                  animate={{
                    scale: [0, 1.35, 1.15],
                    opacity: [0, 1, 0.94],
                    rotate: item.rotateTo,
                  }}
                  transition={{
                    duration: 1.7,
                    delay: item.delay,
                    ease: 'easeOut',
                  }}
                  style={{
                    position: 'absolute',
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {item.kind === 'rose' ? (
                    <RoseSvg
                      size={item.size}
                      petalColor={item.petalColor}
                      innerColor={item.innerColor}
                    />
                  ) : (
                    <LilySvg
                      size={item.size}
                      petalColor={item.petalColor}
                      innerColor={item.innerColor}
                    />
                  )}
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1.05 }}
                transition={{ duration: 0.9, delay: 0.35 }}
                className="relative z-20 rounded-3xl border border-white/30 bg-purple-950/65 px-8 py-6 backdrop-blur-xl"
              >
                <p className="font-script text-3xl text-rose-200 sm:text-4xl">
                  White lilies &amp; roses blooming for you…
                </p>
                <h2 className="font-serif-display mt-1 text-4xl font-semibold text-white sm:text-6xl">
                  Happy Birthday, Hini 💜
                </h2>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
