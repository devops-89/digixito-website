"use client";

import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { motion } from "motion/react";
import Image from "next/image";
import hero_img from "@/about-us/about-hero-updated.jpg";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const TEXT_DARK = "#0B1219";
const TEXT_MUTED = "#5A6672";
const BRAND_BLUE = "#379EE0";

const AboutHeroSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: "72vh", md: "82vh" },
        display: "flex",
        alignItems: "center",
        backgroundColor: COLORS.WHITE,
        color: TEXT_DARK,
        pt: { xs: 14, md: 18 },
        pb: { xs: 8, md: 12 },
        borderBottom: "1px solid rgba(11, 18, 25, 0.1)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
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
                  Brand Scientists
                </Typography>
              </Box>

              <Typography
                component="h1"
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: { xs: 36, sm: 50, md: 64 },
                  fontWeight: 800,
                  lineHeight: 1.05,
                  color: TEXT_DARK,
                  mb: 3,
                }}
              >
                Who We{" "}
                <Box component="span" sx={{ color: BRAND_BLUE }}>
                  Are
                </Box>
              </Typography>

              <Typography
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontStyle: "italic",
                  fontSize: { xs: 15, sm: 16.5, md: 17.5 },
                  lineHeight: 1.8,
                  color: TEXT_MUTED,
                  maxWidth: 600,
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
                  height: { xs: 280, sm: 360, md: 430 },
                  borderRadius: "20px",
                  overflow: "hidden",
                  border: "1px solid rgba(11, 18, 25, 0.1)",
                  backgroundColor: "#F4F7FA",
                }}
              >
                <Image
                  src={hero_img}
                  alt="Who We Are - Digixito"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                  style={{ objectFit: "cover" }}
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutHeroSection;
