"use client";

import React, { useEffect, useRef } from "react";

interface MouseControls {
  enabled?: boolean;
  radius?: number;
  strength?: number;
}

export interface AIParticleCanvasProps {
  heroRef: React.RefObject<HTMLElement | null>;
  anchorRef: React.RefObject<HTMLElement | null>;
  friction?: number;
  ease?: number;
  mouseControls?: MouseControls;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  localX: number;
  localY: number;
  bgNormX: number;
  bgNormY: number;
  heroColor: string;
  bgColor: string;
  size: number;
  heroAlpha: number;
  bgAlpha: number;
  phase: number;
  driftAmp: number;
  driftSpeedX: number;
  driftSpeedY: number;
  dissolveDelay: number;
  swirlAngle: number;
  distNorm: number;
  angle: number;
}

const EMBLEM_SRC = "/images/hero-galaxy-particle.jpg";

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

/**
 * Samples the Digixito emblem image into particles positioned relative to
 * the HeroSection4 anchor box, preserving fine details (lion head + swoosh)
 * with luminous dark-mode colors and scroll-to-background dispersion.
 */
function generateEmblemParticles(
  img: HTMLImageElement,
  anchorW: number,
  anchorH: number,
  densityScale: number = 1
): Omit<Particle, "x" | "y" | "vx" | "vy">[] {
  const offscreen = document.createElement("canvas");
  const w = Math.max(220, Math.floor(anchorW));
  const h = Math.max(220, Math.floor(anchorH));
  offscreen.width = w;
  offscreen.height = h;
  const ctx = offscreen.getContext("2d", { willReadFrequently: true });
  if (!ctx || !img.naturalWidth || !img.naturalHeight) return [];

  const maxDrawW = w * 0.88;
  const maxDrawH = h * 0.88;
  const scale = Math.min(
    maxDrawW / img.naturalWidth,
    maxDrawH / img.naturalHeight
  );
  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;
  const drawX = (w - drawW) * 0.5;
  const drawY = (h - drawH) * 0.48;

  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, drawX, drawY, drawW, drawH);

  const imgData = ctx.getImageData(0, 0, w, h).data;
  const step = Math.max(2, Math.round(1.8 / densityScale));
  const result: Omit<Particle, "x" | "y" | "vx" | "vy">[] = [];

  const cx = w * 0.5;
  const cy = h * 0.5;
  const maxRadius = Math.max(drawW, drawH) * 0.55;

  const bgPalette = ["#0298da", "#0186d7", "#fc9b09", "#fdb30e", "#2296a0", "#5da485"];
  const goldPalette = ["#fd6804", "#fc9b09", "#d95316", "#fdb30e", "#fdd645", "#d8b63d"];
  const bridgePalette = ["#b2d1a0", "#c2af43", "#5da485", "#2296a0"];
  const coolPalette = ["#0298da", "#0186d7", "#012a88", "#021c6c", "#1f508f", "#0162be"];

  const pickColorFromPixel = (r: number, g: number, b: number) => {
    const goldFactor = clamp((r - b) / 140, 0, 1);
    if (goldFactor > 0.5) {
      return goldPalette[Math.floor(Math.random() * goldPalette.length)];
    }
    if (goldFactor > 0.16) {
      return bridgePalette[Math.floor(Math.random() * bridgePalette.length)];
    }
    return coolPalette[Math.floor(Math.random() * coolPalette.length)];
  };

  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const idx = (y * w + x) * 4;
      const r = imgData[idx];
      const g = imgData[idx + 1];
      const b = imgData[idx + 2];
      const a = imgData[idx + 3] / 255;
      const luminance = (r + g + b) / 3;
      if (a <= 0.18 || luminance < 28) continue;

      if (Math.random() < Math.min(1, (luminance / 255) * 2.2)) {
        const jx = x + (Math.random() - 0.5) * step * 0.35;
        const jy = y + (Math.random() - 0.5) * step * 0.35;
        const dx = jx - cx;
        const dy = jy - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const ang = Math.atan2(dy, dx);

        const br = Math.min(255, Math.round(r * 1.25));
        const bg = Math.min(255, Math.round(g * 1.25));
        const bb = Math.min(255, Math.round(b * 1.25));
        const heroColor = `rgb(${br}, ${bg}, ${bb})`;
        const bgColor = bgPalette[Math.floor(Math.random() * bgPalette.length)];

        const normalizedDist = clamp(dist / maxRadius, 0, 1);
        const dissolveDelay = clamp(
          (1 - normalizedDist) * 0.3 + Math.random() * 0.14,
          0,
          0.45
        );
        const keepInBackground = Math.random() < 0.38;

        result.push({
          localX: jx,
          localY: jy,
          bgNormX: Math.random(),
          bgNormY: Math.random(),
          heroColor,
          bgColor,
          size: 1.05 + Math.random() * 1.15,
          heroAlpha: clamp(0.55 + a * 0.45, 0.35, 1),
          bgAlpha: keepInBackground ? 0.09 + Math.random() * 0.16 : 0,
          phase: Math.random() * Math.PI * 2,
          driftAmp: 0.22 + Math.random() * 0.45,
          driftSpeedX: (Math.random() - 0.5) * 0.00018,
          driftSpeedY: (Math.random() - 0.5) * 0.00018,
          dissolveDelay,
          swirlAngle: ang + (Math.random() - 0.5) * 1.1,
          distNorm: normalizedDist,
          angle: ang,
        });
      }
    }
  }

  // Subtle ambient stardust around the emblem
  const ambientCount = Math.floor(145 * densityScale);
  for (let i = 0; i < ambientCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = maxRadius * (0.25 + Math.random() * 0.9);
    const ax = cx + Math.cos(angle) * dist;
    const ay = cy + Math.sin(angle) * dist;
    if (ax >= 0 && ax <= w && ay >= 0 && ay <= h) {
      result.push({
        localX: ax,
        localY: ay,
        bgNormX: Math.random(),
        bgNormY: Math.random(),
        heroColor:
          Math.random() < 0.4
            ? goldPalette[Math.floor(Math.random() * goldPalette.length)]
            : coolPalette[Math.floor(Math.random() * coolPalette.length)],
        bgColor: bgPalette[Math.floor(Math.random() * bgPalette.length)],
        size: 1.0 + Math.random() * 1.05,
        heroAlpha: 0.22 + Math.random() * 0.32,
        bgAlpha: Math.random() < 0.28 ? 0.08 + Math.random() * 0.14 : 0,
        phase: Math.random() * Math.PI * 2,
        driftAmp: 0.45 + Math.random() * 0.75,
        driftSpeedX: (Math.random() - 0.5) * 0.00022,
        driftSpeedY: (Math.random() - 0.5) * 0.00022,
        dissolveDelay: Math.random() * 0.25,
        swirlAngle: angle,
        distNorm: clamp(dist / maxRadius, 0, 1),
        angle,
      });
    }
  }

  return result;
}

export const AIParticleCanvas: React.FC<AIParticleCanvasProps> = ({
  heroRef,
  anchorRef,
  friction = 0.8,
  ease = 0.085,
  mouseControls = { enabled: true, radius: 130, strength: 6.5 },
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let isUnmounted = false;
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let time = 0;
    let smoothDissolve = 0;

    const emblemImg = new window.Image();
    emblemImg.src = EMBLEM_SRC;

    const mouse = {
      x: -9999,
      y: -9999,
      radius: mouseControls.radius ?? 130,
      strength: mouseControls.strength ?? 6.5,
      enabled: mouseControls.enabled ?? true,
    };

    const syncCanvasSize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = (isInitial: boolean) => {
      syncCanvasSize();
      if (!emblemImg.complete || !emblemImg.naturalWidth) return;

      const anchorRect = anchorRef.current?.getBoundingClientRect();
      const anchorW =
        anchorRect && anchorRect.width > 100
          ? anchorRect.width
          : Math.min(vw * 0.45, 560);
      const anchorH =
        anchorRect && anchorRect.height > 100 ? anchorRect.height : 520;
      const offsetX = anchorRect ? anchorRect.left : vw * 0.5;
      const offsetY = anchorRect ? anchorRect.top : vh * 0.18;

      const density = vw < 640 ? 0.82 : 1;
      const templates = generateEmblemParticles(
        emblemImg,
        anchorW,
        anchorH,
        density
      );
      const existing = particlesRef.current;

      particlesRef.current = templates.map((t, i) => {
        const prev =
          !isInitial && existing.length > 0 ? existing[i % existing.length] : null;
        const scatterAngle = Math.random() * Math.PI * 2;
        const scatterDist = 50 + Math.random() * 140;
        const targetX = offsetX + t.localX;
        const targetY = offsetY + t.localY;

        return {
          ...t,
          x: prev ? prev.x : targetX + Math.cos(scatterAngle) * scatterDist,
          y: prev ? prev.y : targetY + Math.sin(scatterAngle) * scatterDist,
          vx: 0,
          vy: 0,
        };
      });
    };

    if (emblemImg.complete && emblemImg.naturalWidth > 0) {
      initParticles(particlesRef.current.length === 0);
    } else {
      emblemImg.onload = () => {
        if (!isUnmounted) {
          initParticles(particlesRef.current.length === 0);
        }
      };
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    };

    const handlePointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const handleClickPulse = (e: MouseEvent) => {
      const anchorRect = anchorRef.current?.getBoundingClientRect();
      if (!anchorRect || smoothDissolve > 0.35) return;
      if (
        e.clientX < anchorRect.left ||
        e.clientX > anchorRect.right ||
        e.clientY < anchorRect.top ||
        e.clientY > anchorRect.bottom
      ) {
        return;
      }

      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = Math.max(4, 22 - dist * 0.05);
        p.vx += (dx / dist) * force + (Math.random() - 0.5) * 4;
        p.vy += (dy / dist) * force + (Math.random() - 0.5) * 4;
      }
    };

    if (mouse.enabled) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("mouseleave", handlePointerLeave);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handlePointerLeave);
    }
    window.addEventListener("click", handleClickPulse);

    const handleResize = () => initParticles(false);
    window.addEventListener("resize", handleResize);

    const animate = () => {
      time += 0.025;
      ctx.clearRect(0, 0, vw, vh);

      const heroRect = heroRef.current?.getBoundingClientRect();
      const anchorRect = anchorRef.current?.getBoundingClientRect();

      if (!heroRect || !anchorRect) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      // Scroll-dissolve progress: 0 = hero emblem sculpture | 1 = ambient background dust
      const rawDissolve =
        heroRect.top >= -20
          ? 0
          : clamp(
              (-heroRect.top - 20) / (Math.max(heroRect.height, vh) * 0.6),
              0,
              1
            );

      smoothDissolve += (rawDissolve - smoothDissolve) * 0.12;
      if (Math.abs(rawDissolve - smoothDissolve) < 0.002) {
        smoothDissolve = rawDissolve;
      }

      const particles = particlesRef.current;
      const rSq = mouse.radius * mouse.radius;
      const isMostlyDissolved = smoothDissolve > 0.5;
      const activeEase = ease + smoothDissolve * 0.02;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const localProgress = clamp(
          (smoothDissolve - p.dissolveDelay) / (1 - p.dissolveDelay),
          0,
          1
        );
        const t = localProgress * localProgress * (3 - 2 * localProgress);

        if (t > 0.25) {
          p.bgNormX = (p.bgNormX + p.driftSpeedX + 1) % 1;
          p.bgNormY = (p.bgNormY + p.driftSpeedY + 1) % 1;
        }

        const wave =
          Math.sin(time * 1.35 - p.distNorm * 4.2 + p.angle * 1.4) *
          0.95 *
          (1 - t);

        const halfW = anchorRect.width * 0.5;
        const halfH = anchorRect.height * 0.5;
        const relX = p.localX - halfW;
        const relY = p.localY - halfH;
        const orbitAngle = time * 0.18;
        const cosA = Math.cos(orbitAngle);
        const sinA = Math.sin(orbitAngle);
        const rotX = halfW + relX * cosA - relY * sinA;
        const rotY = halfH + relX * sinA + relY * cosA;

        const homeX =
          anchorRect.left +
          rotX +
          Math.cos(p.angle) * wave +
          Math.sin(time + p.phase) * p.driftAmp;
        const homeY =
          anchorRect.top +
          rotY +
          Math.sin(p.angle) * wave +
          Math.cos(time * 0.92 + p.phase) * p.driftAmp;

        const bgX =
          p.bgNormX * vw + Math.sin(time * 0.6 + p.phase) * (8 * p.driftAmp);
        const bgY =
          p.bgNormY * vh + Math.cos(time * 0.55 + p.phase) * (8 * p.driftAmp);

        const midArc = Math.sin(t * Math.PI);
        const swirlRadius = midArc * 65;
        const targetX =
          homeX + (bgX - homeX) * t + Math.cos(p.swirlAngle) * swirlRadius;
        const targetY =
          homeY + (bgY - homeY) * t + Math.sin(p.swirlAngle) * swirlRadius;

        if (mouse.enabled) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < rSq && distSq > 0.01) {
            const distance = Math.sqrt(distSq);
            const angle = Math.atan2(dy, dx);
            const strength = isMostlyDissolved
              ? mouse.strength * 0.45
              : mouse.strength;
            const force = (mouse.radius - distance) / mouse.radius;
            p.vx -= Math.cos(angle) * force * strength;
            p.vy -= Math.sin(angle) * force * strength;
          }
        }

        p.vx += (targetX - p.x) * activeEase;
        p.vy += (targetY - p.y) * activeEase;

        p.vx *= friction;
        p.vy *= friction;

        p.x += p.vx;
        p.y += p.vy;

        const twinkle = 0.88 + 0.12 * Math.sin(time * 2.1 + p.phase);
        const alpha = (p.heroAlpha + (p.bgAlpha - p.heroAlpha) * t) * twinkle;
        if (alpha <= 0.015) continue;

        const renderSize = p.size * (1 - 0.22 * t);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = t > 0.45 ? p.bgColor : p.heroColor;
        ctx.fillRect(p.x, p.y, renderSize, renderSize);
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      isUnmounted = true;
      emblemImg.onload = null;
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("click", handleClickPulse);
      if (mouse.enabled) {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseleave", handlePointerLeave);
        window.removeEventListener("touchmove", handleTouchMove);
        window.removeEventListener("touchend", handlePointerLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [heroRef, anchorRef, friction, ease, mouseControls]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
};

export default AIParticleCanvas;
