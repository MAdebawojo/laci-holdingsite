import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  opacity: number;
}

const LACI_CONFETTI_COLORS = [
  '#D5A85B', // Warm Gold
  '#EAD4A8', // Light Gold
  '#173B43', // Deep Teal
  '#286B70', // Healthcare Teal
  '#F4F1E9', // Warm Ivory
  '#F9DF98', // Bright Gold Shimmer
];

export const ConfettiCanvas: React.FC<{
  active: boolean;
  onComplete?: () => void;
}> = ({ active, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    // Generate ~100 elegant confetti ribbons
    const particles: Particle[] = Array.from({ length: 90 }).map(() => {
      const angle = (Math.random() * Math.PI) / 2 + Math.PI / 4; // upward spread
      const speed = Math.random() * 8 + 6;
      return {
        x: width / 2 + (Math.random() - 0.5) * 200,
        y: height * 0.45,
        w: Math.random() * 8 + 5,
        h: Math.random() * 12 + 6,
        color: LACI_CONFETTI_COLORS[Math.floor(Math.random() * LACI_CONFETTI_COLORS.length)],
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
        vy: -Math.sin(angle) * speed,
        angle: Math.random() * 360,
        vAngle: (Math.random() - 0.5) * 8,
        opacity: 1,
      };
    });

    let animationFrameId: number;
    const startTime = performance.now();
    const duration = 2800; // 2.8 seconds

    const render = (now: number) => {
      const elapsed = now - startTime;
      const progress = elapsed / duration;

      ctx.clearRect(0, 0, width, height);

      let aliveCount = 0;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28; // gravity
        p.vx *= 0.985; // air drag
        p.angle += p.vAngle;

        // Fade out during last 30% of duration
        if (progress > 0.7) {
          p.opacity = Math.max(0, 1 - (progress - 0.7) / 0.3);
        }

        if (p.opacity > 0 && p.y < height + 50) {
          aliveCount++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.angle * Math.PI) / 180);
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      });

      if (elapsed < duration && aliveCount > 0) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        if (onComplete) onComplete();
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      aria-hidden="true"
    />
  );
};
