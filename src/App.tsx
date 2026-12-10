import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { birthdayConfig } from './data/birthdayConfig';
import { CosmicRainCanvas } from './components/CosmicRainCanvas';
import { MorphBackdropAndNav, SECTIONS } from './components/MorphBackdropAndNav';
import { MusicAndRainBar } from './components/MusicAndRainBar';
import { LilyEntranceOverlay } from './components/LilyEntranceOverlay';
import { HeroSection } from './components/HeroSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { TimelineSection } from './components/TimelineSection';
import { ThrowbackVideoSection } from './components/ThrowbackVideoSection';
import { SayCheeseSection } from './components/SayCheeseSection';
import { BalloonPopSection } from './components/BalloonPopSection';
import { ScooterRideSection } from './components/ScooterRideSection';
import { HerUniverseSection } from './components/HerUniverseSection';
import { ConstellationSection } from './components/ConstellationSection';
import { LilyBouquetSection } from './components/LilyBouquetSection';
import { MusicVinylSection } from './components/MusicVinylSection';
import { LetterBoxSection } from './components/LetterBoxSection';
import { soundEngine } from './utils/soundEngine';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [entranceDone, setEntranceDone] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [rainEnabled, setRainEnabled] = useState<boolean>(
    birthdayConfig.music.enableRainAmbienceByDefault
  );
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  // Only play Blue - Yung Kai (/music/blue-yung-kai.mp3), unmuted
  const startMusicUnmuted = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.muted = false;
      audio.volume = 0.85;
      await audio.play();
      setIsMusicPlaying(true);
    } catch {
      setIsMusicPlaying(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = false;
    audio.volume = 0.85;

    audio
      .play()
      .then(() => {
        setIsMusicPlaying(true);
      })
      .catch(() => {
        const unlock = () => {
          const el = audioRef.current;
          if (!el) return;
          el.muted = false;
          el.volume = 0.85;
          el.play()
            .then(() => {
              setIsMusicPlaying(true);
              window.removeEventListener('pointerdown', unlock);
              window.removeEventListener('keydown', unlock);
            })
            .catch(() => {});
        };
        window.addEventListener('pointerdown', unlock, { passive: true });
        window.addEventListener('keydown', unlock, { passive: true });
      });

    return () => {
      audio.pause();
    };
  }, []);

  const toggleMusic = async () => {
    if (isMusicPlaying) {
      audioRef.current?.pause();
      setIsMusicPlaying(false);
      return;
    }
    await startMusicUnmuted();
  };

  // Smooth Lenis inertia scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active slide
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.3 }
    );

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [entranceDone]);

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.3 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleRain = () => {
    const next = !rainEnabled;
    setRainEnabled(next);
    soundEngine.toggleRain(next);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full text-slate-100">
        {/* Dedicated unmuted song player (only Blue - Yung Kai) */}
        <audio
          ref={audioRef}
          src={birthdayConfig.music.audioSrc}
          preload="auto"
          loop
          playsInline
        />

        {/* Opening Lily Entrance -> 2s Fullscreen Flower Bloom -> Happy Birthday Hini */}
        {!entranceDone && (
          <LilyEntranceOverlay
            onStartMusic={startMusicUnmuted}
            onComplete={() => setEntranceDone(true)}
          />
        )}

        {/* Starfield + Shooting Stars + Gentle Rain Canvas */}
        <CosmicRainCanvas rainEnabled={rainEnabled} skyMood="cosmos" />

        {/* PPT-Morph Lavender Backdrop & Slide Rail */}
        <MorphBackdropAndNav
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        {/* Floating Music & Rain Control Bar */}
        <MusicAndRainBar
          isPlaying={isMusicPlaying}
          usingFallback={false}
          onToggleMusic={toggleMusic}
          rainEnabled={rainEnabled}
          onToggleRain={handleToggleRain}
        />

        {/* 12 Lavender Scrapbook Story Sections */}
        <main>
          <HeroSection onScrollTo={handleNavigate} entranceDone={entranceDone} />
          <PhotoGallerySection />
          <TimelineSection />
          <ThrowbackVideoSection
            onVideoPlay={() => {
              if (isMusicPlaying) {
                audioRef.current?.pause();
                setIsMusicPlaying(false);
              }
            }}
          />
          <SayCheeseSection />
          <BalloonPopSection />
          <ScooterRideSection
            rainEnabled={rainEnabled}
            onToggleRain={handleToggleRain}
          />
          <HerUniverseSection />
          <ConstellationSection />
          <LilyBouquetSection />
          <MusicVinylSection
            isPlaying={isMusicPlaying}
            usingFallback={false}
            onToggleMusic={toggleMusic}
          />
          <LetterBoxSection />
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-purple-200/15 py-8 text-center text-xs text-purple-200/75">
          <p>
            Made by Mano to my <span className="font-semibold text-purple-200">FAVVVVV Hini</span> 💜
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
