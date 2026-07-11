'use client';

import * as React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Fixed, decorative page background: subtle grid, floating gradient orbs and a
 * cursor-following glow. Purely aesthetic → aria-hidden and pointer-events-none.
 */
export function SiteBackground() {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  React.useEffect(() => {
    const handle = (e: MouseEvent) => {
      mouseX.set(e.clientX - 300);
      mouseY.set(e.clientY - 300);
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, [mouseX, mouseY]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Base grid */}
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-70" />

      {/* Gradient orbs */}
      <div className="absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-primary/20 blur-[130px]" />
      <div className="absolute right-[-15%] top-[20%] h-[480px] w-[480px] rounded-full bg-secondary/20 blur-[140px]" />
      <div className="absolute bottom-[-10%] left-1/3 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[130px]" />

      {/* Cursor glow (desktop) */}
      <motion.div
        className="absolute hidden h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.10),transparent_60%)] lg:block"
        style={{ x: springX, y: springY }}
      />

      {/* Top vignette to keep header legible */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
    </div>
  );
}
