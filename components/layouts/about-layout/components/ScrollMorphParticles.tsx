"use client";

import React, { useEffect, useRef } from "react";
import { Box } from "@mui/material";

interface Particle {
  // Current rendered position
  x: number;
  y: number;
  // 3D Globe spherical coords
  phi: number;
  theta: number;
  land: boolean;
  // Shape 0: Earth
  x0: number;
  y0: number;
  // Shape 1: Brand Network Ring
  x1: number;
  y1: number;
  // Shape 2: Text
  x2: number;
  y2: number;
  // Shape 3: Dual-Line Slope Chart (right side of BrandStorySection)
  x3: number;
  y3: number;
  // Scatter vector for split transition
  sx: number;
  sy: number;
  size: number;
  color: string;
  alpha: number;
}

const PALETTE = ["#2D8A5E", "#2D8A5E", "#379EE0", "#666663", "#8C8C87"];

// Simple deterministic pseudo-random for consistent continent-like clusters
function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Procedural continent mask on a sphere (returns true for "land" clusters)
function isLand(lat: number, lon: number): boolean {
  const n1 = Math.sin(lon * 2.1 + 0.5) * Math.cos(lat * 2.3);
  const n2 = Math.sin(lon * 4.3 - 1.2) * Math.sin(lat * 3.7 + 0.4);
  const n3 = Math.cos(lon * 7.1 + lat * 5.2);
  return n1 + 0.55 * n2 + 0.25 * n3 > 0.12;
}

const ScrollMorphParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const COUNT = 3600;
    const particles: Particle[] = [];

    const buildShapes = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const earthRadius =
        width >= 900
          ? Math.min(width, height) * 0.26
          : Math.min(width, height) * 0.19;
      const earthCx = width >= 900 ? width * 0.74 : width * 0.5;
      const earthCy = width >= 900 ? height * 0.5 : height * 0.78;

      const netRadius = Math.min(width, height) * 0.21;
      const netCx = width >= 900 ? width * 0.27 : width * 0.5;
      const netCy = height * 0.58;

      // Sample text pixels for Shape 2 ("CREATIVELY STRATEGIC" / "STRATEGICALLY CREATIVE")
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext("2d");
      const textPoints: { x: number; y: number }[] = [];
      if (octx) {
        const fontSize = Math.min(Math.max(width * 0.046, 24), 60);
        octx.fillStyle = "#000000";
        octx.textAlign = "center";
        octx.textBaseline = "middle";
        octx.font = `900 ${fontSize}px sans-serif`;

        if (width >= 900) {
          octx.fillText("CREATIVELY", width * 0.27, height * 0.44);
          octx.fillText("STRATEGIC", width * 0.27, height * 0.55);
          octx.fillText("✦", width * 0.5, height * 0.5);
          octx.fillText("STRATEGICALLY", width * 0.73, height * 0.44);
          octx.fillText("CREATIVE", width * 0.73, height * 0.55);
        } else {
          octx.fillText("CREATIVELY STRATEGIC", width * 0.5, height * 0.42);
          octx.fillText("✦", width * 0.5, height * 0.5);
          octx.fillText("STRATEGICALLY CREATIVE", width * 0.5, height * 0.58);
        }

        const imgData = octx.getImageData(0, 0, width, height).data;
        const step = width >= 900 ? 4 : 3;
        for (let py = 0; py < height; py += step) {
          for (let px = 0; px < width; px += step) {
            if (imgData[(py * width + px) * 4 + 3] > 128) {
              textPoints.push({ x: px, y: py });
            }
          }
        }
      }

      // Sample "Stippled Crowd of People" silhouette for Shape 3 (right side, Anthropic-style)
      const scenePoints: { x: number; y: number }[] = [];
      if (octx) {
        octx.clearRect(0, 0, width, height);
        octx.fillStyle = "#000000";
        const startX = width >= 900 ? width * 0.52 : width * 0.14;
        const endX = width >= 900 ? width * 0.9 : width * 0.86;
        const startY = width >= 900 ? height * 0.3 : height * 0.65;
        const endY = width >= 900 ? height * 0.72 : height * 0.92;
        const rows = 3;
        const cols = width >= 900 ? 5 : 4;
        const ps = Math.min(width, height) * 0.0022;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const px =
              startX +
              ((c + (r % 2 === 1 ? 0.45 : 0.15)) / cols) * (endX - startX);
            const py = startY + ((r + 0.5) / rows) * (endY - startY);

            // Head
            octx.beginPath();
            octx.arc(px, py - 24 * ps, 6.5 * ps, 0, Math.PI * 2);
            octx.fill();

            // Torso
            octx.fillRect(px - 7 * ps, py - 16 * ps, 14 * ps, 22 * ps);

            // Legs
            octx.fillRect(px - 6 * ps, py + 6 * ps, 5 * ps, 18 * ps);
            octx.fillRect(px + 1 * ps, py + 6 * ps, 5 * ps, 18 * ps);

            // Varied arm pose (waving or standing)
            if ((r + c) % 3 === 0) {
              octx.fillRect(px + 7 * ps, py - 22 * ps, 4 * ps, 14 * ps);
            }
          }
        }

        const sData = octx.getImageData(0, 0, width, height).data;
        const sStep = width >= 900 ? 3 : 2;
        for (let py = 0; py < height; py += sStep) {
          for (let px = 0; px < width; px += sStep) {
            if (sData[(py * width + px) * 4 + 3] > 128) {
              scenePoints.push({ x: px, y: py });
            }
          }
        }
      }

      particles.length = 0;
      let i = 0;
      let attempt = 0;

      while (i < COUNT && attempt < COUNT * 12) {
        attempt++;
        const u = seededRandom(attempt * 3 + 1);
        const v = seededRandom(attempt * 3 + 2);
        const theta = u * Math.PI * 2;
        const phi = Math.acos(2 * v - 1);
        const lat = phi - Math.PI / 2;
        const lon = theta - Math.PI;

        // Keep mostly continent-like clusters + sparse ocean rim
        const land = isLand(lat, lon);
        if (!land && seededRandom(attempt * 7) > 0.14) continue;

        const sx3d = Math.sin(phi) * Math.cos(theta);
        const sy3d = Math.cos(phi);
        const sz3d = Math.sin(phi) * Math.sin(theta);

        const x0 = earthCx + sx3d * earthRadius;
        const y0 = earthCy + sy3d * earthRadius;

        // Shape 1: Creative 3D Double-Helix DNA ("Brand Scientist")
        const hNorm = (i / COUNT) * 2 - 1; // -1 to 1 vertically
        const helixY = netCy + hNorm * netRadius * 1.15;
        const phase = hNorm * Math.PI * 2.4;
        const helixW = netRadius * 0.62;
        const mod = i % 10;
        let helixX = netCx;
        if (mod < 4) {
          // Strand A
          helixX = netCx + Math.sin(phase) * helixW + (seededRandom(i * 11) - 0.5) * 6;
        } else if (mod < 8) {
          // Strand B (180 deg out of phase)
          helixX = netCx + Math.sin(phase + Math.PI) * helixW + (seededRandom(i * 13) - 0.5) * 6;
        } else {
          // Connecting base-pair rungs
          const rungT = (seededRandom(i * 17) * 2 - 1);
          helixX = netCx + Math.sin(phase) * helixW * rungT;
        }
        const x1 = helixX;
        const y1 = helixY + (seededRandom(i * 19) - 0.5) * 4;

        // Shape 2: Sampled Text ("CREATIVELY STRATEGIC" / "STRATEGICALLY CREATIVE")
        const tp =
          textPoints.length > 0
            ? textPoints[Math.floor((i / COUNT) * textPoints.length)]
            : { x: width * 0.5, y: height * 0.5 };
        const x2 = tp.x;
        const y2 = tp.y;

        // Shape 3: Two Men Working on Laptop (sampled silhouette)
        const sp =
          scenePoints.length > 0
            ? scenePoints[Math.floor((i / COUNT) * scenePoints.length)]
            : { x: width * 0.7, y: height * 0.52 };
        const x3 = sp.x + (seededRandom(i * 29) - 0.5) * 2;
        const y3 = sp.y + (seededRandom(i * 31) - 0.5) * 2;

        // Scatter vector for split effect
        const scatterAngle = seededRandom(i * 19) * Math.PI * 2;
        const scatterDist = 140 + seededRandom(i * 23) * 280;

        particles.push({
          x: x0,
          y: y0,
          phi,
          theta,
          land,
          x0,
          y0,
          x1,
          y1,
          x2,
          y2,
          x3,
          y3,
          sx: Math.cos(scatterAngle) * scatterDist,
          sy: Math.sin(scatterAngle) * scatterDist,
          size: land ? 1.0 + seededRandom(i * 29) * 0.85 : 0.7,
          color: PALETTE[i % PALETTE.length],
          alpha: land ? 0.55 + sz3d * 0.4 : 0.2,
        });
        i++;
      }
    };

    buildShapes();
    window.addEventListener("resize", buildShapes);

    let rotAngle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      rotAngle += 0.0035;

      const earthRadius =
        width >= 900
          ? Math.min(width, height) * 0.26
          : Math.min(width, height) * 0.19;
      const earthCx = width >= 900 ? width * 0.74 : width * 0.5;
      const earthCy = width >= 900 ? height * 0.5 : height * 0.78;

      const scrollY = window.scrollY;
      const vh = Math.max(window.innerHeight, 1);
      // Dwell at progress = 1 between 0.72*vh and 1.05*vh so text is razor-sharp
      let progress = 0;
      if (scrollY < vh * 0.72) {
        progress = scrollY / (vh * 0.72);
      } else if (scrollY <= vh * 1.05) {
        progress = 1;
      } else {
        progress = 1 + Math.min((scrollY - vh * 1.05) / (vh * 0.4), 1);
      }
      const exitScroll = Math.max(0, scrollY - vh * 1.85);
      const exitFade = Math.max(0, 1 - exitScroll / (vh * 0.45));

      if (exitFade <= 0.01) {
        animId = requestAnimationFrame(render);
        return;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Live 3D globe rotation
        const rotTheta = p.theta + rotAngle;
        const sx3d = Math.sin(p.phi) * Math.cos(rotTheta);
        const sy3d = Math.cos(p.phi);
        const sz3d = Math.sin(p.phi) * Math.sin(rotTheta);
        const gx = earthCx + sx3d * earthRadius;
        const gy = earthCy + sy3d * earthRadius;

        let tx = gx;
        let ty = gy;
        if (progress <= 1) {
          const t = progress;
          const split = Math.sin(t * Math.PI);
          tx = gx + (p.x2 - gx) * t + p.sx * split;
          ty = gy + (p.y2 - gy) * t + p.sy * split - exitScroll;
        } else {
          const t = progress - 1;
          const split = Math.sin(t * Math.PI);
          tx = p.x2 + (p.x3 - p.x2) * t + p.sx * split;
          ty = p.y2 + (p.y3 - p.y2) * t + p.sy * split - exitScroll;
        }

        // Smooth lerp
        p.x += (tx - p.x) * 0.12;
        p.y += (ty - p.y) * 0.12;

        // Depth fade on back hemisphere when in globe mode
        const depthAlpha =
          progress < 0.35
            ? sz3d < -0.1
              ? 0.08
              : (p.land ? 0.55 + sz3d * 0.4 : 0.2)
            : p.alpha;

        ctx.globalAlpha = depthAlpha * exitFade;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", buildShapes);
    };
  }, []);

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <canvas ref={canvasRef} />
    </Box>
  );
};

export default ScrollMorphParticles;
