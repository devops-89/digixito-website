"use client";

import React, { useEffect, useState } from "react";
import { Box, Container, Grid, IconButton, Stack, Typography } from "@mui/material";
import {
  ArrowBackIosNew,
  ArrowDownward,
  ArrowForwardIos,
  Pause,
  PlayArrow,
} from "@mui/icons-material";
import { AnimatePresence, motion } from "motion/react";
import { archivo, kessel } from "@/utils/fonts";

const BG_CREAM = "#FAF9F6";
const TEXT_CHARCOAL = "#141413";
const TEXT_MUTED = "#666663";
const BRAND_BLUE = "#379EE0";
const SERIF_FONT = 'Georgia, "Times New Roman", serif';

const HERO_QUOTES = [
  {
    quote:
      "We call ourselves brand scientists — driven by systematic research and constant improvement in everything we build.",
    meta: "01 · Systematic Research",
  },
  {
    quote:
      "Our lab is equipped with knowledge-driven geeks, efficient coders, talented storytellers, and driven artists.",
    meta: "02 · Multidisciplinary Lab",
  },
  {
    quote:
      "We push the boundaries of creativity and specialize in solving complex brand problems with deep expertise.",
    meta: "03 · Creative Problem Solving",
  },
  {
    quote:
      "Our core focus is simple: to make your brand stand out with clarity, craft, and measurable impact.",
    meta: "04 · Brand Standout",
  },
];

const AboutHeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_QUOTES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_QUOTES.length) % HERO_QUOTES.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_QUOTES.length);
  };

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: "82vh", md: "90vh" },
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "transparent",
        color: TEXT_CHARCOAL,
        pt: { xs: 14, md: 18 },
        pb: { xs: 4, md: 5 },
        borderBottom: "1px solid rgba(20, 20, 19, 0.1)",
      }}
    >
      <Container maxWidth="lg" sx={{ my: "auto" }}>
        <Grid container spacing={{ xs: 5, md: 7 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: BRAND_BLUE,
                mb: 2,
              }}
            >
              Who We Are · Brand Scientist
            </Typography>

            <Typography
              component="h1"
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: { xs: 36, sm: 48, md: 58 },
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                color: TEXT_CHARCOAL,
                mb: 3.5,
              }}
            >
              Brand{" "}
              <Box component="span" sx={{ color: BRAND_BLUE }}>
                Scientist
              </Box>
            </Typography>

            {/* Rotating Editorial Serif Quote */}
            <Box sx={{ minHeight: { xs: 150, md: 170 }, mb: 2 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <Typography
                    sx={{
                      fontFamily: SERIF_FONT,
                      fontSize: { xs: 22, sm: 27, md: 32 },
                      lineHeight: 1.38,
                      color: TEXT_CHARCOAL,
                      mb: 2,
                    }}
                  >
                    “{HERO_QUOTES[activeIndex].quote}”
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: kessel.style.fontFamily,
                      fontSize: 13.5,
                      color: TEXT_MUTED,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {HERO_QUOTES[activeIndex].meta}
                  </Typography>
                </motion.div>
              </AnimatePresence>
            </Box>
          </Grid>

          <Grid
            size={{ xs: 12, md: 5 }}
            sx={{
              display: { xs: "none", md: "block" },
              minHeight: { md: 390 },
            }}
          />
        </Grid>
      </Container>

      {/* Bottom Controls Bar (Anthropic-style) */}
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            pt: 2,
          }}
        >
          <Box sx={{ width: { xs: 0, sm: 160 } }} />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: TEXT_MUTED,
            }}
          >
            <ArrowDownward sx={{ fontSize: 18 }} />
          </Box>

          <Stack direction="row" alignItems="center" spacing={1.5}>
            <IconButton
              size="small"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play motion" : "Pause motion"}
              sx={{
                border: "1px solid rgba(20, 20, 19, 0.14)",
                color: TEXT_CHARCOAL,
                borderRadius: "999px",
                px: 1.5,
                py: 0.5,
                gap: 0.5,
                fontSize: 12,
                fontFamily: kessel.style.fontFamily,
              }}
            >
              {isPaused ? (
                <PlayArrow sx={{ fontSize: 15 }} />
              ) : (
                <Pause sx={{ fontSize: 15 }} />
              )}
              <Typography component="span" sx={{ fontSize: 12 }}>
                {isPaused ? "Play" : "Pause"}
              </Typography>
            </IconButton>

            <Stack
              direction="row"
              alignItems="center"
              spacing={0.5}
              sx={{
                border: "1px solid rgba(20, 20, 19, 0.14)",
                borderRadius: "999px",
                px: 1,
                py: 0.25,
              }}
            >
              <IconButton
                size="small"
                onClick={handlePrev}
                aria-label="Previous quote"
                sx={{ color: TEXT_CHARCOAL, p: 0.5 }}
              >
                <ArrowBackIosNew sx={{ fontSize: 12 }} />
              </IconButton>
              <Typography
                sx={{
                  fontFamily: "monospace",
                  fontSize: 12,
                  color: TEXT_MUTED,
                  px: 0.75,
                }}
              >
                {activeIndex + 1} / {HERO_QUOTES.length}
              </Typography>
              <IconButton
                size="small"
                onClick={handleNext}
                aria-label="Next quote"
                sx={{ color: TEXT_CHARCOAL, p: 0.5 }}
              >
                <ArrowForwardIos sx={{ fontSize: 12 }} />
              </IconButton>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutHeroSection;
