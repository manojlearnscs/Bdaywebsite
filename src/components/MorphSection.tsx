import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface MorphSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Scroll-driven PowerPoint-Morph wrapper:
 * Everything remains clearly visible while smoothly gliding & scaling as you scroll.
 */
export const MorphSection: React.FC<MorphSectionProps> = ({
  id,
  children,
  className = '',
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const scale = useTransform(smooth, [0, 0.18, 0.82, 1], [0.95, 1, 1, 0.96]);
  const opacity = useTransform(smooth, [0, 0.12, 0.88, 1], [0.78, 1, 1, 0.8]);
  const y = useTransform(smooth, [0, 0.2, 0.8, 1], [36, 0, 0, -32]);

  return (
    <section
      id={id}
      ref={ref}
      className={`relative z-10 w-full px-4 py-16 sm:px-8 sm:py-24 lg:px-14 ${className}`}
    >
      <motion.div
        style={{ scale, opacity, y }}
        className="mx-auto w-full max-w-6xl will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
};
