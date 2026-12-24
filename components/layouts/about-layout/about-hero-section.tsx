"use client";

import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { motion } from "motion/react";
import Image from "next/image";
import hero_img from "@/about-us/about-hero-updated.jpg";
import { COLORS } from "@/utils/enum";
import { archivo, kessel } from "@/utils/fonts";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const TEXT_DARK = COLORS.WHITE;
const TEXT_MUTED = "rgba(255, 255, 255, 0.72)";
const BRAND_BLUE = "#379EE0";

const LAB_PILLARS = [
  "Systematic Research",
  "Constant Improvement",
  "Geeks & Coders",
  "Storytellers & Artists",
];

const AboutHeroSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: "72vh", md: "84vh" },
        display: "flex",
        alignItems: "center",
        backgroundColor: COLORS.BLACK,
        backgroundImage:
          "radial-gradient(rgba(55, 158, 224, 0.12) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        color: TEXT_DARK,
        pt: { xs: 14, md: 18 },
        pb: { xs: 8, md: 12 },
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 7 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6.5 }}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            >
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 2,
                  py: 0.6,
                  mb: 3,
                  borderRadius: "999px",
                  border: "1px solid rgba(55, 158, 224, 0.3)",
                  backgroundColor: "rgba(55, 158, 224, 0.08)",
                }}
              >
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: BRAND_BLUE,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: "monospace",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: BRAND_BLUE,
                  }}
                >
                  Who We Are
                </Typography>
              </Box>

              <Typography
                component="h1"
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontSize: { xs: 40, sm: 54, md: 68 },
                  fontWeight: 800,
                  lineHeight: 1.04,
                  letterSpacing: "-0.02em",
                  color: TEXT_DARK,
                  mb: 3,
                }}
              >
                Brand{" "}
                <Box component="span" sx={{ color: BRAND_BLUE }}>
                  Scientist
                </Box>
              </Typography>

              <Typography
                sx={{
                  fontFamily: kessel.style.fontFamily,
                  fontSize: { xs: 16, sm: 17, md: 18 },
                  lineHeight: 1.75,
                  color: TEXT_MUTED,
                  maxWidth: 580,
                  mb: 4,
                }}
              >
                We call ourselves brand scientist. Like any driven scientist, we
                believe in doing systematic research. Our super power lies in
                our constant improvement in anything we do. We have our lab
                equipped with knowledge driven geeks, efficient coders, talented
                storytellers and driven artists. We like to push the boundaries
                of creativity. We specialize in solving problem with expertise.
                Our core focus is to make your brands stand out.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.25,
                }}
              >
                {LAB_PILLARS.map((pillar) => (
                  <Box
                    key={pillar}
                    sx={{
                      px: 1.75,
                      py: 0.75,
                      borderRadius: "10px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      fontFamily: kessel.style.fontFamily,
                      fontSize: 13,
                      fontWeight: 500,
                      color: TEXT_DARK,
                    }}
                  >
                    {pillar}
                  </Box>
                ))}
              </Box>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 5.5 }}>
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(8% 0% 0% 0%)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            >
              <Box
                sx={{
                  position: "relative",
                  p: 1.5,
                  borderRadius: "24px",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    height: { xs: 280, sm: 360, md: 440 },
                    borderRadius: "16px",
                    overflow: "hidden",
                    backgroundColor: "#EEF3F8",
                  }}
                >
                  <Image
                    src={hero_img}
                    alt="Brand Scientist - Digixito"
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 45vw"
                    style={{ objectFit: "cover" }}
                  />
                </Box>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutHeroSection;
