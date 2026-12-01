import { useEffect, useRef } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  radius: number;
}

/**
 * Subtle Lusion "ScreenPaint" chromatic fluid cursor aura over clean off-white canvas.
 * Never obscures typography; leaves a fleeting cobalt/cyan watercolor distortion wake.
 */
export function CursorTrailCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const points: TrailPoint[] = [];
    let lastX = -200;
    let lastY = -200;

    const pushPoint = (x: number, y: number) => {
      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);
      if (lastX > -100 && dist > 3) {
        points.push({
          x,
          y,
          vx: Math.max(-18, Math.min(18, dx * 0.25)),
          vy: Math.max(-18, Math.min(18, dy * 0.25)),
          life: 1.0,
          radius: Math.min(115, 48 + dist * 1.1),
        });
        if (points.length > 36) points.shift();
      }
      lastX = x;
      lastY = y;
    };

    const onMouseMove = (e: MouseEvent) => pushPoint(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) pushPoint(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    let rafId: number;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i];
        p.x += p.vx * 0.14;
        p.y += p.vy * 0.14;
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.life -= 0.022;

        if (p.life <= 0) {
          points.splice(i, 1);
          continue;
        }

        const r = p.radius * (1.25 - p.life * 0.25);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        grad.addColorStop(0, `rgba(26, 47, 251, ${(0.085 * p.life).toFixed(4)})`);
        grad.addColorStop(0.45, `rgba(56, 189, 248, ${(0.055 * p.life).toFixed(4)})`);
        grad.addColorStop(1, 'rgba(240, 241, 250, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="cursor-trail-canvas"
      aria-hidden="true"
    />
  );
}

export default CursorTrailCanvas;
