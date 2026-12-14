"use client";

import React from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { ArrowOutward } from "@mui/icons-material";
import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import heroImage1 from "@/banners/details_hero_Section1.png";
import { useDetailsStore } from "@/store/useDetailsStore";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";
import { DETAILS_PAGE_PROPS } from "@/utils/types";
import OurServices from "./our-services";
import DevelopmentProcess from "./development-process";
import FaqSection from "@/components/widgets/faq-section";
import SecureConnect from "@/components/widgets/secure-connect";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const BRAND_BLUE = "#379EE0";
const TEXT_DARK = "#0B1219";
const TEXT_MUTED = "#5A6672";
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.1)";

const DetailsLayout = () => {
  const { data } = useDetailsStore();
  const pageData = data as DETAILS_PAGE_PROPS | null;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <Box
      sx={{
        backgroundColor: COLORS.WHITE,
        color: TEXT_DARK,
        minHeight: "100vh",
      }}
    >
      {/* Top Reading Progress Bar */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: "0% 50%",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          backgroundColor: BRAND_BLUE,
          zIndex: 1200,
        }}
      />

      {/* Editorial Hero */}
      {pageData && (
        <Box
          sx={{
            pt: { xs: 14, md: 18 },
            pb: { xs: 7, md: 10 },
            borderBottom: HAIRLINE,
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
              <Grid size={{ xs: 12, md: 6.5 }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    sx={{ mb: 2 }}
                  >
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
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: BRAND_BLUE,
                      }}
                    >
                      What We Offer · {pageData.title}
                    </Typography>
                  </Stack>

                  <Typography
                    component="h1"
                    sx={{
                      fontFamily: monument.style.fontFamily,
                      fontSize: { xs: 30, sm: 42, md: 52 },
                      fontWeight: 800,
                      lineHeight: 1.06,
                      letterSpacing: "-0.02em",
                      color: TEXT_DARK,
                      mb: 2.5,
                    }}
                  >
                    {pageData.heroSection?.heading}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: { xs: 15, md: 16.5 },
                      lineHeight: 1.65,
                      color: TEXT_MUTED,
                      mb: 4,
                      maxWidth: 540,
                    }}
                  >
                    {pageData.heroSection?.description}
                  </Typography>

                  <Button
                    component={Link}
                    href="/contact-us"
                    endIcon={<ArrowOutward />}
                    sx={{
                      backgroundColor: BRAND_BLUE,
                      color: COLORS.WHITE,
                      fontFamily: archivo.style.fontFamily,
                      fontWeight: 700,
                      fontSize: 14,
                      px: 3.5,
                      py: 1.35,
                      borderRadius: "999px",
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: "#2589C9",
                      },
                    }}
                  >
                    Start a Project
                  </Button>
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
                      height: { xs: 260, sm: 340, md: 400 },
                      borderRadius: "20px",
                      overflow: "hidden",
                      border: HAIRLINE,
                      backgroundColor: "#F4F7FA",
                      backgroundImage: `url(${heroImage1.src})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                </motion.div>
              </Grid>
            </Grid>
          </Container>
        </Box>
      )}

      <OurServices />
      <DevelopmentProcess />
      <FaqSection />
      <SecureConnect />
    </Box>
  );
};

export default DetailsLayout;
