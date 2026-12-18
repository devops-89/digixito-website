"use client";

import React, { useEffect, useRef } from "react";
import { Box, Container, Typography } from "@mui/material";
import { motion } from "motion/react";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const AboutHeroSection = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const colors = ["#379EE0", "#98CD3E", "#FFEF46", "#FFFFFF"];
    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      r: Math.random() * 1.6 + 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      phase: Math.random() * Math.PI * 2,
      speed: 0.05 + Math.random() * 0.06,
    }));

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    let t = 0;
    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = w;
        if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h;
        if (s.y > h) s.y = 0;
        const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x, s.y, s.r, s.r);
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: "72vh", md: "82vh" },
        display: "flex",
        alignItems: "center",
        backgroundColor: "transparent",
        color: COLORS.WHITE,
        pt: { xs: 14, md: 18 },
        pb: { xs: 8, md: 12 },
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <Typography
            sx={{
              fontFamily: "monospace",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#379EE0",
              mb: 2.5,
            }}
          >
            ABOUT
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 34, sm: 54, md: 74, lg: 84 },
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: COLORS.WHITE,
              maxWidth: 1050,
              mb: 3.5,
            }}
          >
            Evolved by{" "}
            <Box
              component="span"
              sx={{
                background:
                  "linear-gradient(90deg, #98CD3E 0%, #2296A0 50%, #379EE0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              innovation
            </Box>
            <br />
            built by engineers.
          </Typography>

          <Typography
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: { xs: 15, sm: 17, md: 18.5 },
              lineHeight: 1.7,
              color: "#9AA5B1",
              maxWidth: 680,
            }}
          >
            In a world where technology evolves at the speed of light, Digixito
            exists to keep your organization ahead of it. We combine deep
            technical craft in AI and software with the operator&apos;s view of
            what actually moves a business.
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
};

export default AboutHeroSection;
