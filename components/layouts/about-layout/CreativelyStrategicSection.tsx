"use client";

import React, { useRef } from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import { motion, useScroll, useTransform } from "motion/react";
import { COLORS } from "@/utils/enum";
import { archivo } from "@/utils/fonts";

const BRAND_BLUE = "#379EE0";
const GOLD = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(20, 20, 19, 0.1)";

const CreativelyStrategicSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: "auto", md: 360 },
        py: { xs: 6, md: 0 },
        px: { xs: 2, md: 0 },
        background: "transparent",
        borderTop: HAIRLINE,
        borderBottom: HAIRLINE,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography
        sx={{
          display: { xs: "block", md: "none" },
          fontFamily: archivo.style.fontFamily,
          fontSize: 26,
          fontWeight: 900,
          textAlign: "center",
          textTransform: "uppercase",
          lineHeight: 1.35,
          color: "#141413",
        }}
      >
        Creatively{" "}
        <Box component="span" sx={{ color: BRAND_BLUE }}>
          Strategic
        </Box>{" "}
        <Box component="span" sx={{ color: "#2D8A5E" }}>
          ✦
        </Box>{" "}
        Strategically{" "}
        <Box component="span" sx={{ color: "#2D8A5E" }}>
          Creative
        </Box>
      </Typography>
    </Box>
  );
};

export default CreativelyStrategicSection;
