import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { CalendarHeart } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { MorphSection } from './MorphSection';
import { LilySvg } from './CuteIllustrations';

export const TimelineSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 75%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  });

  return (
    <MorphSection id="timeline" className="flex flex-col justify-center">
      {/* Header */}
      <div className="mb-12 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-purple-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
          <CalendarHeart className="h-3.5 w-3.5" />
          <span>Slide 03 · Our Story Chapters</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          {birthdayConfig.timelineTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-purple-100/80 sm:text-base">
          {birthdayConfig.timelineSubtitle}
        </p>
      </div>

      {/* Scroll-Driven Lavender Scrapbook Timeline */}
      <div ref={containerRef} className="relative mx-auto w-full max-w-4xl">
        {/* Background static track */}
        <div className="absolute top-2 bottom-2 left-6 w-1 rounded-full bg-purple-300/15 md:left-1/2 md:-translate-x-1/2" />
        {/* Animated filling gradient line on scroll */}
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
          className="absolute top-2 bottom-2 left-6 w-1 rounded-full bg-gradient-to-b from-purple-300 via-fuchsia-400 to-rose-400 shadow-[0_0_14px_rgba(216,180,254,0.65)] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-10">
          {birthdayConfig.timeline.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={item.id}
                className={`relative flex items-center md:justify-between ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Center Milestone Node */}
                <motion.div
                  initial={{ scale: 0.7, opacity: 0.5 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.35 }}
                  className="absolute left-6 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-purple-200 bg-[#2a1554] text-lg shadow-[0_0_18px_rgba(192,132,252,0.55)] md:left-1/2"
                >
                  {item.emoji}
                </motion.div>

                {/* Spacer on opposite side for desktop alternating layout */}
                <div className="hidden md:block md:w-[45%]" />

                {/* Scrapbook Milestone Card */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -28 : 28, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.55, type: 'spring', stiffness: 130, damping: 18 }}
                  whileHover={{ y: -4, scale: 1.015 }}
                  className="scrapbook-card relative ml-14 w-full rounded-2xl p-5 text-purple-950 md:ml-0 md:w-[45%] sm:p-6"
                >
                  {/* Washi Tape */}
                  <div
                    className={`pointer-events-none absolute -top-2.5 left-6 h-5 w-20 rounded-sm shadow-xs ${
                      idx % 2 === 0
                        ? '-rotate-2 bg-purple-400/60'
                        : 'rotate-2 bg-rose-300/65'
                    }`}
                  />

                  {idx === birthdayConfig.timeline.length - 1 && (
                    <div className="pointer-events-none absolute -top-5 -right-4">
                      <LilySvg size={48} spin />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-wider text-purple-600 uppercase">
                      {item.date}
                    </span>
                    <span className="rounded-full bg-purple-200/75 px-2.5 py-0.5 text-[10px] font-bold text-purple-900">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-2 text-2xl font-bold text-purple-950">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-purple-900/85 sm:text-sm">
                    {item.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </MorphSection>
  );
};
