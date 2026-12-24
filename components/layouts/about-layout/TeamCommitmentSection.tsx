"use client";

import React from "react";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import Image from "next/image";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const BRAND_BLUE = "#379EE0";
const GOLD = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(55, 158, 224, 0.16)";

const COMMITMENTS = [
  {
    num: "01",
    title: "Creativity",
    desc: "Fresh, boundary-pushing ideas tailored to make your brand stand out.",
    accent: BRAND_BLUE,
  },
  {
    num: "02",
    title: "Storytelling",
    desc: "Narratives that connect emotionally and turn audiences into loyal advocates.",
    accent: GOLD,
  },
  {
    num: "03",
    title: "Perseverance",
    desc: "Sticklers for deadlines — we leave no stone unturned to deliver tangible value.",
    accent: BRAND_BLUE,
  },
];

const TeamCommitmentSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 9, md: 13 },
        backgroundColor: "transparent",
        color: "#FFFFFF",
        borderBottom: HAIRLINE,
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 5, md: 7 }}
          alignItems="center"
          sx={{ mb: { xs: 6, md: 8 } }}
        >
          {/* Left: Narrative */}
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ mb: 1.5 }}
              >
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: GOLD,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: "monospace",
                    fontSize: 11.5,
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: GOLD,
                  }}
                >
                  Together As A Team
                </Typography>
              </Stack>

              <Typography
                component="h2"
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontSize: { xs: 28, sm: 38, md: 44 },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  color: "#FFFFFF",
                  mb: 2.5,
                }}
              >
                With the help of our{" "}
                <Box component="span" sx={{ color: BRAND_BLUE }}>
                  Creativity,
                </Box>{" "}
                Storytelling &amp;{" "}
                <Box component="span" sx={{ color: GOLD }}>
                  Perseverance
                </Box>
              </Typography>

              <Typography
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontSize: { xs: 15, md: 16.5 },
                  lineHeight: 1.75,
                  color: "rgba(255, 255, 255, 0.72)",
                  maxWidth: 520,
                }}
              >
                We come up with the best solution for your brand. We are the
                stickler for the deadlines. We leave no stone unturned to create
                a tangible value for your brand.
              </Typography>
            </motion.div>
          </Grid>

          {/* Right: Team Image */}
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(8% 0% 0% 0%)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true, amount: 0.2 }}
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
                }}
              >
                <Image
                  src="/images/about-us/about-us.jpg"
                  alt="Digixito Team Collaboration"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>

        {/* Bottom 3-Column Commitment Strip */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 3,
            pt: { xs: 4, md: 5 },
            borderTop: HAIRLINE,
          }}
        >
          {COMMITMENTS.map((item) => (
            <Box key={item.num}>
              <Typography
                sx={{
                  fontFamily: "monospace",
                  fontSize: 12,
                  fontWeight: 700,
                  color: item.accent,
                  mb: 0.75,
                }}
              >
                {item.num} · {item.title.toUpperCase()}
              </Typography>
              <Typography
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: "rgba(255, 255, 255, 0.72)",
                }}
              >
                {item.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default TeamCommitmentSection;
