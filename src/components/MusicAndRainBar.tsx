import React from 'react';
import { CloudRain, Music, Pause, Play, Sparkles, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { birthdayConfig } from '../data/birthdayConfig';
import { soundEngine } from '../utils/soundEngine';

interface MusicAndRainBarProps {
  isPlaying: boolean;
  usingFallback: boolean;
  onToggleMusic: () => void;
  rainEnabled: boolean;
  onToggleRain: () => void;
}

export const MusicAndRainBar: React.FC<MusicAndRainBarProps> = ({
  isPlaying,
  usingFallback,
  onToggleMusic,
  rainEnabled,
  onToggleRain,
}) => {
  const triggerSparkleConfetti = () => {
    soundEngine.playMagicChime(659.25);
    confetti({
      particleCount: 70,
      spread: 85,
      origin: { y: 0.15, x: 0.85 },
      colors: ['#e9d5ff', '#c084fc', '#a855f7', '#f472b6', '#fde047'],
    });
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-wrap items-center gap-2 rounded-full border border-purple-200/20 bg-[#1a0f33]/80 px-3 py-2 shadow-2xl shadow-purple-950/60 backdrop-blur-xl sm:top-6 sm:right-6">
      <button
        onClick={onToggleMusic}
        className="group flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-500/30 to-fuchsia-500/25 px-3 py-1.5 text-xs font-medium text-purple-100 ring-1 ring-purple-300/35 transition hover:from-purple-500/45 hover:to-fuchsia-500/40"
        title={
          usingFallback
            ? 'Playing built-in music box! Drop MP3 at public/music/favorite-song.mp3'
            : `Play ${birthdayConfig.music.songTitle}`
        }
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-300 text-purple-950 shadow-sm transition group-hover:scale-105">
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
        </span>
        <div className="hidden text-left sm:block">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold leading-tight text-white">
            <Music className="h-3 w-3 text-purple-300" />
            <span className="max-w-[130px] truncate">
              {usingFallback ? 'Music Box Preview' : birthdayConfig.music.songTitle}
            </span>
          </div>
          <div className="max-w-[145px] truncate text-[10px] text-purple-200/75">
            {isPlaying
              ? usingFallback
                ? 'Add MP3 in public/music/'
                : 'Playing unmuted ♪'
              : 'Tap to play song'}
          </div>
        </div>
        {isPlaying && <Volume2 className="h-3.5 w-3.5 animate-pulse text-purple-200" />}
      </button>

      <button
        onClick={onToggleRain}
        className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
          rainEnabled
            ? 'bg-indigo-400/35 text-indigo-100 ring-1 ring-indigo-300/50'
            : 'bg-white/5 text-purple-200 ring-1 ring-white/15 hover:bg-white/15'
        }`}
        title="Toggle falling rain & cozy rain sound"
      >
        <CloudRain className={`h-3.5 w-3.5 ${rainEnabled ? 'text-sky-200' : 'text-purple-300'}`} />
        <span className="hidden md:inline">{rainEnabled ? 'Rain On' : 'Rain'}</span>
      </button>

      <button
        onClick={triggerSparkleConfetti}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-purple-400/20 text-purple-200 ring-1 ring-purple-300/35 transition hover:scale-105 hover:bg-purple-400/35"
        title="Throw lavender confetti!"
      >
        <Sparkles className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
