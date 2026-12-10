import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { LilySvg, RoseSvg } from './CuteIllustrations';

export interface SectionNavItem {
  id: string;
  label: string;
  num: string;
}

export const SECTIONS: SectionNavItem[] = [
  { id: 'hero', label: 'Birthday', num: '01' },
  { id: 'gallery', label: 'Fav Human', num: '02' },
  { id: 'timeline', label: 'Timeline', num: '03' },
  { id: 'throwback', label: 'Throwback', num: '04' },
  { id: 'camera', label: 'Say Cheese', num: '05' },
  { id: 'balloons', label: 'Pop Balloons', num: '06' },
  { id: 'scooter', label: 'Rainy Ride', num: '07' },
  { id: 'universe', label: 'Play Studio', num: '08' },
  { id: 'wishes', label: 'Space & Moon', num: '09' },
  { id: 'bouquet', label: 'Lily & Rose', num: '10' },
  { id: 'music', label: 'Dedicated Song', num: '11' },
  { id: 'letter', label: 'Open Letter', num: '12' },
];

interface MorphBackdropAndNavProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export const MorphBackdropAndNav: React.FC<MorphBackdropAndNavProps> = ({
  activeSection,
  onNavigate,
}) => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // PPT-Morph glowing lavender moon orb moving across slides
  const orbX = useTransform(
    smoothProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    ['72vw', '8vw', '78vw', '12vw', '70vw', '46vw']
  );
  const orbY = useTransform(
    smoothProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    ['12vh', '22vh', '16vh', '65vh', '18vh', '12vh']
  );
  const orbScale = useTransform(
    smoothProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [1.1, 0.75, 1.0, 0.85, 1.2, 0.9]
  );
  const orbRotate = useTransform(smoothProgress, [0, 1], [0, 260]);

  // Morphing floating rotating white lily across screen
  const lilyX = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ['8vw', '82vw', '14vw', '80vw', '16vw']
  );
  const lilyY = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ['72vh', '18vh', '76vh', '24vh', '68vh']
  );
  const lilyRotate = useTransform(smoothProgress, [0, 1], [0, 360]);

  // Morphing floating rose
  const roseX = useTransform(
    smoothProgress,
    [0, 0.3, 0.6, 1],
    ['84vw', '10vw', '84vw', '75vw']
  );
  const roseY = useTransform(
    smoothProgress,
    [0, 0.3, 0.6, 1],
    ['76vh', '70vh', '22vh', '78vh']
  );
  const roseRotate = useTransform(smoothProgress, [0, 1], [0, -280]);

  const nebulaX = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ['-10vw', '60vw', '10vw', '65vw', '20vw']
  );
  const nebulaY = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ['45vh', '60vh', '30vh', '20vh', '55vh']
  );

  return (
    <>
      {/* Top Progress Ribbon */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/10">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-purple-300 via-fuchsia-400 to-rose-400"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      {/* Persistent Animated & Morphing Lavender Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Breathing Aurora Nebula 1 */}
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.22, 0.36, 0.22] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute h-[500px] w-[500px] rounded-full bg-purple-500/25 blur-[130px]"
          style={{ x: nebulaX, y: nebulaY }}
        />

        {/* Breathing Rose-Lavender Glow 2 */}
        <motion.div
          animate={{
            x: ['10vw', '25vw', '10vw'],
            y: ['15vh', '30vh', '15vh'],
            opacity: [0.14, 0.24, 0.14],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute h-[380px] w-[380px] rounded-full bg-rose-400/20 blur-[120px]"
        />

        {/* Morphing Crescent / Ringed Lavender Planet */}
        <motion.div
          className="absolute flex h-40 w-40 items-center justify-center sm:h-52 sm:w-52"
          style={{
            x: orbX,
            y: orbY,
            scale: orbScale,
            rotate: orbRotate,
          }}
        >
          <div className="relative h-28 w-28 rounded-full bg-gradient-to-br from-purple-200/30 via-fuchsia-300/20 to-indigo-400/20 shadow-[0_0_80px_rgba(192,132,252,0.3)] backdrop-blur-sm sm:h-36 sm:w-36">
            <div className="absolute inset-2 rounded-full border border-purple-200/25" />
          </div>
          <div className="absolute h-12 w-48 rounded-full border border-purple-200/25 sm:w-60" />
        </motion.div>

        {/* Floating Rotating White Lily */}
        <motion.div
          className="absolute opacity-55"
          style={{
            x: lilyX,
            y: lilyY,
            rotate: lilyRotate,
          }}
        >
          <LilySvg size={74} />
        </motion.div>

        {/* Floating Rotating Rose */}
        <motion.div
          className="absolute opacity-45"
          style={{
            x: roseX,
            y: roseY,
            rotate: roseRotate,
          }}
        >
          <RoseSvg size={60} />
        </motion.div>

        {/* Global Floating Little Gift Boxes, Birthday Cakes & Little Hearts */}
        {[
          { icon: '🎁', left: '5%', top: '26%', size: 'text-2xl', dur: 6.2, delay: 0.1 },
          { icon: '🎂', left: '92%', top: '32%', size: 'text-2xl', dur: 6.8, delay: 0.8 },
          { icon: '💜', left: '9%', top: '58%', size: 'text-lg', dur: 5.0, delay: 0.4 },
          { icon: '🎁', left: '89%', top: '74%', size: 'text-xl', dur: 5.9, delay: 1.2 },
          { icon: '🩷', left: '16%', top: '86%', size: 'text-base', dur: 4.7, delay: 0.6 },
          { icon: '🎂', left: '8%', top: '12%', size: 'text-xl', dur: 6.4, delay: 1.5 },
          { icon: '❤️', left: '86%', top: '15%', size: 'text-base', dur: 5.2, delay: 0.9 },
          { icon: '💜', left: '78%', top: '52%', size: 'text-sm', dur: 4.5, delay: 0.3 },
        ].map((charm, idx) => (
          <motion.span
            key={`global-charm-${idx}`}
            style={{ left: charm.left, top: charm.top }}
            animate={{
              y: [0, -18, 0],
              rotate: [-8, 8, -8],
              opacity: [0.35, 0.72, 0.35],
            }}
            transition={{
              duration: charm.dur,
              delay: charm.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute select-none drop-shadow-[0_4px_12px_rgba(216,180,254,0.35)] ${charm.size}`}
          >
            {charm.icon}
          </motion.span>
        ))}
      </div>

      {/* Side Presentation Slide Navigation */}
      <nav
        aria-label="Scrapbook slide navigation"
        className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 md:flex lg:right-6"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => onNavigate(sec.id)}
              className="group flex cursor-pointer items-center gap-2.5"
              aria-label={`Jump to ${sec.label}`}
            >
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide transition-all ${
                  isActive
                    ? activeSection === 'hero'
                      ? 'bg-[#4a2b6e]/90 text-white opacity-100 shadow-sm backdrop-blur-md'
                      : 'bg-purple-300/25 text-purple-100 opacity-100 backdrop-blur-md'
                    : 'bg-purple-950/75 text-purple-200 opacity-0 group-hover:opacity-100'
                }`}
              >
                {sec.num} · {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? activeSection === 'hero'
                      ? 'h-3.5 w-3.5 bg-[#5c3787] shadow-[0_0_10px_rgba(92,55,135,0.55)]'
                      : 'h-3.5 w-3.5 bg-gradient-to-tr from-purple-300 to-rose-300 shadow-[0_0_12px_rgba(216,180,254,0.9)]'
                    : activeSection === 'hero'
                      ? 'h-2 w-2 bg-[#7e56a8]/35 group-hover:scale-125 group-hover:bg-[#5c3787]'
                      : 'h-2 w-2 bg-purple-200/35 group-hover:scale-125 group-hover:bg-purple-200/80'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
};
