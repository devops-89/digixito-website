"use client";

import React, { useRef } from "react";
import { Box, Container, Typography } from "@mui/material";
import { motion, useScroll, useTransform } from "motion/react";
import { COLORS } from "@/utils/enum";
import { kessel, monument } from "@/utils/fonts";
import { WORK_CARD_PROPS } from "@/utils/types";

interface ParallaxCardItemProps {
  item: WORK_CARD_PROPS;
  index: number;
  total: number;
}

const ParallaxCardSlide = ({ item, index, total }: ParallaxCardItemProps) => {
  const slideRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: slideRef,
    offset: ["start end", "end start"],
  });

  // Opposite parallax speeds for full-bleed background image vs foreground content
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 1.04]);
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], ["40px", "0px", "-28px"]);

  return (
    <Box
      ref={slideRef}
      sx={{
        position: "sticky",
        top: 0,
        height: { xs: "88vh", md: "100vh" },
        width: "100%",
        zIndex: index + 1,
        overflow: "hidden",
        backgroundColor: "#04080C",
        borderTop: "1px solid rgba(255, 255, 255, 0.14)",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Full-bleed Parallax Background Visual */}
      <Box
        component={motion.div}
        style={{ y: bgY, scale: bgScale }}
        sx={{
          position: "absolute",
          inset: "-14%",
          backgroundImage: `url(${item.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.85) saturate(1.05)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Editorial Dark Scrim */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(4, 8, 12, 0.45)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Single Card Stage Content */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          pt: { xs: 10, md: 12 },
          pb: { xs: 4, md: 6 },
        }}
      >
        <Box
          component={motion.div}
          style={{ y: contentY }}
          sx={{ maxWidth: 680 }}
        >
          {/* Title */}
          <Typography
            component="h3"
            sx={{
              color: COLORS.WHITE,
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 28, sm: 40, md: 52 },
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              textTransform: "capitalize",
              mb: { xs: 2, md: 3 },
            }}
          >
            {item.title}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

interface WorkParallaxCardsProps {
  cards: WORK_CARD_PROPS[];
}

const WorkParallaxCards = ({ cards }: WorkParallaxCardsProps) => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        mt: { xs: 4, md: 6 },
      }}
    >
      {cards.map((item, i) => (
        <ParallaxCardSlide
          key={item.number || i}
          item={item}
          index={i}
          total={cards.length}
        />
      ))}
    </Box>
  );
};

export default WorkParallaxCards;
