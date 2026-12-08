"use client";

import React, { useRef } from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import Link from "next/link";
import AIParticleCanvas from "@/components/widgets/AIParticleCanvas";
import { kessel, kessel_bold } from "@/utils/fonts";

const MOUSE_CONTROLS = { enabled: true, radius: 130, strength: 6.5 };

const HeroSection4 = () => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const particleAnchorRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <Box
        ref={heroRef}
        component="section"
        sx={{
          position: "relative",
          width: "100%",
          minHeight: { xs: "auto", lg: "100vh" },
          backgroundColor: "transparent",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          pt: { xs: 13, sm: 15, lg: 16 },
          pb: { xs: 4, lg: 4 },
        }}
      >
        {/* Main Two-Column Hero Content aligned inside Container */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            width: "100%",
            position: "relative",
            zIndex: 3,
          }}
        >
          <Container maxWidth="lg">
            <Grid container alignItems="center" spacing={{ xs: 4, lg: 3 }}>
              {/* LEFT COLUMN: Content Side */}
              <Grid size={{ xs: 12, lg: 6 }}>
                <Box sx={{ maxWidth: 580 }}>
                  {/* Eyebrow Label matching Futurist-IQ cyan-teal accent */}
                  <Typography
                    sx={{
                      fontSize: { xs: 11, sm: 12 },
                      fontWeight: 600,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "#379EE0",
                      fontFamily: kessel.style.fontFamily,
                      mb: { xs: 2, md: 3 },
                    }}
                  >
                    AI CONSULTANCY &amp; ENGINEERING
                  </Typography>

                  {/* Hero Display Headline */}
                  <Typography
                    component="h1"
                    sx={{
                      fontSize: { xs: 40, sm: 54, md: 64, lg: 72 },
                      fontWeight: 800,
                      lineHeight: 1.05,
                      letterSpacing: "-0.025em",
                      color: "#F3F6F8",
                      fontFamily: kessel_bold.style.fontFamily,
                      mb: { xs: 2.5, md: 3.5 },
                    }}
                  >
                    Intelligence
                    <br />
                    for{" "}
                    <Box
                      component="span"
                      sx={{ color: "#379EE0" }}
                    >
                      what
                      <br />
                      comes next.
                    </Box>
                  </Typography>

                  {/* Supporting Subtitle */}
                  <Typography
                    sx={{
                      fontSize: { xs: 15, sm: 16.5, md: 17 },
                      lineHeight: 1.65,
                      color: "#8D9AA6",
                      fontFamily: kessel.style.fontFamily,
                      maxWidth: 510,
                      mb: { xs: 3.5, md: 4.5 },
                    }}
                  >
                    Digixito designs AI strategy, intelligent automation and
                    bespoke software for organizations that intend to lead the
                    next decade &mdash; not react to it.
                  </Typography>

                  {/* Pill Action Buttons */}
                  <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                    <Button
                      component={Link}
                      href="/contact-us"
                      sx={{
                        borderRadius: "999px",
                        backgroundColor: "#379EE0",
                        color: "#050A0E",
                        fontSize: { xs: 11, sm: 11.5 },
                        fontWeight: 800,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        fontFamily: kessel_bold.style.fontFamily,
                        px: { xs: 3, sm: 3.6 },
                        py: { xs: 1.4, sm: 1.6 },
                        transition: "all 0.3s ease",
                        "&:hover": {
                          opacity: 0.92,
                          transform: "translateY(-1px)",
                          boxShadow: "0 8px 24px rgba(55, 158, 224, 0.28)",
                        },
                      }}
                    >
                      START A PROJECT
                    </Button>

                    <Button
                      component={Link}
                      href="/ai-transformation"
                      sx={{
                        borderRadius: "999px",
                        backgroundColor: "rgba(255, 255, 255, 0.02)",
                        color: "#E4EAEE",
                        border: "1px solid rgba(255, 255, 255, 0.16)",
                        fontSize: { xs: 11, sm: 11.5 },
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        fontFamily: kessel_bold.style.fontFamily,
                        px: { xs: 3, sm: 3.6 },
                        py: { xs: 1.4, sm: 1.6 },
                        transition: "all 0.3s ease",
                        "&:hover": {
                          backgroundColor: "rgba(255, 255, 255, 0.06)",
                          borderColor: "rgba(55, 158, 224, 0.55)",
                        },
                      }}
                    >
                      WHAT WE DO
                    </Button>
                  </Stack>
                </Box>
              </Grid>

              {/* RIGHT COLUMN: Anchor Box where Wavy Neural Sculpture assembles */}
              <Grid size={{ xs: 12, lg: 6 }}>
                <Box
                  ref={particleAnchorRef}
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: { xs: "340px", sm: "440px", md: "500px", lg: "560px" },
                    pointerEvents: "none",
                  }}
                />
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Bottom Centered Scroll Indicator */}
        <Box
          sx={{
            position: "relative",
            zIndex: 3,
            textAlign: "center",
            pt: { xs: 3, lg: 1 },
          }}
        >
          <Typography
            sx={{
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#379EE0",
              opacity: 0.75,
              fontFamily: kessel.style.fontFamily,
            }}
          >
            SCROLL
          </Typography>
        </Box>
      </Box>

      {/* Fixed Full-Viewport Particle Layer: Assembled in Hero -> Dissolves into Dark-Mode Page Background on Scroll */}
      <AIParticleCanvas
        heroRef={heroRef}
        anchorRef={particleAnchorRef}
        friction={0.8}
        ease={0.085}
        mouseControls={MOUSE_CONTROLS}
      />
    </>
  );
};

export default HeroSection4;
