import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

interface Flake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  baseOpacity: number;
  rotation: number;
  rotationSpeed: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  depth: 0 | 1 | 2; // 0 = far soft dot, 1 = mid crystal, 2 = foreground detailed crystal
  color: string;
  shadowColor: string;
  twinklePhase: number;
  twinkleSpeed: number;
}

interface BurstFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
}

const PALETTE: { color: string; shadow: string; weight: number }[] = [
  { color: "#ffffff", shadow: "rgba(68, 140, 210, 0.48)", weight: 0.72 },
  { color: "#e6f4ff", shadow: "rgba(37, 78, 119, 0.42)", weight: 0.16 },
  { color: "#cfe8ff", shadow: "rgba(68, 140, 210, 0.45)", weight: 0.08 },
  { color: "#f3e8ff", shadow: "rgba(124, 92, 184, 0.36)", weight: 0.04 },
];

const pickPalette = () => {
  const r = Math.random();
  let acc = 0;
  for (const item of PALETTE) {
    acc += item.weight;
    if (r <= acc) return item;
  }
  return PALETTE[0];
};

const drawCrystalSnowflake = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  color: string,
  shadowColor: string,
  alpha: number,
  detailed: boolean,
) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.shadowColor = shadowColor;
  ctx.shadowBlur = detailed ? 4 : 3;
  ctx.shadowOffsetY = 1;
  ctx.lineWidth = detailed
    ? Math.max(1.15, radius * 0.14)
    : Math.max(1, radius * 0.15);
  ctx.lineCap = "round";

  // 6 crystalline arms
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.stroke();

    if (detailed && radius >= 5.5) {
      const branchStart = -radius * 0.58;
      const branchLen = radius * 0.34;
      ctx.beginPath();
      ctx.moveTo(0, branchStart);
      ctx.lineTo(-branchLen * 0.65, branchStart - branchLen * 0.65);
      ctx.moveTo(0, branchStart);
      ctx.lineTo(branchLen * 0.65, branchStart - branchLen * 0.65);
      ctx.stroke();
    }
    ctx.rotate(Math.PI / 3);
  }

  // Tiny center crystal core
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1, radius * 0.16), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

const ChristmasSnow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { pathname } = useLocation();

  // Keep snow on all public/marketing & auth pages; pause inside /dashboard analytics tables
  const isDisabledRoute = pathname.startsWith("/dashboard");

  useEffect(() => {
    if (isDisabledRoute) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const flakeCount = isMobile ? 24 : 46;

    const createFlake = (randomY: boolean): Flake => {
      const depthRoll = Math.random();
      const depth: 0 | 1 | 2 = depthRoll < 0.35 ? 0 : depthRoll < 0.8 ? 1 : 2;
      const palette = pickPalette();

      const radius =
        depth === 0
          ? 1.8 + Math.random() * 1.6
          : depth === 1
            ? 4.4 + Math.random() * 2.4
            : 6.8 + Math.random() * 2.6;

      const baseOpacity =
        depth === 0
          ? 0.42 + Math.random() * 0.25
          : depth === 1
            ? 0.58 + Math.random() * 0.24
            : 0.68 + Math.random() * 0.22;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -radius * 3 - Math.random() * 40,
        vx: 0,
        vy:
          depth === 0
            ? 0.28 + Math.random() * 0.24
            : depth === 1
              ? 0.45 + Math.random() * 0.35
              : 0.65 + Math.random() * 0.4,
        radius,
        opacity: baseOpacity,
        baseOpacity,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * (depth === 2 ? 0.016 : 0.012),
        swayAmp: 0.25 + Math.random() * 0.45,
        swayFreq: 0.0005 + Math.random() * 0.0008,
        phase: Math.random() * Math.PI * 2,
        depth,
        color: palette.color,
        shadowColor: palette.shadow,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.015 + Math.random() * 0.02,
      };
    };

    const flakes: Flake[] = Array.from({ length: flakeCount }, () =>
      createFlake(true),
    );
    const bursts: BurstFlake[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointer.active) {
        pointer.vx = Math.max(-18, Math.min(18, e.clientX - pointer.x));
        pointer.vy = Math.max(-18, Math.min(18, e.clientY - pointer.y));
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onClick = (e: MouseEvent) => {
      // Spawn 5 delicate crystal sparkles that float outward & dissolve
      const count = 5;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 0.8 + Math.random() * 1.4;
        const palette = pickPalette();
        bursts.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          radius: 3.2 + Math.random() * 2.4,
          life: 0,
          maxLife: 42 + Math.random() * 22,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.08,
          color: palette.color,
        });
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("click", onClick, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 16.6667, 2.2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Gentle ambient breeze oscillation
      const globalWind = Math.sin(now * 0.00028) * 0.18;

      // Decay pointer velocity smoothly
      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      const repelRadius = 115;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        // Natural sway + ambient breeze
        const sway = Math.sin(now * f.swayFreq + f.phase) * f.swayAmp;
        f.vx += (sway + globalWind - f.vx) * 0.03 * dt;

        // Interactive cursor breeze repulsion
        if (pointer.active) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.1 && distSq < repelRadius * repelRadius) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelRadius) * (0.45 + f.depth * 0.2);
            f.vx += ((dx / dist) * force + pointer.vx * 0.025) * dt;
            f.vy += Math.min(0.6, (dy / dist) * force * 0.35) * dt;
          }
        }

        // Gently restore vertical fall speed after cursor gust
        const targetVy = f.depth === 0 ? 0.38 : f.depth === 1 ? 0.62 : 0.85;
        f.vy += (targetVy - f.vy) * 0.02 * dt;

        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.rotation += f.rotationSpeed * dt;
        f.twinklePhase += f.twinkleSpeed * dt;

        // Subtle shimmer opacity
        const twinkle = 0.82 + 0.18 * Math.sin(f.twinklePhase);
        f.opacity = f.baseOpacity * twinkle;

        // Wrap around viewport smoothly
        if (f.y > height + f.radius * 3) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -f.radius * 4) f.x = width + f.radius * 3;
        if (f.x > width + f.radius * 4) f.x = -f.radius * 3;

        if (f.depth === 0) {
          // Far depth-of-field soft snow dot
          ctx.save();
          ctx.globalAlpha = f.opacity;
          ctx.fillStyle = f.color;
          ctx.shadowColor = f.shadowColor;
          ctx.shadowBlur = 4;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          drawCrystalSnowflake(
            ctx,
            f.x,
            f.y,
            f.radius,
            f.rotation,
            f.color,
            f.shadowColor,
            f.opacity,
            f.depth === 2,
          );
        }
      }

      // Render click micro-burst crystal sparkles
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += dt;
        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vx *= 0.96;
        b.vy = b.vy * 0.96 + 0.03 * dt;
        b.rotation += b.rotationSpeed * dt;

        const progress = b.life / b.maxLife;
        const alpha = (1 - progress) * 0.8;
        drawCrystalSnowflake(
          ctx,
          b.x,
          b.y,
          b.radius * (1 - progress * 0.3),
          b.rotation,
          b.color,
          "rgba(68, 140, 210, 0.45)",
          alpha,
          false,
        );
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("click", onClick);
    };
  }, [isDisabledRoute]);

  if (isDisabledRoute) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] select-none"
    />
  );
};

export default ChristmasSnow;
