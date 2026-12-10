import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Mail, MailOpen, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { MorphSection } from './MorphSection';
import { soundEngine } from '../utils/soundEngine';

type LetterStage = 'mailbox' | 'envelope' | 'opening' | 'letter';

export const LetterBoxSection: React.FC = () => {
  const [stage, setStage] = useState<LetterStage>('mailbox');

  const openMailbox = () => {
    soundEngine.playMagicChime(523.25);
    setStage('envelope');
  };

  const breakSealAndOpen = () => {
    if (stage !== 'envelope') return;
    soundEngine.playMagicChime(659.25);
    setStage('opening');

    confetti({
      particleCount: 65,
      spread: 85,
      origin: { y: 0.58 },
      colors: ['#fb7185', '#fbbf24', '#c084fc', '#f472b6', '#ffffff'],
    });

    window.setTimeout(() => {
      setStage('letter');
    }, 680);
  };

  const celebrateAgain = () => {
    soundEngine.playMagicChime(783.99);
    confetti({
      particleCount: 120,
      spread: 110,
      origin: { y: 0.6 },
      colors: ['#fb7185', '#60a5fa', '#c084fc', '#fbbf24', '#34d399'],
    });
  };

  return (
    <MorphSection id="letter" className="flex flex-col justify-center pb-28">
      {/* Section Header */}
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-purple-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
          <Mail className="h-3.5 w-3.5" />
          <span>Slide 12 · A Letter From Mano To Hini</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          Open Your Birthday Letter Box
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
          {stage === 'mailbox' && 'Something special arrived in your cosmic mailbox. Tap the letter box to take the envelope out!'}
          {stage === 'envelope' && 'Tap the crimson wax seal to break it open and read your birthday letter.'}
          {stage === 'opening' && 'Unfolding your letter...'}
          {stage === 'letter' && 'Keep this close, every word is written straight from the heart.'}
        </p>
      </div>

      {/* Interactive Letter Box -> Envelope -> Open Letter Stage */}
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {/* STAGE 1: THE COSMIC LETTER BOX */}
          {stage === 'mailbox' && (
            <motion.button
              key="mailbox"
              type="button"
              onClick={openMailbox}
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              whileHover={{ scale: 1.04, y: -6 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              className="group relative flex cursor-pointer flex-col items-center rounded-3xl border border-white/15 bg-white/[0.05] px-10 py-10 shadow-2xl backdrop-blur-xl focus:outline-none sm:px-16"
            >
              {/* Glowing Badge */}
              <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-rose-400/20 px-3.5 py-1 text-xs font-semibold text-rose-200 ring-1 ring-rose-300/35">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-amber-300" />
                <span>{birthdayConfig.letter.mailboxLabel}</span>
              </span>

              {/* Illustrated Cosmic Mailbox SVG */}
              <svg
                width="240"
                height="210"
                viewBox="0 0 240 210"
                fill="none"
                className="drop-shadow-[0_24px_45px_rgba(244,114,182,0.28)]"
              >
                {/* Wooden / Cosmic Post */}
                <rect x="108" y="138" width="24" height="62" rx="6" fill="#4c3575" />
                <rect x="92" y="192" width="56" height="10" rx="5" fill="#6d4c9c" />

                {/* Mailbox Body */}
                <path
                  d="M44 86 C44 50, 74 36, 118 36 L168 36 C192 36, 206 54, 206 82 L206 142 L44 142 Z"
                  fill="url(#mailboxGrad)"
                />
                {/* Mailbox Front Door */}
                <path
                  d="M44 86 C44 50, 76 36, 98 36 C120 36, 134 52, 134 86 L134 142 L44 142 Z"
                  fill="#312e81"
                  stroke="#a5b4fc"
                  strokeWidth="2.5"
                />
                {/* Letter Slot */}
                <rect x="64" y="64" width="50" height="7" rx="3.5" fill="#0f172a" />

                {/* Peeking Envelope inside slot! */}
                <motion.g
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <rect x="68" y="44" width="42" height="24" rx="3" fill="#fffaf0" />
                  <path d="M68 46 L89 60 L110 46" stroke="#f43f5e" strokeWidth="2" fill="none" />
                  <circle cx="89" cy="57" r="4" fill="#fb7185" />
                </motion.g>

                {/* Raised Rose Flag */}
                <motion.g
                  animate={{ rotate: [0, -8, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '165px 96px' }}
                >
                  <rect x="163" y="48" width="4.5" height="50" rx="2" fill="#fde68a" />
                  <path d="M167 48 L194 55 L167 66 Z" fill="#fb7185" />
                </motion.g>

                {/* Cute Cat Paw Stamp on Mailbox Side */}
                <g opacity="0.85">
                  <circle cx="168" cy="112" r="7" fill="#fbcfe8" />
                  <circle cx="159" cy="103" r="3" fill="#fbcfe8" />
                  <circle cx="168" cy="100" r="3" fill="#fbcfe8" />
                  <circle cx="177" cy="103" r="3" fill="#fbcfe8" />
                </g>

                <defs>
                  <linearGradient id="mailboxGrad" x1="44" y1="36" x2="206" y2="142" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#9333ea" />
                  </linearGradient>
                </defs>
              </svg>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-amber-300 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg transition group-hover:scale-105">
                <MailOpen className="h-4 w-4" />
                <span>Open Letter Box</span>
              </span>
            </motion.button>
          )}

          {/* STAGE 2 & 3: WAX-SEALED ENVELOPE */}
          {(stage === 'envelope' || stage === 'opening') && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: 40, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 160, damping: 18 }}
              className="perspective-1200 relative w-full max-w-lg"
            >
              <div className="relative mx-auto h-[310px] w-full rounded-2xl bg-[#f7ead7] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.6)] sm:h-[340px]">
                {/* Postage Stamps Top Right */}
                <div className="absolute top-5 right-5 flex items-center gap-2">
                  <div className="flex h-12 w-10 flex-col items-center justify-center rounded-sm border-2 border-dashed border-rose-400/60 bg-rose-100 text-xs shadow-sm">
                    <span>🐱</span>
                    <span className="text-[8px] font-bold text-rose-700">LILY</span>
                  </div>
                  <div className="flex h-12 w-10 flex-col items-center justify-center rounded-sm border-2 border-dashed border-indigo-400/60 bg-indigo-100 text-xs shadow-sm">
                    <span>🪐</span>
                    <span className="text-[8px] font-bold text-indigo-700">STAR</span>
                  </div>
                </div>

                {/* Envelope Top Flap (3D Animated on Open) */}
                <motion.div
                  animate={
                    stage === 'opening'
                      ? { rotateX: 175, zIndex: 0 }
                      : { rotateX: 0, zIndex: 20 }
                  }
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                  style={{ transformOrigin: 'top center' }}
                  className="preserve-3d pointer-events-none absolute top-0 left-0 right-0 h-[175px]"
                >
                  <svg
                    viewBox="0 0 500 180"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-md"
                  >
                    <polygon points="0,0 500,0 250,175" fill="#efe0c9" />
                    <polyline
                      points="0,0 250,175 500,0"
                      fill="none"
                      stroke="#d6bfa2"
                      strokeWidth="2"
                    />
                  </svg>
                </motion.div>

                {/* Peeking Stationery Letter */}
                <motion.div
                  animate={stage === 'opening' ? { y: -85, opacity: 1 } : { y: 0, opacity: 0.9 }}
                  transition={{ duration: 0.6, delay: 0.12 }}
                  className="paper-texture absolute inset-x-8 top-10 h-40 rounded-t-xl border border-amber-200/70 p-4 shadow-inner"
                >
                  <p className="font-script text-xl text-rose-700">
                    {birthdayConfig.letter.greeting}
                  </p>
                  <div className="mt-2 space-y-2 opacity-40">
                    <div className="h-2 w-5/6 rounded bg-amber-900/25" />
                    <div className="h-2 w-4/6 rounded bg-amber-900/25" />
                  </div>
                </motion.div>

                {/* Envelope Front Pocket */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[185px] overflow-hidden rounded-b-2xl">
                  <svg
                    viewBox="0 0 500 185"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <polygon points="0,0 250,120 500,0 500,185 0,185" fill="#fbf1e3" />
                    <polyline
                      points="0,0 250,120 500,0"
                      fill="none"
                      stroke="#dfcab0"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* Envelope Address Label */}
                <div className="pointer-events-none absolute bottom-6 left-7 z-20 text-left">
                  <p className="font-script text-2xl font-bold text-slate-800">
                    {birthdayConfig.letter.envelopeTo}
                  </p>
                  <p className="text-xs font-medium text-slate-500">
                    {birthdayConfig.letter.envelopeFrom}
                  </p>
                </div>

                {/* Interactive Crimson Wax Seal */}
                <motion.button
                  type="button"
                  onClick={breakSealAndOpen}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  animate={
                    stage === 'opening'
                      ? { scale: 0, opacity: 0, rotate: 45 }
                      : { scale: [1, 1.06, 1] }
                  }
                  transition={
                    stage === 'opening'
                      ? { duration: 0.25 }
                      : { duration: 2.2, repeat: Infinity }
                  }
                  className="absolute left-1/2 top-[156px] z-30 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full bg-gradient-to-br from-rose-500 via-red-600 to-rose-800 text-amber-100 shadow-[0_10px_25px_rgba(190,18,60,0.55)] ring-4 ring-rose-300/40 focus:outline-none"
                  aria-label="Break wax seal and open letter"
                >
                  <Heart className="h-7 w-7 fill-amber-200/90 text-amber-200" />
                  <span className="mt-0.5 text-[9px] font-bold tracking-wider uppercase">
                    Open
                  </span>
                </motion.button>
              </div>

              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => setStage('mailbox')}
                  className="text-xs font-medium text-slate-400 underline-offset-4 hover:text-white hover:underline cursor-pointer"
                >
                  ← Back to Letter Box
                </button>
              </div>
            </motion.div>
          )}

          {/* STAGE 4: OPEN KEEPSAKE LETTER */}
          {stage === 'letter' && (
            <motion.article
              key="letter-open"
              initial={{ opacity: 0, y: 40, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.92 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 130, damping: 20 }}
              className="paper-texture relative w-full rounded-2xl border border-amber-200/80 p-7 text-slate-800 shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:p-12"
            >
              {/* Decorative Corner Motifs */}
              <div className="mb-6 flex items-center justify-between border-b border-amber-900/15 pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-rose-700/80 uppercase">
                  <span>💐</span>
                  <span>{birthdayConfig.birthdayDate} · Birthday Keepsake</span>
                </div>
                <div className="flex items-center gap-1.5 text-lg">
                  <span>🐱</span>
                  <span>🌧️</span>
                  <span>🎸</span>
                  <span>🪐</span>
                </div>
              </div>

              <div className="paper-lines space-y-5 leading-8">
                <h3 className="font-script text-4xl font-bold text-rose-800">
                  {birthdayConfig.letter.greeting}
                </h3>

                {birthdayConfig.letter.paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className="font-serif-display text-lg font-medium leading-relaxed text-slate-800 sm:text-xl"
                  >
                    {para}
                  </p>
                ))}

                <div className="pt-4">
                  <p className="font-serif-display text-lg italic text-slate-700">
                    {birthdayConfig.letter.closing}
                  </p>
                  <p className="font-script mt-1 text-4xl font-bold text-rose-700">
                    {birthdayConfig.letter.signature}
                  </p>
                </div>

                {birthdayConfig.letter.postscript && (
                  <div className="mt-6 rounded-xl border border-rose-300/40 bg-rose-100/50 px-4 py-3 text-xs leading-relaxed text-rose-950/85">
                    {birthdayConfig.letter.postscript}
                  </div>
                )}
              </div>

              {/* Letter Footer Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-amber-900/15 pt-5">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setStage('envelope')}
                    className="flex items-center gap-1.5 rounded-full border border-slate-300 bg-white/70 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Fold Into Envelope</span>
                  </button>
                  <button
                    onClick={() => setStage('mailbox')}
                    className="rounded-full border border-slate-300 bg-white/70 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white cursor-pointer"
                  >
                    Back to Letter Box
                  </button>
                </div>

                <button
                  onClick={celebrateAgain}
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-violet-500 px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:scale-105 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Celebrate Again! 🎉</span>
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </MorphSection>
  );
};
