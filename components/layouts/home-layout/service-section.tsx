"use client";

import bgImage1 from "@/homepage/best-service1.png";
import bgImage2 from "@/homepage/best-service2.png";
import { COLORS } from "@/utils/enum";
import { archivo, kessel } from "@/utils/fonts";
import { ArrowOutward } from "@mui/icons-material";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import React, { useState } from "react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const BRAND_BLUE = "#379EE0";
const BRAND_YELLOW = COLORS.PRIMARY;

const SERVICES = [
  {
    num: "01",
    title: "AI Transformation",
    shortDesc: "LLMs, predictive automation & intelligent workflows",
    headline: "We study the game before we rewrite the rules",
    points: [
      "Specialists who speak the language of successful results",
      "We build foundations that outlast economies.",
    ],
    href: "/ai-transformation",
    image: bgImage1.src,
    accent: BRAND_BLUE,
  },
  {
    num: "02",
    title: "Business Transformation",
    shortDesc: "Operating models rebuilt for measurable scale",
    headline: "Modernize operations without slowing momentum",
    points: [
      "Streamlined workflows engineered for enterprise agility",
      "Data-backed decisions at every level of execution.",
    ],
    href: "/business-transformation",
    image: bgImage2.src,
    accent: BRAND_YELLOW,
  },
  {
    num: "03",
    title: "Product Engineering",
    shortDesc: "Resilient cloud architectures & full-stack platforms",
    headline: "Software built for speed, scale, and longevity",
    points: [
      "High-craft interfaces paired with fault-tolerant backends",
      "Ship faster with clean, maintainable architecture.",
    ],
    href: "/product-engineering",
    image: bgImage1.src,
    accent: BRAND_BLUE,
  },
  {
    num: "04",
    title: "Design Intelligence",
    shortDesc: "Brand systems & high-converting digital experiences",
    headline: "Design that commands attention and drives action",
    points: [
      "Cohesive visual systems across web, mobile, and brand",
      "Every interaction tuned for clarity and conversion.",
    ],
    href: "/design-intelligence",
    image: bgImage2.src,
    accent: BRAND_YELLOW,
  },
  {
    num: "05",
    title: "AI Marketing & Growth",
    shortDesc: "Performance engines & full-funnel attribution",
    headline: "Turn attention into compounding revenue",
    points: [
      "AI-assisted acquisition, CRO, and organic growth",
      "Measurable ROI across every customer touchpoint.",
    ],
    href: "/ai-marketing-growth",
    image: bgImage1.src,
    accent: BRAND_BLUE,
  },
];

interface ServiceSectionProps {
  darkMode?: boolean;
}

const ServiceSection = ({ darkMode = false }: ServiceSectionProps) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = SERVICES[activeIdx];

  const bg = darkMode ? "#04080C" : COLORS.WHITE;
  const surface = darkMode ? "#080D13" : "#F5F7FA";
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
        backgroundColor: bg,
        color: textPrimary,
        borderTop: hairline,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 4, md: 5 } }}>
          <Typography
            component="h2"
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: { xs: 30, sm: 40, md: 50 },
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: textPrimary,
              mb: 1.5,
            }}
          >
            What We{" "}
            <Box component="span" sx={{ color: BRAND_BLUE }}>
              Do
            </Box>
          </Typography>
          <Typography
            sx={{
              fontFamily: kessel.style.fontFamily,
              fontSize: { xs: 14.5, md: 16 },
              lineHeight: 1.6,
              color: textMuted,
              maxWidth: 560,
            }}
          >
            Build an AI-powered business with Digixito — strategy, engineering,
            and design intelligence unified.
          </Typography>
        </Box>

        {/* Mobile: Compact 2-Column Service Tiles */}
        <Box
          sx={{
            display: { xs: "grid", md: "none" },
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 1.25,
            mb: 3.5,
          }}
        >
          {SERVICES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <Box
                key={item.num}
                onClick={() => setActiveIdx(idx)}
                sx={{
                  gridColumn:
                    idx === SERVICES.length - 1 ? "1 / -1" : "auto",
                  p: 1.5,
                  borderRadius: "12px",
                  cursor: "pointer",
                  border: isActive ? `1px solid ${item.accent}` : hairline,
                  backgroundColor: isActive ? surface : "transparent",
                  transition: "all 0.2s ease",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "monospace",
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: isActive ? item.accent : textMuted,
                    mb: 0.35,
                  }}
                >
                  {item.num}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: archivo.style.fontFamily,
                    fontSize: 13,
                    fontWeight: isActive ? 700 : 500,
                    lineHeight: 1.25,
                    color: isActive
                      ? item.accent
                      : darkMode
                        ? COLORS.WHITE
                        : "#0B1219",
                  }}
                >
                  {item.title}
                </Typography>
              </Box>
            );
          })}
        </Box>

        {/* Desktop: Horizontal Pill Tabs */}
        <Stack
          direction="row"
          spacing={1.25}
          flexWrap="wrap"
          useFlexGap
          sx={{ display: { xs: "none", md: "flex" }, mb: 6 }}
        >
          {SERVICES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <Box
                key={item.num}
                onClick={() => setActiveIdx(idx)}
                sx={{
                  px: 2.25,
                  py: 1.1,
                  borderRadius: "999px",
                  cursor: "pointer",
                  border: isActive ? `1px solid ${item.accent}` : hairline,
                  backgroundColor: isActive ? surface : "transparent",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: item.accent,
                  },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: kessel.style.fontFamily,
                    fontSize: 13.5,
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? item.accent : textMuted,
                  }}
                >
                  {item.num} · {item.title}
                </Typography>
              </Box>
            );
          })}
        </Stack>

        {/* Editorial 2-Column Showcase (Zero boxShadow) */}
        <Box
          sx={{
            border: hairline,
            borderRadius: "20px",
            backgroundColor: surface,
            p: { xs: 3, sm: 4, md: 5 },
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.num}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            >
              <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
                {/* Left: Editorial Copy + Points + CTA */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography
                    sx={{
                      fontFamily: "monospace",
                      fontSize: 11.5,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: active.accent,
                      mb: 1.5,
                    }}
                  >
                    {active.num} · {active.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: { xs: 22, sm: 28, md: 32 },
                      fontWeight: 800,
                      lineHeight: 1.15,
                      color: textPrimary,
                      mb: 2,
                    }}
                  >
                    {active.headline}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: kessel.style.fontFamily,
                      fontSize: 15,
                      lineHeight: 1.6,
                      color: textMuted,
                      mb: 3,
                    }}
                  >
                    {active.shortDesc}
                  </Typography>

                  <Stack spacing={1.5} sx={{ mb: 4 }}>
                    {active.points.map((pt, i) => (
                      <Box
                        key={i}
                        sx={{
                          pl: 2,
                          borderLeft: `2px solid ${active.accent}`,
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: kessel.style.fontFamily,
                            fontSize: 14,
                            color: textPrimary,
                          }}
                        >
                          {pt}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>

                  <Button
                    component={Link}
                    href={active.href}
                    endIcon={<ArrowOutward />}
                    variant="outlined"
                    sx={{
                      borderColor: active.accent,
                      color: active.accent,
                      borderRadius: "999px",
                      px: 3,
                      py: 1,
                      fontFamily: kessel.style.fontFamily,
                      fontWeight: 700,
                      fontSize: 13.5,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: active.accent,
                        backgroundColor: "rgba(55, 158, 224, 0.08)",
                      },
                    }}
                  >
                    Explore {active.title}
                  </Button>
                </Grid>

                {/* Right: Clean Visual Frame */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <Box
                    sx={{
                      position: "relative",
                      height: { xs: 240, sm: 300, md: 360 },
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: hairline,
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage: `url(${active.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </motion.div>
          </AnimatePresence>
        </Box>
      </Container>
    </Box>
  );
};

export default ServiceSection;
