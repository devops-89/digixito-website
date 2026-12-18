"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "motion/react";
import { COLORS } from "@/utils/enum";
import { monument } from "@/utils/fonts";

const BRAND_BLUE = "#379EE0";
const GOLD = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(55, 158, 224, 0.16)";

const CreativelyStrategicSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 5, md: 7 },
        backgroundColor: "transparent",
        color: "#0B1219",
        borderTop: HAIRLINE,
        borderBottom: HAIRLINE,
        overflow: "hidden",
      }}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
        style={{ display: "flex", width: "max-content", gap: "48px" }}
      >
        {[0, 1].map((i) => (
          <Typography
            key={i}
            sx={{
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 30, sm: 46, md: 62 },
              fontWeight: 900,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              color: "#0B1219",
            }}
          >
            creatively{" "}
            <Box component="span" sx={{ color: BRAND_BLUE }}>
              strategic
            </Box>{" "}
            <Box component="span" sx={{ color: GOLD }}>
              ✦
            </Box>{" "}
            strategically{" "}
            <Box component="span" sx={{ color: GOLD }}>
              creative
            </Box>{" "}
            <Box component="span" sx={{ color: BRAND_BLUE }}>
              ✦
            </Box>
          </Typography>
        ))}
      </motion.div>
    </Box>
  );
};

export default CreativelyStrategicSection;
