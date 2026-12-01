import React, { useRef, useEffect, useState } from 'react';
import { useSound } from './Audio';
import { Sparkles, RefreshCw, Plus } from './Icons';

interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  hue: number;
  opacity: number;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

export function BubblePlayground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { playChime } = useSound();

  const [poppedCount, setPoppedCount] = useState(0);
  const [bubbleCount, setBubbleCount] = useState(36);

  const bubblesRef = useRef<Bubble[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: -1000, y: -1000, active: false });

  // Initialize bubbles
  const createBubble = (width: number, height: number, fromBottom = false): Bubble => {
    const radius = Math.random() * 26 + 22; // 22px to 48px
    return {
      x: Math.random() * (width - radius * 2) + radius,
      y: fromBottom ? height + radius + Math.random() * 50 : Math.random() * (height - radius * 2) + radius,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -(Math.random() * 0.8 + 0.4), // upward buoyancy
      radius,
      baseRadius: radius,
      hue: Math.random() > 0.5 ? 215 + Math.random() * 30 : 270 + Math.random() * 30, // serene blue / violet
      opacity: Math.random() * 0.35 + 0.5,
      phase: Math.random() * Math.PI * 2,
    };
  };

  // Burst bubble into sparkle particles
  const burstBubble = (b: Bubble) => {
    playChime(Math.floor(b.radius) % 7);
    setPoppedCount((prev) => prev + 1);

    const count = 22;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = Math.random() * 4.5 + 1.8;
      particlesRef.current.push({
        x: b.x,
        y: b.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3.5 + 1.5,
        color: `hsla(${b.hue}, 85%, 65%, 1)`,
        alpha: 1,
        life: 0,
        maxLife: Math.random() * 30 + 25,
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 900);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 560);

    const onResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', onResize);

    // Initial population
    bubblesRef.current = [];
    for (let i = 0; i < 36; i++) {
      bubblesRef.current.push(createBubble(width, height));
    }

    // Pointer events (mouse & touch)
    const updatePointer = (clientX: number, clientY: number, active: boolean) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: clientX - rect.left,
        y: clientY - rect.top,
        active,
      };
    };

    const onMouseMove = (e: MouseEvent) => updatePointer(e.clientX, e.clientY, true);
    const onMouseLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.x = -1000;
      pointerRef.current.y = -1000;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    };
    const onTouchEnd = () => onMouseLeave();

    const handleClickOrTap = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = clientX - rect.left;
      const clickY = clientY - rect.top;

      let hitIndex = -1;
      for (let i = bubblesRef.current.length - 1; i >= 0; i--) {
        const b = bubblesRef.current[i];
        const dist = Math.hypot(b.x - clickX, b.y - clickY);
        if (dist <= b.radius + 10) {
          hitIndex = i;
          break;
        }
      }

      if (hitIndex !== -1) {
        const popped = bubblesRef.current.splice(hitIndex, 1)[0];
        burstBubble(popped);
        // Respawn new bubble from bottom after brief delay
        setTimeout(() => {
          bubblesRef.current.push(createBubble(width, height, true));
        }, 300);
      }
    };

    const onClick = (e: MouseEvent) => handleClickOrTap(e.clientX, e.clientY);
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handleClickOrTap(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd);

    // Physics Animation Loop
    let lastTime = performance.now();
    const render = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      ctx.clearRect(0, 0, width, height);

      // Render subtle background grid / technical HUD lines inside canvas
      ctx.strokeStyle = 'rgba(10, 10, 12, 0.03)';
      ctx.lineWidth = 1;
      const step = 80;
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const pointer = pointerRef.current;
      const bubbles = bubblesRef.current;

      // Update & Render Bubbles
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.phase += dt * 1.5;

        // Repel from pointer
        if (pointer.active) {
          const dx = b.x - pointer.x;
          const dy = b.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 150;
          if (dist < repelRadius && dist > 1) {
            const force = (1 - dist / repelRadius) * 260 * dt;
            b.vx += (dx / dist) * force;
            b.vy += (dy / dist) * force;
          }
        }

        // Apply velocity with damping
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.985;
        b.vy *= 0.985;

        // Subtle buoyancy oscillation
        b.vy -= 0.015;
        b.vx += Math.sin(b.phase) * 0.04;

        // Boundary reflection
        if (b.x - b.radius < 0) {
          b.x = b.radius;
          b.vx *= -0.7;
        } else if (b.x + b.radius > width) {
          b.x = width - b.radius;
          b.vx *= -0.7;
        }

        // Loop from top to bottom
        if (b.y + b.radius < -20) {
          b.y = height + b.radius + Math.random() * 20;
          b.x = Math.random() * (width - b.radius * 2) + b.radius;
          b.vy = -(Math.random() * 0.8 + 0.4);
        }

        // DRAW BUBBLE (Lusion Glass / Iridescent Sphere)
        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);

        // Glass sphere radial gradient
        const grad = ctx.createRadialGradient(
          b.x - b.radius * 0.35,
          b.y - b.radius * 0.35,
          b.radius * 0.1,
          b.x,
          b.y,
          b.radius,
        );
        grad.addColorStop(0, `hsla(${b.hue}, 90%, 98%, 0.85)`);
        grad.addColorStop(0.65, `hsla(${b.hue}, 80%, 90%, 0.35)`);
        grad.addColorStop(0.95, `hsla(${b.hue}, 85%, 75%, 0.55)`);
        grad.addColorStop(1, `hsla(${b.hue + 25}, 90%, 80%, 0.7)`);

        ctx.fillStyle = grad;
        ctx.fill();

        // Rim border
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `hsla(${b.hue}, 90%, 75%, 0.65)`;
        ctx.stroke();

        // Specular glint arc (glass reflection)
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius * 0.82, -Math.PI * 0.75, -Math.PI * 0.25);
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.stroke();

        // Secondary subtle inner reflection
        ctx.beginPath();
        ctx.arc(b.x + b.radius * 0.25, b.y + b.radius * 0.25, b.radius * 0.5, Math.PI * 0.25, Math.PI * 0.65);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.stroke();

        ctx.restore();
      }

      // Update & Render Burst Particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy += 0.08; // gravity
        p.alpha = Math.max(1 - p.life / p.maxLife, 0);

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - p.life / p.maxLife * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace('1)', `${p.alpha})`);
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, [playChime]);

  // Burst all bubbles with rapid cascade
  const handleBurstAll = () => {
    bubblesRef.current.forEach((b, idx) => {
      setTimeout(() => {
        burstBubble(b);
      }, idx * 25);
    });
    bubblesRef.current = [];
    setTimeout(() => {
      if (canvasRef.current) {
        const w = canvasRef.current.width;
        const h = canvasRef.current.height;
        for (let i = 0; i < 36; i++) {
          bubblesRef.current.push(createBubble(w, h, true));
        }
      }
    }, 1200);
  };

  const handleSpawnMore = () => {
    playChime(5);
    if (canvasRef.current) {
      const w = canvasRef.current.width;
      const h = canvasRef.current.height;
      for (let i = 0; i < 6; i++) {
        bubblesRef.current.push(createBubble(w, h, true));
      }
      setBubbleCount(bubblesRef.current.length);
    }
  };

  return (
    <div className="bubble-canvas-container" ref={containerRef} data-cursor="POP!">
      <canvas ref={canvasRef} />

      {/* Top Left HUD */}
      <div className="bubble-hud-overlay">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="status-dot" />
          <span className="hud-label">CREATIVE PLAYGROUND · INTERACTIVE CANVAS</span>
        </div>
        <p style={{ fontSize: '0.8125rem', color: 'var(--fg-muted)', marginTop: '2px' }}>
          Touch or click bubbles to burst · Move cursor to push
        </p>
      </div>

      {/* Interactive Controls Overlay */}
      <div className="bubble-controls">
        <span
          className="tag-chip"
          style={{ background: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(10px)', alignSelf: 'center' }}
        >
          POPPED: {poppedCount}
        </span>

        <button
          onClick={handleSpawnMore}
          className="pill-button pill-button-outline"
          style={{ padding: '6px 14px', fontSize: '0.75rem', background: 'rgba(255, 255, 255, 0.85)' }}
          data-cursor="SPAWN"
        >
          <Plus size={13} />
          <span>Add Bubbles</span>
        </button>

        <button
          onClick={handleBurstAll}
          className="pill-button"
          style={{ padding: '6px 14px', fontSize: '0.75rem' }}
          data-cursor="BURST"
        >
          <Sparkles size={13} />
          <span>Burst All</span>
        </button>
      </div>
    </div>
  );
}
export default BubblePlayground;
