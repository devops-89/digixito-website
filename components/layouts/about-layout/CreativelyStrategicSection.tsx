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
        minHeight: { xs: 260, md: 360 },
        background: "transparent",
        borderTop: HAIRLINE,
        borderBottom: HAIRLINE,
      }}
    />
  );
};

export default CreativelyStrategicSection;
