"use client";

import React, { useRef } from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import { motion, useScroll, useTransform } from "motion/react";
import { COLORS } from "@/utils/enum";
import { archivo } from "@/utils/fonts";

const BRAND_BLUE = "#379EE0";
const GOLD = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(55, 158, 224, 0.16)";

const CreativelyStrategicSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, -24]);
  const leftRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-18, 0, 14]);
  const rightRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, -14]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1.04, 0.92]);
  const starRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.35, 1, 1, 0.35]);

  return (
    <Box
      ref={sectionRef}
      sx={{
        position: "relative",
        py: { xs: 8, md: 12 },
        background:
          "linear-gradient(180deg, rgba(55, 158, 224, 0.04) 0%, rgba(255, 236, 68, 0.02) 100%)",
        color: "#FFFFFF",
        borderTop: HAIRLINE,
        borderBottom: HAIRLINE,
        perspective: "1000px",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems="center"
          justifyContent="center"
          spacing={{ xs: 2.5, md: 5 }}
          sx={{ textAlign: "center", transformStyle: "preserve-3d" }}
        >
          <motion.div
            style={{
              rotateX,
              rotateY: leftRotateY,
              scale,
              opacity,
              transformStyle: "preserve-3d",
            }}
          >
            <Typography
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: { xs: 30, sm: 42, md: 52 },
                fontWeight: 900,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                lineHeight: 1.1,
              }}
            >
              <Box
                component="span"
                sx={{
                  color: "transparent",
                  WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.55)",
                }}
              >
                creatively{" "}
              </Box>
              <Box component="span" sx={{ color: BRAND_BLUE }}>
                strategic
              </Box>
            </Typography>
          </motion.div>

          <motion.div style={{ rotate: starRotate, scale, opacity }}>
            <Box
              component="span"
              sx={{
                display: "inline-block",
                color: GOLD,
                fontSize: { xs: 24, md: 32 },
                lineHeight: 1,
              }}
            >
              ✦
            </Box>
          </motion.div>

          <motion.div
            style={{
              rotateX,
              rotateY: rightRotateY,
              scale,
              opacity,
              transformStyle: "preserve-3d",
            }}
          >
            <Typography
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: { xs: 30, sm: 42, md: 52 },
                fontWeight: 900,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                lineHeight: 1.1,
              }}
            >
              <Box
                component="span"
                sx={{
                  color: "transparent",
                  WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.55)",
                }}
              >
                strategically{" "}
              </Box>
              <Box component="span" sx={{ color: GOLD }}>
                creative
              </Box>
            </Typography>
          </motion.div>
        </Stack>
      </Container>
    </Box>
  );
};

export default CreativelyStrategicSection;
