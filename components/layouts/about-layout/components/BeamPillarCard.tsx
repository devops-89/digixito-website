"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "motion/react";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";
import { BrandPillar, EASE_OUT_EXPO } from "./brandStoryData";

interface BeamPillarCardProps {
  item: BrandPillar;
  index: number;
}

const BeamPillarCard = ({ item, index }: BeamPillarCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: EASE_OUT_EXPO,
      }}
      style={{ height: "100%" }}
    >
      <Box
        sx={{
          position: "relative",
          height: "100%",
          borderRadius: "18px",
          p: "1.5px",
          overflow: "hidden",
          backgroundColor: "rgba(11, 18, 25, 0.08)",
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 4.5 + index * 0.7,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            inset: "-60%",
            background: `conic-gradient(from 0deg, transparent 68%, ${item.accent} 88%, transparent 100%)`,
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            boxSizing: "border-box",
            position: "relative",
            p: { xs: 3.5, md: 4 },
            height: "100%",
            borderRadius: "16.5px",
            backgroundColor: "#0D131A",
            overflow: "hidden",
            zIndex: 1,
          }}
        >
          <Typography
            aria-hidden
            sx={{
              position: "absolute",
              top: 12,
              right: 20,
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 44, md: 54 },
              fontWeight: 900,
              lineHeight: 1,
              color: "rgba(11, 18, 25, 0.05)",
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            {item.num}
          </Typography>

          <Box
            sx={{
              width: 28,
              height: "2px",
              backgroundColor: item.accent,
              mb: 2.5,
            }}
          />

          <Typography
            sx={{
              fontFamily: "monospace",
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: item.accent,
              mb: 1.5,
            }}
          >
            {item.tag}
          </Typography>

          <Typography
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: { xs: 20, md: 22 },
              fontWeight: 700,
              lineHeight: 1.3,
              letterSpacing: "-0.01em",
              color: "#FFFFFF",
              mb: 1.5,
              position: "relative",
              zIndex: 1,
            }}
          >
            {item.title}
          </Typography>

          <Typography
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: 14,
              lineHeight: 1.65,
              color: "rgba(255, 255, 255, 0.72)",
              position: "relative",
              zIndex: 1,
            }}
          >
            {item.description}
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

export default BeamPillarCard;
