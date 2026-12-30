"use client";

import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import {
  ArrowBackIosNew,
  ArrowForwardIos,
  ArrowOutward,
} from "@mui/icons-material";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { archivo, kessel } from "@/utils/fonts";
import { ACTION_LINKS, PILLARS } from "./components/brandStoryData";

const TEXT_CHARCOAL = "#141413";
const TEXT_MUTED = "#666663";
const GREEN = "#2D8A5E";
const BLUE = "#379EE0";
const SERIF_FONT = 'Georgia, "Times New Roman", serif';

const STAGES = [
  { label: "Discovery", sub: "Week 1", green: 34, blue: 18 },
  { label: "Strategy", sub: "Week 2", green: 36, blue: 24 },
  { label: "Design", sub: "Week 3", green: 30, blue: 28 },
  { label: "Launch", sub: "Week 4", green: 24, blue: 42 },
];

const BrandStorySection = () => {
  const [activeCard, setActiveCard] = useState(0);
  const current = PILLARS[activeCard];

  const handlePrev = () =>
    setActiveCard((prev) => (prev - 1 + PILLARS.length) % PILLARS.length);
  const handleNext = () =>
    setActiveCard((prev) => (prev + 1) % PILLARS.length);

  const chartW = 460;
  const chartH = 220;
  const padX = 52;
  const padY = 32;
  const maxVal = 48;
  const getX = (idx: number) =>
    padX + (idx / (STAGES.length - 1)) * (chartW - padX * 2);
  const getY = (val: number) =>
    chartH - padY - (val / maxVal) * (chartH - padY * 2);

  const greenPoints = STAGES.map((s, i) => `${getX(i)},${getY(s.green)}`).join(" ");
  const bluePoints = STAGES.map((s, i) => `${getX(i)},${getY(s.blue)}`).join(" ");

  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 9, md: 13 },
        backgroundColor: "transparent",
        color: TEXT_CHARCOAL,
        borderBottom: "1px solid rgba(20, 20, 19, 0.1)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          {/* Left Column: 01 + Headline + Stacked Quote Card */}
          <Grid size={{ xs: 12, md: 5.5 }}>
            <Typography
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: { xs: 32, md: 40 },
                fontWeight: 400,
                color: TEXT_MUTED,
                lineHeight: 1,
                mb: 2,
              }}
            >
              01
            </Typography>

            <Typography
              component="h2"
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: { xs: 28, sm: 34, md: 38 },
                fontWeight: 600,
                lineHeight: 1.18,
                letterSpacing: "-0.02em",
                color: TEXT_CHARCOAL,
                mb: 4,
              }}
            >
              Innovative Brand Leaders — combining strategy, storytelling, and
              engineering.
            </Typography>

            {/* Stacked Quote Card */}
            <Box sx={{ position: "relative", pb: 2, mb: 3.5 }}>
              <Box
                sx={{
                  position: "absolute",
                  inset: "12px 12px 0 12px",
                  borderRadius: "14px",
                  backgroundColor: "#F2F0EA",
                  border: "1px solid rgba(20, 20, 19, 0.08)",
                }}
              />
              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,
                  borderRadius: "14px",
                  backgroundColor: "rgba(255, 255, 255, 0.45)",
                  border: "1px solid rgba(20, 20, 19, 0.12)",
                  p: { xs: 3, sm: 3.5 },
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.num}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Typography
                      sx={{
                        fontFamily: SERIF_FONT,
                        fontSize: { xs: 19, sm: 21 },
                        lineHeight: 1.42,
                        color: TEXT_CHARCOAL,
                        mb: 1.5,
                      }}
                    >
                      “{current.title}”
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: kessel.style.fontFamily,
                        fontSize: 14.5,
                        lineHeight: 1.65,
                        color: TEXT_MUTED,
                        mb: 1.5,
                      }}
                    >
                      {current.description}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "monospace",
                        fontSize: 11.5,
                        color: BLUE,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {current.num} · {current.tag}
                    </Typography>
                  </motion.div>
                </AnimatePresence>

                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{
                    mt: 2.5,
                    pt: 2,
                    borderTop: "1px solid rgba(20, 20, 19, 0.08)",
                  }}
                >
                  <Stack direction="row" spacing={0.75} alignItems="center">
                    {PILLARS.map((p, idx) => (
                      <Box
                        key={p.num}
                        component="button"
                        type="button"
                        onClick={() => setActiveCard(idx)}
                        aria-label={`Pillar ${idx + 1}`}
                        sx={{
                          width: idx === activeCard ? 18 : 6,
                          height: 6,
                          borderRadius: "999px",
                          border: "none",
                          cursor: "pointer",
                          backgroundColor:
                            idx === activeCard
                              ? TEXT_CHARCOAL
                              : "rgba(20, 20, 19, 0.2)",
                          transition: "all 0.2s ease",
                        }}
                      />
                    ))}
                  </Stack>

                  <Stack direction="row" spacing={1}>
                    <IconButton
                      size="small"
                      onClick={handlePrev}
                      aria-label="Previous pillar"
                      sx={{
                        border: "1px solid rgba(20, 20, 19, 0.14)",
                        color: TEXT_CHARCOAL,
                      }}
                    >
                      <ArrowBackIosNew sx={{ fontSize: 11 }} />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={handleNext}
                      aria-label="Next pillar"
                      sx={{
                        border: "1px solid rgba(20, 20, 19, 0.14)",
                        color: TEXT_CHARCOAL,
                      }}
                    >
                      <ArrowForwardIos sx={{ fontSize: 11 }} />
                    </IconButton>
                  </Stack>
                </Stack>
              </Box>
            </Box>

            <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
              {ACTION_LINKS.map((action) => (
                <Button
                  key={action.href}
                  component={Link}
                  href={action.href}
                  variant={action.variant}
                  endIcon={<ArrowOutward />}
                  sx={
                    action.variant === "contained"
                      ? {
                          backgroundColor: TEXT_CHARCOAL,
                          color: "#FAF9F6",
                          fontFamily: archivo.style.fontFamily,
                          fontWeight: 600,
                          fontSize: 13.5,
                          px: 3,
                          py: 1.15,
                          borderRadius: "999px",
                          textTransform: "none",
                          "&:hover": { backgroundColor: BLUE },
                        }
                      : {
                          borderColor: "rgba(20, 20, 19, 0.22)",
                          color: TEXT_CHARCOAL,
                          fontFamily: archivo.style.fontFamily,
                          fontWeight: 600,
                          fontSize: 13.5,
                          px: 3,
                          py: 1.15,
                          borderRadius: "999px",
                          textTransform: "none",
                          "&:hover": {
                            borderColor: BLUE,
                            color: BLUE,
                          },
                        }
                  }
                >
                  {action.label}
                </Button>
              ))}
            </Stack>
          </Grid>

          {/* Right Column: Spacer for Particle Crowd */}
          <Grid
            size={{ xs: 12, md: 6.5 }}
            sx={{
              display: { xs: "none", md: "block" },
              minHeight: { md: 360 },
            }}
          />
        </Grid>
      </Container>
    </Box>
  );
};

export default BrandStorySection;
