"use client";

import { COLORS } from "@/utils/enum";
import { kessel, monument } from "@/utils/fonts";
import { ArrowOutward } from "@mui/icons-material";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import React, { useRef } from "react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const BRAND_BLUE = "#379EE0";
const BRAND_YELLOW = COLORS.PRIMARY;

const CAPABILITIES = [
  {
    num: "01",
    tag: "DIGITAL ECOSYSTEM",
    title: "Connected Brand & Growth Systems",
    description:
      "Unified digital experiences engineered to turn attention into measurable conversion across web, product, and performance channels.",
    href: "/ai-transformation",
    accent: BRAND_BLUE,
  },
  {
    num: "02",
    tag: "END-TO-END CRAFT",
    title: "Design Intelligence & Execution",
    description:
      "From strategic positioning to high-craft visual systems, we ship brand and product experiences built to stand out.",
    href: "/design-intelligence",
    accent: BRAND_YELLOW,
  },
  {
    num: "03",
    tag: "PRODUCT ENGINEERING",
    title: "Scalable Web & AI Architecture",
    description:
      "Fast, resilient full-stack platforms and AI-powered workflows designed for speed, reliability, and long-term scale.",
    href: "/product-engineering",
    accent: BRAND_BLUE,
  },
  {
    num: "04",
    tag: "GROWTH & CONVERSION",
    title: "Performance Marketing & SEO",
    description:
      "Data-backed acquisition, CRO experimentation, and organic growth engines that compound revenue month over month.",
    href: "/ai-marketing-growth",
    accent: BRAND_YELLOW,
  },
];

interface TiltCapabilityCardProps {
  item: (typeof CAPABILITIES)[number];
  idx: number;
  darkMode: boolean;
  textPrimary: string;
  textMuted: string;
  hairline: string;
}

const TiltCapabilityCard = ({
  item,
  idx,
  darkMode,
  textPrimary,
  textMuted,
  hairline,
}: TiltCapabilityCardProps) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: idx * 0.08,
        ease: EASE_OUT_EXPO,
      }}
      style={{ height: "100%", perspective: "1000px" }}
    >
      <Link
        href={item.href}
        style={{ textDecoration: "none", display: "block", height: "100%" }}
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            height: "100%",
          }}
        >
          <Box
            sx={{
              boxSizing: "border-box",
              p: { xs: 3, sm: 4, md: 4.5 },
              height: "100%",
              position: "relative",
              borderRadius: "16px",
              border: hairline,
              backgroundColor: darkMode ? "#080D13" : "#F8FAFC",
              transition: "border-color 0.3s ease, background-color 0.3s ease",
              "&:hover": {
                borderColor: item.accent,
                backgroundColor: darkMode ? "#0B121B" : "#F1F5F9",
              },
              "&:hover .matrix-bar": {
                transform: "scaleX(1)",
              },
              "&:hover .matrix-arrow": {
                transform: "translate(3px, -3px)",
                color: item.accent,
              },
            }}
          >
            {/* Animated Top Accent Line */}
            <Box
              className="matrix-bar"
              sx={{
                position: "absolute",
                top: 0,
                left: 24,
                right: 24,
                height: "2px",
                backgroundColor: item.accent,
                transform: "scaleX(0)",
                transformOrigin: "left",
                transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />

            <Box sx={{ transform: "translateZ(24px)" }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2.5 }}
              >
                <Typography
                  sx={{
                    fontFamily: "monospace",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: item.accent,
                  }}
                >
                  {item.num} · {item.tag}
                </Typography>
                <ArrowOutward
                  className="matrix-arrow"
                  sx={{
                    fontSize: 18,
                    color: textMuted,
                    transition: "transform 0.25s ease, color 0.25s ease",
                  }}
                />
              </Stack>

              <Typography
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: { xs: 18, md: 22 },
                  fontWeight: 800,
                  lineHeight: 1.2,
                  color: textPrimary,
                  mb: 1.5,
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  fontFamily: kessel.style.fontFamily,
                  fontSize: 14.5,
                  lineHeight: 1.65,
                  color: textMuted,
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Box>
        </motion.div>
      </Link>
    </motion.div>
  );
};

interface BestServiceProps {
  darkMode?: boolean;
}

const BestService = ({ darkMode = false }: BestServiceProps) => {
  const bg = darkMode ? "#04080C" : COLORS.WHITE;
  const textPrimary = darkMode ? COLORS.WHITE : "#0B1219";
  const textMuted = darkMode ? "#8D9AA6" : "#5A6672";
  const hairline = darkMode
    ? "1px solid rgba(55, 158, 224, 0.16)"
    : "1px solid rgba(11, 18, 25, 0.1)";

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        position: "relative",
        backgroundColor: "transparent",
        color: textPrimary,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 5, md: 7 }, maxWidth: 760 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: BRAND_BLUE,
              }}
            />
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: BRAND_BLUE,
              }}
            >
              Creative Edge & Strategy
            </Typography>
          </Stack>

          <Typography
            component="h2"
            sx={{
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 28, sm: 38, md: 48 },
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: textPrimary,
              mb: 2,
            }}
          >
            Driving Conversions with our{" "}
            <Box component="span" sx={{ color: BRAND_BLUE }}>
              Creative Edge
            </Box>
          </Typography>

          <Typography
            sx={{
              fontFamily: kessel.style.fontFamily,
              fontSize: { xs: 14.5, md: 16 },
              lineHeight: 1.65,
              color: textMuted,
            }}
          >
            Our passionate &amp; strategic team builds stronger businesses in a
            digital-first era. With our deep understanding of the ever-evolving
            online landscape, we stay at the forefront of industry trends and
            technologies.
          </Typography>
        </Box>

        {/* 3D Tilt Capability Cards (No Images, Zero boxShadow) */}
        <Grid
          container
          rowSpacing={{ xs: 3, md: 4 }}
          columnSpacing={{ xs: 3, md: 4 }}
        >
          {CAPABILITIES.map((item, idx) => (
            <Grid key={item.num} size={{ xs: 12, md: 6 }}>
              <TiltCapabilityCard
                item={item}
                idx={idx}
                darkMode={darkMode}
                textPrimary={textPrimary}
                textMuted={textMuted}
                hairline={hairline}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default BestService;
