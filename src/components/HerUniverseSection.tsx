import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cat, Guitar, IceCreamCone, Music2, RotateCcw, Sparkles } from 'lucide-react';
import { MorphSection } from './MorphSection';
import { soundEngine } from '../utils/soundEngine';
import { type CatMood, CosmicCatSvg } from './CuteIllustrations';

const GUITAR_STRINGS = [
  { name: 'E2', freq: 164.81, thickness: 3.6, color: '#e9d5ff' },
  { name: 'A2', freq: 220.0, thickness: 3.1, color: '#d8b4fe' },
  { name: 'D3', freq: 293.66, thickness: 2.6, color: '#c084fc' },
  { name: 'G3', freq: 392.0, thickness: 2.2, color: '#f472b6' },
  { name: 'B3', freq: 493.88, thickness: 1.8, color: '#e879f9' },
  { name: 'E4', freq: 659.25, thickness: 1.4, color: '#fde047' },
];

const GUITAR_CHORDS: Record<string, number[]> = {
  C: [261.63, 329.63, 392.0, 523.25, 659.25],
  G: [196.0, 246.94, 293.66, 392.0, 783.99],
  Am: [220.0, 261.63, 329.63, 440.0, 659.25],
  F: [174.61, 220.0, 261.63, 349.23, 523.25],
};

interface IceCreamFlavor {
  id: string;
  name: string;
  color: string;
  emoji: string;
}

const ICE_CREAM_FLAVORS: IceCreamFlavor[] = [
  { id: 'mango', name: 'Mango', color: '#facc15', emoji: '🥭' },
  { id: 'lavender', name: 'Lavender', color: '#c084fc', emoji: '💜' },
  { id: 'strawberry', name: 'Strawberry', color: '#fb7185', emoji: '🍓' },
  { id: 'chocolate', name: 'Chocolate', color: '#78350f', emoji: '🍫' },
  { id: 'vanilla', name: 'Vanilla', color: '#fef3c7', emoji: '🍨' },
];

const ANNOYED_LINES = [
  'Hmph! Stop booping my nose! 😾',
  'Mrrrow!! No touchy! 💢',
  'I am a grumpy kitty now! >:3',
];

const HAPPY_LINES = [
  'Purrrrr~ Hini gives the best pets! 💜',
  'Meow! Happy Birthday, Hini! ✨',
  'So cozy… purr purr~ 🐱',
];

export const HerUniverseSection: React.FC = () => {
  const [vibratingString, setVibratingString] = useState<number | null>(null);
  const [catMood, setCatMood] = useState<CatMood>('idle');
  const [catBubble, setCatBubble] = useState<string>('Pet me or boop my nose!');
  const [annoyCount, setAnnoyCount] = useState(0);
  const [petCount, setPetCount] = useState(0);

  const [scoops, setScoops] = useState<IceCreamFlavor[]>([
    ICE_CREAM_FLAVORS[0],
    ICE_CREAM_FLAVORS[1],
  ]);

  const pluckString = (idx: number, freq: number) => {
    soundEngine.playGuitarNote(freq);
    setVibratingString(idx);
    window.setTimeout(() => {
      setVibratingString((curr) => (curr === idx ? null : curr));
    }, 300);
  };

  const playBirthdayTune = () => {
    const notes: Array<[number, number]> = [
      [392, 0],
      [392, 260],
      [440, 480],
      [392, 860],
      [523.25, 1240],
      [493.88, 1620],
    ];
    notes.forEach(([f, delay], i) => {
      window.setTimeout(() => {
        soundEngine.playGuitarNote(f, 1.4, 0.2);
        setVibratingString(i % GUITAR_STRINGS.length);
      }, delay);
    });
    window.setTimeout(() => setVibratingString(null), 2050);
  };

  const handlePetKitty = () => {
    setCatMood('purr');
    soundEngine.playCatPurr();
    window.setTimeout(() => soundEngine.playCatMeow(), 220);
    setCatBubble(HAPPY_LINES[petCount % HAPPY_LINES.length]);
    setPetCount((p) => p + 1);
  };

  const handleAnnoyKitty = () => {
    setCatMood('annoyed');
    soundEngine.playCatAnnoyed();
    setCatBubble(ANNOYED_LINES[annoyCount % ANNOYED_LINES.length]);
    setAnnoyCount((a) => a + 1);
  };

  const addScoop = (flavor: IceCreamFlavor) => {
    if (scoops.length >= 5) return;
    soundEngine.playIceCreamPop(scoops.length);
    const next = [...scoops, flavor];
    setScoops(next);
    if (next.length === 5) {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#e9d5ff', '#fb7185', '#fde047', '#6ee7b7'],
      });
    }
  };

  return (
    <MorphSection id="universe" className="flex flex-col justify-center">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-purple-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Slide 06 · Guitar, Kitty &amp; Ice Cream</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          Hini’s Cozy Play Studio
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-purple-100/80 sm:text-base">
          Strum the guitar strings, pet (or annoy!) the lavender kitty, and stack your favorite ice cream cone!
        </p>
      </div>

      {/* 3-Card Responsive Grid (1 col mobile, 3 cols desktop) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* CARD 1: Simple Playable Guitar */}
        <div className="flex flex-col justify-between rounded-3xl border border-purple-300/25 bg-[#231345]/80 p-6 shadow-2xl backdrop-blur-xl">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-400/20 text-purple-200">
                  <Guitar className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif-display text-2xl font-semibold text-white">
                    Simple Guitar
                  </h3>
                  <p className="text-[11px] text-purple-200/75">Tap strings to play notes</p>
                </div>
              </div>
              <button
                onClick={playBirthdayTune}
                className="flex cursor-pointer items-center gap-1 rounded-full bg-purple-300/20 px-3 py-1.5 text-[11px] font-semibold text-purple-100 ring-1 ring-purple-300/35 transition hover:bg-purple-300/35"
              >
                <Music2 className="h-3 w-3" />
                <span>Bday Riff</span>
              </button>
            </div>

            {/* Acoustic Soundboard */}
            <div className="relative my-5 flex flex-col justify-center gap-3 overflow-hidden rounded-2xl border border-purple-200/20 bg-gradient-to-br from-[#2d163b] via-[#1c0f2b] to-[#12091f] p-4 shadow-inner">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-purple-300/30 bg-black/75" />
              {GUITAR_STRINGS.map((s, idx) => {
                const isVibe = vibratingString === idx;
                return (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => pluckString(idx, s.freq)}
                    onMouseEnter={() => pluckString(idx, s.freq)}
                    className="group relative z-10 flex w-full cursor-pointer items-center gap-2.5 py-1.5 focus:outline-none"
                  >
                    <span className="w-7 rounded bg-purple-300/15 px-1 py-0.5 text-[10px] font-bold text-purple-200">
                      {s.name}
                    </span>
                    <motion.div
                      animate={isVibe ? { y: [0, -3, 3, -2, 2, 0] } : { y: 0 }}
                      transition={{ duration: 0.28 }}
                      className="flex-1 rounded-full group-hover:shadow-[0_0_12px_rgba(216,180,254,0.85)]"
                      style={{
                        height: `${s.thickness}px`,
                        background: `linear-gradient(90deg, ${s.color}99, #ffffff, ${s.color}99)`,
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] text-purple-200/80">Chords:</span>
            {Object.entries(GUITAR_CHORDS).map(([name, freqs]) => (
              <button
                key={name}
                onClick={() => soundEngine.strumGuitarChord(freqs)}
                className="cursor-pointer rounded-lg border border-purple-300/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-purple-400/30"
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* CARD 2: Interactive Kitty (Pet & Annoy!) */}
        <div className="flex flex-col items-center justify-between rounded-3xl border border-purple-300/25 bg-[#231345]/80 p-6 text-center shadow-2xl backdrop-blur-xl">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2.5 text-left">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-fuchsia-400/20 text-fuchsia-200">
                <Cat className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-serif-display text-2xl font-semibold text-white">
                  Play with Kitty
                </h3>
                <p className="text-[11px] text-purple-200/75">
                  Purrs when petted, grumps if annoyed!
                </p>
              </div>
            </div>
          </div>

          <div className="my-3 flex flex-1 items-center justify-center">
            <CosmicCatSvg
              size={156}
              mood={catMood}
              bubbleText={catBubble}
              onPet={handlePetKitty}
            />
          </div>

          <div className="grid w-full grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handlePetKitty}
              className="cursor-pointer rounded-full bg-purple-300 px-3 py-2.5 text-xs font-bold text-purple-950 shadow transition hover:scale-105"
            >
              Pet Kitty 💜
            </button>
            <button
              type="button"
              onClick={handleAnnoyKitty}
              className="cursor-pointer rounded-full border border-rose-300/40 bg-rose-500/25 px-3 py-2.5 text-xs font-bold text-rose-100 transition hover:scale-105 hover:bg-rose-500/40"
            >
              Boop Nose 😾
            </button>
          </div>
        </div>

        {/* CARD 3: Hini's Ice Cream Cone Builder */}
        <div className="flex flex-col justify-between rounded-3xl border border-purple-300/25 bg-[#231345]/80 p-6 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-400/20 text-pink-200">
                <IceCreamCone className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-serif-display text-2xl font-semibold text-white">
                  Ice Cream Bar
                </h3>
                <p className="text-[11px] text-purple-200/75">
                  Stack up to 5 scoops ({scoops.length}/5)
                </p>
              </div>
            </div>

            <button
              onClick={() => setScoops([])}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-purple-200/20 bg-white/5 text-purple-200 transition hover:bg-white/15"
              title="Reset cone"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Live SVG Ice Cream Cone */}
          <div className="relative my-3 flex h-[215px] items-end justify-center overflow-hidden rounded-2xl border border-purple-200/15 bg-gradient-to-b from-purple-950/60 to-fuchsia-950/50 pb-3">
            <svg width="160" height="205" viewBox="0 0 160 205" fill="none">
              {/* Waffle Cone */}
              <polygon points="56,125 104,125 80,196" fill="#eab308" opacity="0.9" />
              <line x1="65" y1="142" x2="94" y2="142" stroke="#ca8a04" strokeWidth="1.5" />
              <line x1="70" y1="158" x2="90" y2="158" stroke="#ca8a04" strokeWidth="1.5" />

              {/* Stacked Scoops */}
              {scoops.map((flavor, idx) => {
                const cy = 114 - idx * 21;
                return (
                  <motion.g
                    key={`${flavor.id}-${idx}`}
                    initial={{ y: -25, opacity: 0, scale: 0.7 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                  >
                    <circle cx="80" cy={cy} r="22" fill={flavor.color} />
                    <circle cx="66" cy={cy + 14} r="6" fill={flavor.color} />
                    <circle cx="80" cy={cy + 15} r="6" fill={flavor.color} />
                    <circle cx="94" cy={cy + 14} r="6" fill={flavor.color} />
                    {/* Sprinkles */}
                    <rect x="72" y={cy - 8} width="5" height="2" rx="1" transform={`rotate(20 72 ${cy - 8})`} fill="#ffffff" opacity="0.8" />
                    <rect x="85" y={cy - 3} width="5" height="2" rx="1" transform={`rotate(-30 85 ${cy - 3})`} fill="#fde047" opacity="0.85" />
                  </motion.g>
                );
              })}

              {/* Cherry on Top when >= 1 scoop */}
              {scoops.length > 0 && (
                <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }}>
                  <circle cx="80" cy={114 - (scoops.length - 1) * 21 - 24} r="6" fill="#f43f5e" />
                  <path
                    d={`M80 ${114 - (scoops.length - 1) * 21 - 29} Q86 ${114 - (scoops.length - 1) * 21 - 39} 92 ${114 - (scoops.length - 1) * 21 - 36}`}
                    stroke="#4ade80"
                    strokeWidth="2"
                    fill="none"
                  />
                </motion.g>
              )}
            </svg>
            {scoops.length === 0 && (
              <p className="pointer-events-none absolute top-14 text-xs text-purple-200/75">
                Pick a flavor below!
              </p>
            )}
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {ICE_CREAM_FLAVORS.map((flav) => (
              <button
                key={flav.id}
                onClick={() => addScoop(flav)}
                disabled={scoops.length >= 5}
                className="flex cursor-pointer flex-col items-center gap-0.5 rounded-xl border border-purple-200/20 bg-white/5 px-1 py-2 text-center transition hover:scale-105 hover:bg-purple-400/25 disabled:opacity-40"
              >
                <span className="text-base">{flav.emoji}</span>
                <span className="text-[9px] font-semibold text-purple-100">
                  {flav.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </MorphSection>
  );
};
