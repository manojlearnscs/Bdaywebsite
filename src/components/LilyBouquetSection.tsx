import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Droplets, Flower2, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { MorphSection } from './MorphSection';
import { soundEngine } from '../utils/soundEngine';

interface BouquetFlower {
  id: string;
  kind: 'lily' | 'rose';
  name: string;
  outerColor: string;
  innerColor: string;
  accentColor: string;
  wish: string;
}

const FLOWER_CATALOG: Omit<BouquetFlower, 'id'>[] = [
  {
    kind: 'lily',
    name: 'White Casablanca Lily',
    outerColor: '#ffffff',
    innerColor: '#fdf2f8',
    accentColor: '#f472b6',
    wish: 'Pure calm & gentle rainy mornings 🤍',
  },
  {
    kind: 'rose',
    name: 'Velvet Crimson Rose',
    outerColor: '#f43f5e',
    innerColor: '#be123c',
    accentColor: '#ffe4e6',
    wish: 'Joy that stays bright all year long 🌹',
  },
  {
    kind: 'lily',
    name: 'Blush Cream Lily',
    outerColor: '#fffbeb',
    innerColor: '#fce7f3',
    accentColor: '#ec4899',
    wish: 'Cozy corners, good comics & warm novels 📚',
  },
  {
    kind: 'rose',
    name: 'Soft Pink Rose',
    outerColor: '#fda4af',
    innerColor: '#e11d48',
    accentColor: '#fff1f2',
    wish: 'Sweet mango ice cream & best-friend laughs 🥭',
  },
];

// Layered organic placement (back row -> middle row -> front hero blooms)
const BOUQUET_SLOTS = [
  { x: 132, y: 84, scale: 0.86, rot: -14, z: 1 },
  { x: 208, y: 84, scale: 0.86, rot: 14, z: 1 },
  { x: 170, y: 66, scale: 0.92, rot: 0, z: 2 },
  { x: 96, y: 120, scale: 0.88, rot: -24, z: 2 },
  { x: 244, y: 120, scale: 0.88, rot: 24, z: 2 },
  { x: 136, y: 122, scale: 1.0, rot: -8, z: 3 },
  { x: 204, y: 122, scale: 1.0, rot: 8, z: 3 },
  { x: 170, y: 106, scale: 1.08, rot: 3, z: 4 },
  { x: 118, y: 158, scale: 0.9, rot: -18, z: 4 },
  { x: 222, y: 158, scale: 0.9, rot: 18, z: 4 },
  { x: 170, y: 152, scale: 1.02, rot: -2, z: 5 },
];

const INITIAL_FLOWERS: BouquetFlower[] = [
  { ...FLOWER_CATALOG[0], id: 'init-1' },
  { ...FLOWER_CATALOG[1], id: 'init-2' },
  { ...FLOWER_CATALOG[0], id: 'init-3' },
  { ...FLOWER_CATALOG[3], id: 'init-4' },
  { ...FLOWER_CATALOG[0], id: 'init-5' },
  { ...FLOWER_CATALOG[1], id: 'init-6' },
  { ...FLOWER_CATALOG[2], id: 'init-7' },
  { ...FLOWER_CATALOG[0], id: 'init-8' },
];

const BotanicalLily: React.FC<{
  outerColor: string;
  innerColor: string;
  accentColor: string;
  hasDew: boolean;
}> = ({ outerColor, innerColor, accentColor, hasDew }) => (
  <g>
    {/* Subtle soft drop shadow */}
    <circle cx="0" cy="3" r="28" fill="rgba(46, 16, 101, 0.14)" />
    {/* Back 3 petals */}
    {[30, 150, 270].map((deg) => (
      <g key={`back-${deg}`} transform={`rotate(${deg})`}>
        <path
          d="M0 0 C-11 -10, -13 -28, 0 -36 C13 -28, 11 -10, 0 0 Z"
          fill={innerColor}
          stroke="#e9d5ff"
          strokeWidth="0.7"
        />
        <path d="M0 -3 L0 -25" stroke={accentColor} strokeWidth="1" opacity="0.45" />
      </g>
    ))}
    {/* Front 3 sculpted petals */}
    {[90, 210, 330].map((deg) => (
      <g key={`front-${deg}`} transform={`rotate(${deg})`}>
        <path
          d="M0 0 C-12 -11, -13 -30, 0 -38 C13 -30, 12 -11, 0 0 Z"
          fill={outerColor}
          stroke="#f3e8ff"
          strokeWidth="0.9"
        />
        <path d="M0 -3 L0 -27" stroke={accentColor} strokeWidth="1.2" opacity="0.65" />
        {/* Tiny speckles near lily throat */}
        <circle cx="-2.5" cy="-11" r="0.8" fill={accentColor} opacity="0.7" />
        <circle cx="2.5" cy="-13" r="0.8" fill={accentColor} opacity="0.7" />
      </g>
    ))}
    {/* Delicate stamens & golden-amber anthers */}
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <g key={`st-${deg}`} transform={`rotate(${deg})`}>
        <path d="M0 0 Q3 -8 1 -15" stroke="#fef08a" strokeWidth="1.1" fill="none" />
        <ellipse cx="1" cy="-16" rx="2.1" ry="1.2" transform="rotate(20 1 -16)" fill="#f59e0b" />
      </g>
    ))}
    <circle cx="0" cy="0" r="3.4" fill="#bef264" />
    {hasDew && (
      <>
        <circle cx="-9" cy="-18" r="1.8" fill="rgba(255,255,255,0.92)" stroke="rgba(186,230,253,0.9)" strokeWidth="0.6" />
        <circle cx="12" cy="9" r="1.4" fill="rgba(255,255,255,0.92)" stroke="rgba(186,230,253,0.9)" strokeWidth="0.6" />
      </>
    )}
  </g>
);

const BotanicalRose: React.FC<{
  outerColor: string;
  innerColor: string;
  accentColor: string;
  hasDew: boolean;
}> = ({ outerColor, innerColor, accentColor, hasDew }) => (
  <g>
    <circle cx="0" cy="3" r="24" fill="rgba(46, 16, 101, 0.16)" />
    {/* Outer sculpted petals */}
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <ellipse
        key={`ro-${deg}`}
        cx="0"
        cy="-13"
        rx="13"
        ry="11"
        transform={`rotate(${deg})`}
        fill={outerColor}
        stroke={accentColor}
        strokeWidth="0.8"
      />
    ))}
    {/* Middle velvet layer */}
    {[30, 102, 174, 246, 318].map((deg) => (
      <ellipse
        key={`rm-${deg}`}
        cx="0"
        cy="-8"
        rx="10"
        ry="8.5"
        transform={`rotate(${deg})`}
        fill={innerColor}
        stroke={outerColor}
        strokeWidth="0.7"
      />
    ))}
    {/* Spiral rose heart */}
    <circle cx="0" cy="0" r="9.5" fill={innerColor} />
    <path
      d="M0 -5 C4 -5, 6 -1, 4 3 C2 6, -4 6, -6 2 C-7 -2, -3 -5, 1 -4 C3 -3, 3 1, 0 2"
      stroke={accentColor}
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
      opacity="0.8"
    />
    {hasDew && (
      <>
        <circle cx="-7" cy="-9" r="1.7" fill="rgba(255,255,255,0.92)" stroke="rgba(186,230,253,0.9)" strokeWidth="0.6" />
        <circle cx="8" cy="5" r="1.3" fill="rgba(255,255,255,0.92)" stroke="rgba(186,230,253,0.9)" strokeWidth="0.6" />
      </>
    )}
  </g>
);

export const LilyBouquetSection: React.FC = () => {
  const [flowers, setFlowers] = useState<BouquetFlower[]>(INITIAL_FLOWERS);
  const [hasDew, setHasDew] = useState(true);
  const [activeWish, setActiveWish] = useState<string>(
    'Tap any lily or rose inside the bouquet to read its tiny wish!'
  );
  const [poppedIdx, setPoppedIdx] = useState<number | null>(null);

  const addFlower = (template: Omit<BouquetFlower, 'id'>) => {
    if (flowers.length >= BOUQUET_SLOTS.length) return;
    soundEngine.playMagicChime(587.33 + flowers.length * 30);
    setFlowers((prev) => [
      ...prev,
      { ...template, id: `added-${Date.now()}-${prev.length}` },
    ]);
    setActiveWish(`Added ${template.name}: ${template.wish}`);
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.65 },
      colors: ['#ffffff', '#fda4af', '#fb7185', '#e9d5ff'],
    });
  };

  const handleTapBloom = (flower: BouquetFlower, idx: number) => {
    soundEngine.playMagicChime(523.25 + idx * 32);
    setPoppedIdx(idx);
    setActiveWish(flower.wish);
    window.setTimeout(() => {
      setPoppedIdx((curr) => (curr === idx ? null : curr));
    }, 550);
  };

  const showerPetals = () => {
    soundEngine.playBloomChime();
    setActiveWish('White lilies & velvet roses blooming just for you, Hini! 🤍🌹');
    confetti({
      particleCount: 105,
      spread: 115,
      origin: { y: 0.55 },
      colors: ['#ffffff', '#fda4af', '#fb7185', '#e9d5ff', '#f5d0fe'],
    });
  };

  return (
    <MorphSection id="bouquet" className="flex flex-col justify-center">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-purple-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
          <Flower2 className="h-3.5 w-3.5" />
          <span>Slide 08 · White Lilies &amp; Roses</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          A White Lily &amp; Rose Bouquet For You 💐
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-purple-100/80 sm:text-base">
          A digital bouquet for uuuuu
        </p>
      </div>

      <div className="scrapbook-card relative mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 rounded-3xl p-6 text-purple-950 sm:p-10 lg:grid-cols-12">
        <div className="pointer-events-none absolute -top-3 left-10 h-6 w-24 -rotate-3 rounded-sm bg-purple-400/60" />
        <div className="pointer-events-none absolute -top-3 right-10 h-6 w-24 rotate-3 rounded-sm bg-rose-300/60" />

        {/* LEFT: Botanical Interactive Bouquet */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-6">
          <div className="relative flex h-[370px] w-full max-w-[350px] items-center justify-center overflow-hidden rounded-3xl border border-purple-200/80 bg-gradient-to-b from-[#f5edff] via-[#faf5ff] to-[#ffeef4] shadow-inner">
            {/* Soft sunlit glow behind bouquet */}
            <div className="pointer-events-none absolute top-6 h-52 w-52 rounded-full bg-white/80 blur-2xl" />

            <motion.svg
              width="340"
              height="360"
              viewBox="0 0 340 360"
              fill="none"
              animate={{ rotate: [-1.2, 1.2, -1.2] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 drop-shadow-[0_18px_30px_rgba(88,28,135,0.18)]"
            >
              <defs>
                <linearGradient id="wrapOuter" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f3e8ff" />
                  <stop offset="55%" stopColor="#d8b4fe" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
                <linearGradient id="wrapInner" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff1f2" />
                  <stop offset="100%" stopColor="#e9d5ff" />
                </linearGradient>
                <linearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="50%" stopColor="#fb7185" />
                  <stop offset="100%" stopColor="#e11d48" />
                </linearGradient>
              </defs>

              {/* Back Wrapping Paper Collar */}
              <path
                d="M60 148 Q110 74 170 64 Q230 74 280 148 L225 268 L115 268 Z"
                fill="url(#wrapInner)"
                stroke="#e9d5ff"
                strokeWidth="1.5"
              />

              {/* Eucalyptus & Fern Foliage Fan */}
              {[
                { x: 90, y: 120, r: -48 },
                { x: 250, y: 120, r: 48 },
                { x: 112, y: 84, r: -26 },
                { x: 228, y: 84, r: 26 },
                { x: 170, y: 66, r: 0 },
              ].map((leaf, i) => (
                <g key={`leaf-${i}`} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r})`}>
                  <ellipse cx="0" cy="-16" rx="11" ry="28" fill="#10b981" opacity="0.65" />
                  <ellipse cx="-8" cy="-4" rx="8" ry="18" transform="rotate(-22)" fill="#34d399" opacity="0.7" />
                  <ellipse cx="8" cy="-4" rx="8" ry="18" transform="rotate(22)" fill="#059669" opacity="0.55" />
                </g>
              ))}

              {/* Stems descending into wrap */}
              {flowers.map((_, idx) => {
                const slot = BOUQUET_SLOTS[idx];
                return (
                  <line
                    key={`stem-${idx}`}
                    x1={slot.x}
                    y1={slot.y + 12}
                    x2="170"
                    y2="262"
                    stroke="#059669"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Baby's breath tiny white dots */}
              {[
                [108, 102], [116, 94], [230, 100], [222, 92],
                [150, 72], [192, 72], [84, 140], [256, 140],
                [146, 144], [195, 144],
              ].map(([bx, by], i) => (
                <circle key={`bb-${i}`} cx={bx} cy={by} r="3" fill="#ffffff" opacity="0.9" />
              ))}

              {/* Interactive Layered Blooms */}
              {flowers.map((flower, idx) => {
                const slot = BOUQUET_SLOTS[idx];
                const isPopped = poppedIdx === idx;
                return (
                  <motion.g
                    key={flower.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: isPopped ? slot.scale * 1.18 : slot.scale,
                      opacity: 1,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    style={{ transformOrigin: `${slot.x}px ${slot.y}px` }}
                    onClick={() => handleTapBloom(flower, idx)}
                    className="cursor-pointer"
                  >
                    <g transform={`translate(${slot.x}, ${slot.y}) rotate(${slot.rot})`}>
                      {flower.kind === 'rose' ? (
                        <BotanicalRose
                          outerColor={flower.outerColor}
                          innerColor={flower.innerColor}
                          accentColor={flower.accentColor}
                          hasDew={hasDew}
                        />
                      ) : (
                        <BotanicalLily
                          outerColor={flower.outerColor}
                          innerColor={flower.innerColor}
                          accentColor={flower.accentColor}
                          hasDew={hasDew}
                        />
                      )}
                    </g>
                  </motion.g>
                );
              })}

              {/* Front Folded Luxury Organza & Lavender Wrap */}
              <path
                d="M74 166 Q128 192 170 176 Q212 192 266 166 L202 332 Q170 342 138 332 Z"
                fill="url(#wrapOuter)"
                opacity="0.95"
              />
              {/* Soft Paper Fold Highlights */}
              <path
                d="M74 166 L170 280 L138 332 Z"
                fill="rgba(255,255,255,0.28)"
              />
              <path
                d="M266 166 L170 280 L202 332 Z"
                fill="rgba(126,34,206,0.16)"
              />

              {/* Satin Ribbon Wrap + Bow + Flowing Tails */}
              <path
                d="M140 245 Q170 256 200 245 L196 258 Q170 268 144 258 Z"
                fill="url(#ribbonGrad)"
              />
              <path d="M166 256 Q150 296 142 320" stroke="#f43f5e" strokeWidth="6" strokeLinecap="round" fill="none" />
              <path d="M174 256 Q190 296 198 320" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" fill="none" />
              <ellipse cx="151" cy="252" rx="19" ry="9" transform="rotate(-18 151 252)" fill="url(#ribbonGrad)" />
              <ellipse cx="189" cy="252" rx="19" ry="9" transform="rotate(18 189 252)" fill="url(#ribbonGrad)" />
              <circle cx="170" cy="252" r="7" fill="#be123c" />

              {/* Hanging Floral Gift Tag */}
              <g transform="translate(202, 260) rotate(12)">
                <line x1="0" y1="-8" x2="4" y2="2" stroke="#be123c" strokeWidth="1.2" />
                <rect x="-14" y="2" width="46" height="24" rx="4" fill="#fffaf5" stroke="#fda4af" strokeWidth="1.2" />
                <text x="9" y="17" textAnchor="middle" fill="#6b21a8" fontSize="9.5" fontWeight="700">
                  For Hini
                </text>
              </g>
            </motion.svg>
          </div>

          {/* Interactive Wish Bubble under Bouquet */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWish}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-3 w-full max-w-[350px] rounded-2xl border border-purple-200 bg-white/85 px-4 py-2.5 text-center text-xs font-medium text-purple-900 shadow-xs"
            >
              {activeWish}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT: Real Bouquet Controls */}
        <div className="space-y-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold tracking-wider text-purple-800 uppercase">
              <Flower2 className="h-3.5 w-3.5 text-rose-500" />
              <span>Fresh Blooms ({flowers.length}/{BOUQUET_SLOTS.length})</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playMagicChime(740);
                  setHasDew((d) => !d);
                }}
                className={`flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  hasDew
                    ? 'bg-sky-100 text-sky-800 ring-1 ring-sky-300'
                    : 'bg-purple-50 text-purple-700 ring-1 ring-purple-200'
                }`}
              >
                <Droplets className="h-3.5 w-3.5" />
                <span>{hasDew ? 'Dewdrops On' : 'Add Dew'}</span>
              </button>

              <button
                type="button"
                onClick={() => setFlowers(INITIAL_FLOWERS)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-purple-100 text-purple-700 transition hover:bg-purple-200"
                title="Reset bouquet"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <h3 className="font-serif-display text-3xl font-bold text-purple-950 sm:text-4xl">
            Picked Especially For Your Special Day
          </h3>

          <p className="text-sm leading-relaxed text-purple-900/80 sm:text-base">
            Remember the day we wrapped that flower bouquet together? Here&apos;s a little digital bouquet made especially for you, with a birthday wish hidden inside every flower.
          </p>

          <div>
            <p className="mb-2 text-xs font-bold text-purple-800 uppercase">
              Add more stems to the bouquet:
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {FLOWER_CATALOG.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => addFlower(item)}
                  disabled={flowers.length >= BOUQUET_SLOTS.length}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-purple-900 shadow-xs transition hover:border-purple-400 hover:bg-purple-50 disabled:opacity-45"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full ring-1 ring-purple-200"
                      style={{ backgroundColor: item.outerColor }}
                    />
                    <span>{item.name}</span>
                  </span>
                  <Plus className="h-3.5 w-3.5 text-purple-600" />
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={showerPetals}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-rose-500 px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:scale-105"
          >
            <Sparkles className="h-4 w-4" />
            <span>Shower White Lilies &amp; Roses 🤍🌹</span>
          </button>
        </div>
      </div>
    </MorphSection>
  );
};
