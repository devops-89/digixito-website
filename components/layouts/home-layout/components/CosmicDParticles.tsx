"use client";

import React, { useEffect, useRef } from "react";
import { Box } from "@mui/material";

interface CosmicParticle {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  isRing: boolean;
  ringAngle: number;
  ringRx: number;
  ringRy: number;
  ringSpeed: number;
}

const COLORS_D = ["#FF9E00", "#FF2A85", "#9D4EDD", "#4CC9F0", "#FFFFFF"];
const COLORS_RING = ["#00D4FF", "#7B2CBF", "#FF2A85", "#FFB703", "#FFFFFF"];

const CosmicDParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = canvas.parentElement?.clientWidth || 500;
    let height = canvas.parentElement?.clientHeight || 500;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999 };
    const particles: CosmicParticle[] = [];

    const build = () => {
      width = canvas.parentElement?.clientWidth || 500;
      height = canvas.parentElement?.clientHeight || 500;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.0022;

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (octx) {
        octx.strokeStyle = "#FFFFFF";
        octx.lineWidth = 14 * scale;
        octx.lineCap = "round";
        octx.lineJoin = "round";

        // Exact Digixito cursive 'd' mark: sweeping upper-left loop + lower bowl
        octx.beginPath();
        // Start at top-right of lower bowl, curve down-left, around bottom, up-right, then sweep up-left into upper loop
        octx.moveTo(cx + 8 * scale, cy + 16 * scale);
        octx.bezierCurveTo(
          cx - 18 * scale,
          cy + 14 * scale,
          cx - 22 * scale,
          cy + 92 * scale,
          cx + 12 * scale,
          cy + 92 * scale,
        );
        octx.bezierCurveTo(
          cx + 48 * scale,
          cy + 92 * scale,
          cx + 52 * scale,
          cy - 10 * scale,
          cx - 28 * scale,
          cy - 78 * scale,
        );
        octx.bezierCurveTo(
          cx - 95 * scale,
          cy - 135 * scale,
          cx - 135 * scale,
          cy - 55 * scale,
          cx - 30 * scale,
          cy - 15 * scale,
        );
        octx.bezierCurveTo(
          cx + 30 * scale,
          cy + 6 * scale,
          cx + 75 * scale,
          cy + 12 * scale,
          cx + 105 * scale,
          cy + 12 * scale,
        );
        octx.stroke();

        const data = octx.getImageData(0, 0, width, height).data;
        const step = 4;
        for (let py = 0; py < height; py += step) {
          for (let px = 0; px < width; px += step) {
            if (data[(py * width + px) * 4 + 3] > 120) {
              const jx = (Math.random() - 0.5) * 3;
              const jy = (Math.random() - 0.5) * 3;
              particles.push({
                baseX: px + jx,
                baseY: py + jy,
                x: px + jx,
                y: py + jy,
                vx: 0,
                vy: 0,
                size: 1.1 + Math.random() * 1.8,
                color: COLORS_D[Math.floor(Math.random() * COLORS_D.length)],
                alpha: 0.65 + Math.random() * 0.35,
                twinkleSpeed: 0.02 + Math.random() * 0.04,
                phase: Math.random() * Math.PI * 2,
                isRing: false,
                ringAngle: 0,
                ringRx: 0,
                ringRy: 0,
                ringSpeed: 0,
              });
            }
          }
        }
      }

      // Diagonal Saturn-like orbital rings
      const ringCount = 900;
      for (let i = 0; i < ringCount; i++) {
        const band = 0.72 + Math.random() * 0.48;
        const rx = 185 * scale * band;
        const ry = 46 * scale * band;
        const angle = Math.random() * Math.PI * 2;
        particles.push({
          baseX: cx,
          baseY: cy,
          x: cx,
          y: cy,
          vx: 0,
          vy: 0,
          size: 0.9 + Math.random() * 1.5,
          color: COLORS_RING[Math.floor(Math.random() * COLORS_RING.length)],
          alpha: 0.45 + Math.random() * 0.5,
          twinkleSpeed: 0.02 + Math.random() * 0.03,
          phase: Math.random() * Math.PI * 2,
          isRing: true,
          ringAngle: angle,
          ringRx: rx,
          ringRy: ry,
          ringSpeed: 0.004 + (1.2 - band) * 0.004,
        });
      }
    };

    build();
    window.addEventListener("resize", build);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    const tilt = -0.42;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      const cx = width * 0.5;
      const cy = height * 0.5;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += p.twinkleSpeed;

        let tx = p.baseX;
        let ty = p.baseY;

        if (p.isRing) {
          p.ringAngle += p.ringSpeed;
          const lx = Math.cos(p.ringAngle) * p.ringRx;
          const ly = Math.sin(p.ringAngle) * p.ringRy;
          tx = cx + lx * cosT - ly * sinT;
          ty = cy + lx * sinT + ly * cosT;
        }

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 90 && dist > 0.1) {
          const force = (1 - dist / 90) * 6;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        p.vx += (tx - p.x) * 0.12;
        p.vy += (ty - p.y) * 0.12;
        p.vx *= 0.78;
        p.vy *= 0.78;
        p.x += p.vx;
        p.y += p.vy;

        const twinkle = 0.65 + 0.35 * Math.sin(p.phase);
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", build);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
      <canvas ref={canvasRef} style={{ display: "block" }} />
    </Box>
  );
};

export default CosmicDParticles;
