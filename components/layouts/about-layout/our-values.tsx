"use client";

import React from "react";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import {
  COUNTER_CARD_DATA,
  VALUE_CARD_DATA,
} from "@/assets/data/generic-array";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const BRAND_BLUE = "#379EE0";
const TEXT_DARK = COLORS.WHITE;
const TEXT_MUTED = "#8D9AA6";
const SURFACE_LIGHT = "#080D13";
const HAIRLINE = "1px solid rgba(55, 158, 224, 0.16)";

const Ourvalues = () => {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "transparent",
        color: TEXT_DARK,
        borderBottom: HAIRLINE,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 5, md: 7 }, maxWidth: 680 }}>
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
              Our Core Values
            </Typography>
          </Stack>

          <Typography
            component="h2"
            sx={{
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 28, sm: 38, md: 46 },
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: TEXT_DARK,
            }}
          >
            Principles That{" "}
            <Box component="span" sx={{ color: BRAND_BLUE }}>
              Define Us
            </Box>
          </Typography>
        </Box>

        {/* Values Grid (Zero boxShadow) */}
        <Grid
          container
          rowSpacing={4}
          columnSpacing={3}
          sx={{ mb: { xs: 6, md: 9 } }}
        >
          {VALUE_CARD_DATA.filter(
            (v, i, arr) => arr.findIndex((x) => x.number === v.number) === i
          ).map((val, idx) => (
            <Grid key={`${val.number}-${idx}`} size={{ xs: 12, sm: 6, md: 4 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.08,
                  ease: EASE_OUT_EXPO,
                }}
                style={{ height: "100%" }}
              >
                <Box
                  sx={{
                    boxSizing: "border-box",
                    position: "relative",
                    p: { xs: 3, md: 3.5 },
                    height: "100%",
                    borderRadius: "16px",
                    border: HAIRLINE,
                    backgroundColor: SURFACE_LIGHT,
                    overflow: "hidden",
                    transition: "border-color 0.25s ease, transform 0.25s ease",
                    "&:hover": {
                      borderColor: BRAND_BLUE,
                      transform: "translateY(-4px)",
                    },
                    "&:hover .val-bar": {
                      transform: "scaleX(1)",
                    },
                  }}
                >
                  <Box
                    className="val-bar"
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "3px",
                      backgroundColor: BRAND_BLUE,
                      transform: "scaleX(0)",
                      transformOrigin: "left",
                      transition:
                        "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />

                  <Typography
                    sx={{
                      fontFamily: "monospace",
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: BRAND_BLUE,
                      mb: 2,
                    }}
                  >
                    {val.number}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: monument.style.fontFamily,
                      fontSize: { xs: 18, md: 20 },
                      fontWeight: 800,
                      color: TEXT_DARK,
                      mb: 1.25,
                    }}
                  >
                    {val.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 14,
                      lineHeight: 1.65,
                      color: TEXT_MUTED,
                    }}
                  >
                    {val.description}
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Counter Metrics Strip */}
        <Grid
          container
          spacing={3}
          sx={{
            pt: { xs: 4, md: 5 },
            borderTop: HAIRLINE,
          }}
        >
          {COUNTER_CARD_DATA.map((item, idx) => (
            <Grid key={idx} size={{ xs: 6, md: 3 }}>
              <Typography
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: { xs: 28, md: 38 },
                  fontWeight: 800,
                  color: BRAND_BLUE,
                  lineHeight: 1.1,
                  mb: 0.75,
                }}
              >
                {item.number}
              </Typography>
              <Typography
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: TEXT_MUTED,
                }}
              >
                {item.title}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Ourvalues;
