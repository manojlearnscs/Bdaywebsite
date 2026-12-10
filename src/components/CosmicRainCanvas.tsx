import React, { useEffect, useRef } from 'react';

interface CosmicRainCanvasProps {
  rainEnabled: boolean;
  skyMood?: 'cosmos' | 'rain' | 'meteor';
}

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
}

interface Firefly {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  hue: string;
}

interface Petal {
  x: number;
  y: number;
  w: number;
  h: number;
  vy: number;
  vx: number;
  angle: number;
  vAngle: number;
  color: string;
}

interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
  opacity: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

export const CosmicRainCanvas: React.FC<CosmicRainCanvasProps> = ({
  rainEnabled,
  skyMood = 'cosmos',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rainRef = useRef(rainEnabled);
  const moodRef = useRef(skyMood);

  useEffect(() => {
    rainRef.current = rainEnabled;
  }, [rainEnabled]);

  useEffect(() => {
    moodRef.current = skyMood;
  }, [skyMood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Twinkling stars
    const stars: Star[] = Array.from({ length: 140 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.9 + 0.5,
      alpha: Math.random() * 0.8 + 0.25,
      speed: Math.random() * 0.025 + 0.008,
      phase: Math.random() * Math.PI * 2,
    }));

    // Floating glowing firefly/bokeh orbs
    const fireflies: Firefly[] = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 3 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.25 - Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      hue: i % 3 === 0 ? '233, 213, 255' : i % 3 === 1 ? '251, 182, 206' : '255, 255, 255',
    }));

    // Drifting white lily & rose petals
    const petals: Petal[] = Array.from({ length: 22 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      w: 6 + Math.random() * 6,
      h: 3.5 + Math.random() * 3.5,
      vy: 0.45 + Math.random() * 0.65,
      vx: (Math.random() - 0.35) * 0.55,
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 0.025,
      color:
        i % 3 === 0
          ? 'rgba(255, 255, 255, 0.48)'
          : i % 3 === 1
            ? 'rgba(253, 164, 175, 0.48)'
            : 'rgba(233, 213, 255, 0.48)',
    }));

    // Rain drops
    const drops: Drop[] = Array.from({ length: 110 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: Math.random() * 18 + 12,
      speed: Math.random() * 6 + 9,
      opacity: Math.random() * 0.3 + 0.14,
    }));

    const shootingStars: ShootingStar[] = [];
    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Stars
      for (const s of stars) {
        const twinkle = 0.4 + 0.6 * Math.sin(tick * s.speed + s.phase);
        ctx.beginPath();
        ctx.arc(s.x % width, s.y % height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 245, 255, ${s.alpha * twinkle})`;
        ctx.fill();
      }

      // Floating glowing fireflies / bokeh
      for (const f of fireflies) {
        f.x += f.vx + Math.sin(tick * 0.015 + f.phase) * 0.2;
        f.y += f.vy;
        if (f.y < -20) {
          f.y = height + 20;
          f.x = Math.random() * width;
        }
        if (f.x < -20) f.x = width + 20;
        if (f.x > width + 20) f.x = -20;

        const glow = 0.25 + 0.35 * Math.sin(tick * 0.03 + f.phase);
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.5);
        grad.addColorStop(0, `rgba(${f.hue}, ${glow})`);
        grad.addColorStop(1, `rgba(${f.hue}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting white lily & rose petals
      for (const p of petals) {
        p.x += p.vx + Math.sin(tick * 0.02 + p.angle) * 0.35;
        p.y += p.vy;
        p.angle += p.vAngle;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.w, p.h, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Shooting stars
      const meteorChance = moodRef.current === 'meteor' ? 0.035 : 0.014;
      if (Math.random() < meteorChance && shootingStars.length < 4) {
        shootingStars.push({
          x: Math.random() * width * 0.8,
          y: Math.random() * height * 0.4,
          vx: 9 + Math.random() * 6,
          vy: 4 + Math.random() * 3,
          len: 70 + Math.random() * 50,
          life: 0,
          maxLife: 45,
        });
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;

        const progress = st.life / st.maxLife;
        const alpha = progress < 0.3 ? progress / 0.3 : 1 - (progress - 0.3) / 0.7;

        const grad = ctx.createLinearGradient(
          st.x,
          st.y,
          st.x - st.vx * (st.len / 12),
          st.y - st.vy * (st.len / 12)
        );
        grad.addColorStop(0, `rgba(255, 245, 250, ${alpha})`);
        grad.addColorStop(1, 'rgba(255, 245, 250, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * (st.len / 12), st.y - st.vy * (st.len / 12));
        ctx.stroke();

        if (st.life >= st.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      // Gentle rain overlay
      if (rainRef.current || moodRef.current === 'rain') {
        ctx.lineWidth = 1.1;
        for (const d of drops) {
          ctx.strokeStyle = `rgba(196, 181, 253, ${d.opacity})`;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - 2.5, d.y + d.len);
          ctx.stroke();

          d.x -= 1.2;
          d.y += d.speed;

          if (d.y > height) {
            d.y = -20;
            d.x = Math.random() * (width + 60);
          }
          if (d.x < -20) {
            d.x = width + 10;
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
};
