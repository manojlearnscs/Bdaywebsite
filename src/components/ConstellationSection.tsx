import React from 'react';
import { motion } from 'framer-motion';
import { MoonStar } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { MorphSection } from './MorphSection';

export const ConstellationSection: React.FC = () => {
  return (
    <MorphSection id="wishes" className="flex flex-col justify-center">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-purple-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
          <MoonStar className="h-3.5 w-3.5" />
          <span>Slide 07 · Under the Moon &amp; Stars</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          {birthdayConfig.spaceTitle}
        </h2>
      </div>

      {/* Centerpiece Message: How Beautiful She Is */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-purple-200/30 bg-gradient-to-br from-purple-500/20 via-fuchsia-500/15 to-indigo-500/20 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12"
      >
        {/* Glowing Crescent Moon Accent */}
        <div className="pointer-events-none absolute top-5 right-6 h-12 w-12 rounded-full bg-purple-100/80 shadow-[0_0_35px_rgba(233,213,255,0.7)]" />
        <div className="pointer-events-none absolute top-4 right-3 h-10 w-10 rounded-full bg-[#241345]" />

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-300/20 text-purple-200 shadow-inner">
          <MoonStar className="h-7 w-7" />
        </div>
        <h3 className="font-serif-display text-2xl font-semibold text-purple-100 sm:text-3xl">
          {birthdayConfig.beautyTributeTitle}
        </h3>
        <p className="font-serif-display mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/95 italic sm:text-xl">
          “{birthdayConfig.beautyTributeMessage}”
        </p>
      </motion.div>
    </MorphSection>
  );
};
