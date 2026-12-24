"use client";

import React from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { ArrowOutward } from "@mui/icons-material";
import { motion } from "motion/react";
import Link from "next/link";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const BRAND_BLUE = "#379EE0";
const GOLD = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(55, 158, 224, 0.16)";

const HIGHLIGHTS = [
  {
    num: "01",
    title: "Out of the Box Thinking",
    accent: BRAND_BLUE,
  },
  {
    num: "02",
    title: "Unique Brand Personality",
    accent: GOLD,
  },
  {
    num: "03",
    title: "Competitive Advantage",
    accent: BRAND_BLUE,
  },
];

const CompetitiveAdvantageSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 9, md: 13 },
        backgroundColor: "transparent",
        color: "#FFFFFF",
        borderTop: HAIRLINE,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 7 }} alignItems="center">
          {/* Left: Statement + CTA */}
          <Grid size={{ xs: 12, md: 6.5 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            >
              <Typography
                sx={{
                  fontFamily: "monospace",
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: GOLD,
                  mb: 2,
                }}
              >
                ● Moving Forward
              </Typography>

              <Typography
                component="h2"
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontSize: { xs: 28, sm: 36, md: 44 },
                  fontWeight: 800,
                  lineHeight: 1.08,
                  color: "#FFFFFF",
                  mb: 2.5,
                }}
              >
                Moving{" "}
                <Box component="span" sx={{ color: BRAND_BLUE }}>
                  Forward
                </Box>{" "}
                <Box component="span" sx={{ color: GOLD }}>
                  Together
                </Box>
              </Typography>

              <Typography
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontSize: { xs: 15.5, md: 17 },
                  lineHeight: 1.75,
                  color: "rgba(255, 255, 255, 0.72)",
                  maxWidth: 520,
                  mb: 4,
                }}
              >
                Constantly believing in moving forward with our{" "}
                <Box component="span" sx={{ color: "#FFFFFF", fontWeight: 600 }}>
                  out of the box thinking
                </Box>{" "}
                and sheer dedication, we give brands{" "}
                <Box component="span" sx={{ color: "#FFFFFF", fontWeight: 600 }}>
                  an unique personality
                </Box>{" "}
                with competitive advantage.
              </Typography>

              <Button
                component={Link}
                href="/contact-us"
                endIcon={<ArrowOutward />}
                sx={{
                  backgroundColor: GOLD,
                  color: "#FFFFFF",
                  fontFamily: archivo.style.fontFamily,
                  fontWeight: 700,
                  fontSize: 14,
                  px: 3.5,
                  py: 1.35,
                  borderRadius: "999px",
                  textTransform: "none",
                  "&:hover": { backgroundColor: "#E5D530" },
                }}
              >
                Start Your Journey
              </Button>
            </motion.div>
          </Grid>

          {/* Right: 3 Interactive Hairline Rows */}
          <Grid size={{ xs: 12, md: 5.5 }}>
            <Box sx={{ borderTop: HAIRLINE }}>
              {HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                      py: 3,
                      borderBottom: HAIRLINE,
                      transition: "transform 0.25s ease",
                      "&:hover": { transform: "translateX(8px)" },
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Typography
                        sx={{
                          fontFamily: "monospace",
                          fontSize: 12,
                          fontWeight: 700,
                          color: item.accent,
                        }}
                      >
                        {item.num}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: archivo.style.fontFamily,
                          fontSize: { xs: 18, md: 20 },
                          fontWeight: 700,
                          color: "#FFFFFF",
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Stack>
                    <ArrowOutward sx={{ fontSize: 18, color: item.accent }} />
                  </Stack>
                </motion.div>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CompetitiveAdvantageSection;
