import React from 'react';
import { motion } from 'framer-motion';
import { Film } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { MorphSection } from './MorphSection';
import { LilySvg, RoseSvg } from './CuteIllustrations';

interface ThrowbackVideoSectionProps {
  onVideoPlay?: () => void;
}

export const ThrowbackVideoSection: React.FC<ThrowbackVideoSectionProps> = ({
  onVideoPlay,
}) => {
  return (
    <MorphSection id="throwback" className="flex flex-col justify-center">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-purple-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
          <Film className="h-3.5 w-3.5" />
          <span>Slide 04 · Little Throwback Reels</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          {birthdayConfig.throwbackVideo.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-purple-100/80 sm:text-base">
          {birthdayConfig.throwbackVideo.subtitle}
        </p>
      </div>

      {/* 2x2 Lavender Scrapbook Film Grid for all 4 real videos */}
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
        {birthdayConfig.throwbackVideo.clips.map((clip, idx) => (
          <motion.div
            key={clip.id}
            initial={{ opacity: 0, y: 24, rotate: idx % 2 === 0 ? -1.2 : 1.2 }}
            whileInView={{ opacity: 1, y: 0, rotate: idx % 2 === 0 ? -1 : 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            whileHover={{ rotate: 0, y: -4 }}
            className="scrapbook-card relative rounded-3xl p-4 text-purple-950 sm:p-5"
          >
            {/* Washi Tape */}
            <div
              className={`pointer-events-none absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rounded-sm shadow-xs ${
                idx % 2 === 0 ? '-rotate-2 bg-purple-400/60' : 'rotate-2 bg-rose-300/65'
              }`}
            />

            {idx === 0 && (
              <div className="pointer-events-none absolute -top-5 -right-4 hidden sm:block">
                <LilySvg size={50} spin />
              </div>
            )}
            {idx === 3 && (
              <div className="pointer-events-none absolute -bottom-4 -right-4 hidden sm:block">
                <RoseSvg size={44} />
              </div>
            )}

            {/* Top Film Strip Holes */}
            <div className="mb-2.5 flex justify-between gap-1.5 px-1">
              {Array.from({ length: 8 }).map((_, h) => (
                <div key={`top-${h}`} className="h-2 w-4 rounded-sm bg-purple-950/20" />
              ))}
            </div>

            {/* Real MP4 Video Player */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-purple-300/70 bg-[#140a29] shadow-inner">
              <video
                src={clip.src}
                controls
                playsInline
                preload="metadata"
                onPlay={onVideoPlay}
                className="h-full w-full bg-[#120926] object-contain"
              />
            </div>

            {/* Bottom Film Strip Holes */}
            <div className="mt-2.5 flex justify-between gap-1.5 px-1">
              {Array.from({ length: 8 }).map((_, h) => (
                <div key={`bot-${h}`} className="h-2 w-4 rounded-sm bg-purple-950/20" />
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between px-1">
              <p className="font-script text-2xl font-bold text-purple-950">
                {clip.caption}
              </p>
              <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-bold text-purple-800 uppercase">
                Clip 0{idx + 1}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </MorphSection>
  );
};
