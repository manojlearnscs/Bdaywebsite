import React from 'react';
import { motion } from 'framer-motion';
import { Disc3, Music, Pause, Play, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import { MorphSection } from './MorphSection';
import { LilySvg, RoseSvg } from './CuteIllustrations';

interface MusicVinylSectionProps {
  isPlaying: boolean;
  usingFallback: boolean;
  onToggleMusic: () => void;
}

export const MusicVinylSection: React.FC<MusicVinylSectionProps> = ({
  isPlaying,
  usingFallback,
  onToggleMusic,
}) => {
  return (
    <MorphSection id="music" className="flex flex-col justify-center">
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-purple-400/15 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
          <Disc3 className="h-3.5 w-3.5" />
          <span>Slide 11 · The Song I Dedicate To You</span>
        </div>
        <h2 className="font-serif-display text-4xl font-semibold text-white sm:text-5xl">
          The Song I Dedicate To You 🎵
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-purple-100/80 sm:text-base">
          Put on your headphones, let the rain fall softly, and listen to this song dedicated especially to your birthday.
        </p>
      </div>

      {/* Turntable Showcase Card */}
      <div className="relative mx-auto grid w-full max-w-4xl grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-purple-300/25 bg-gradient-to-br from-[#27154b]/90 via-[#1f103d]/90 to-[#160b2e]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-10 md:grid-cols-12">
        {/* Corner White Lily & Rose */}
        <div className="pointer-events-none absolute -top-5 -right-5 opacity-65">
          <LilySvg size={72} spin />
        </div>
        <div className="pointer-events-none absolute -bottom-4 -left-4 opacity-50">
          <RoseSvg size={64} />
        </div>

        {/* LEFT: Rotating Black Vinyl Turntable */}
        <div className="relative flex items-center justify-center md:col-span-6">
          <div className="relative flex h-64 w-64 items-center justify-center rounded-3xl border border-purple-200/20 bg-gradient-to-br from-[#341c63] to-[#170c2e] p-5 shadow-[0_25px_60px_rgba(0,0,0,0.65)] sm:h-72 sm:w-72">
            {/* Spinning Black Vinyl Record */}
            <div
              className={`relative flex h-52 w-52 items-center justify-center rounded-full bg-gradient-to-br from-zinc-900 via-black to-zinc-800 shadow-[0_14px_40px_rgba(0,0,0,0.85)] sm:h-60 sm:w-60 ${
                isPlaying ? 'animate-spin-vinyl' : ''
              }`}
            >
              {/* Vinyl Grooves */}
              <div className="absolute inset-2.5 rounded-full border border-white/10" />
              <div className="absolute inset-6 rounded-full border border-white/10" />
              <div className="absolute inset-9 rounded-full border border-white/10" />
              <div className="absolute inset-12 rounded-full border border-white/10" />
              <div className="absolute inset-16 rounded-full border border-white/10" />
              {/* Gloss shine */}
              <div className="pointer-events-none absolute inset-1 rounded-full bg-gradient-to-tr from-transparent via-white/15 to-transparent" />

              {/* Center Lavender Label */}
              <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-full bg-gradient-to-br from-purple-200 via-fuchsia-200 to-rose-200 text-purple-950 shadow-inner sm:h-22 sm:w-22">
                <span className="font-script text-lg font-bold leading-none">Hini</span>
                <span className="mt-0.5 text-[8px] font-bold tracking-widest uppercase">
                  Side A
                </span>
                <div className="mt-1 h-3 w-3 rounded-full bg-zinc-950 ring-2 ring-purple-100" />
              </div>
            </div>

            {/* Pivoting Tonearm */}
            <motion.div
              animate={{ rotate: isPlaying ? 24 : 2 }}
              transition={{ duration: 0.6, type: 'spring' }}
              style={{ transformOrigin: 'top center' }}
              className="pointer-events-none absolute top-4 right-5 h-28 w-2.5 rounded-full bg-gradient-to-b from-purple-100 to-slate-400 shadow-lg"
            >
              <div className="absolute -top-2 -left-2 h-6 w-6 rounded-full border-2 border-purple-200 bg-slate-800" />
              <div className="absolute -bottom-1 -left-0.5 h-5 w-3.5 rounded-sm bg-rose-300" />
            </motion.div>
          </div>
        </div>

        {/* RIGHT: Track Info, Animated Equalizer & Play Button */}
        <div className="relative z-10 flex flex-col items-center text-center md:col-span-6 md:items-start md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-300/15 px-3.5 py-1 text-xs font-semibold text-purple-200 ring-1 ring-purple-300/30">
            <Music className="h-3.5 w-3.5 text-rose-300" />
            <span>{isPlaying ? 'Now Playing' : 'Paused'}</span>
          </div>

          <h3 className="font-serif-display mt-4 text-3xl font-bold text-white sm:text-4xl">
            {usingFallback ? 'Birthday Music Box' : birthdayConfig.music.songTitle}
          </h3>
          <p className="mt-1 text-sm text-purple-200/80">
            {usingFallback
              ? 'Built-in preview playing'
              : `${birthdayConfig.music.artistName} · For Hini’s Birthday`}
          </p>

          {/* Animated Soundwave Equalizer */}
          <div className="my-6 flex h-10 items-end gap-1.5">
            {Array.from({ length: 14 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-2 rounded-full bg-gradient-to-t from-purple-400 via-fuchsia-300 to-rose-200"
                animate={
                  isPlaying
                    ? { height: [8, 18 + ((i * 11) % 22), 10, 28 - ((i * 5) % 14), 8] }
                    : { height: 6 }
                }
                transition={{
                  duration: 0.9 + (i % 4) * 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.06,
                }}
              />
            ))}
          </div>

          <p className="mb-6 max-w-md text-sm leading-relaxed text-purple-100/90 sm:text-base">
            Here&apos;s a little song for you, Hiniii!
            <br />
            Hope it brings a smile to your face. 💜
          </p>

          <button
            onClick={onToggleMusic}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-300 via-fuchsia-200 to-rose-200 px-7 py-3.5 text-sm font-bold text-purple-950 shadow-xl transition hover:scale-105"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4" />
                <span>Pause Song</span>
              </>
            ) : (
              <>
                <Play className="ml-0.5 h-4 w-4" />
                <span>Spin &amp; Play Song</span>
              </>
            )}
            <Sparkles className="h-4 w-4 text-purple-700" />
          </button>
        </div>
      </div>
    </MorphSection>
  );
};
