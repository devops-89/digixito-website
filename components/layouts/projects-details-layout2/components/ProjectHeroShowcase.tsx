"use client";

import React, { useRef } from "react";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import { ArrowDownward, ArrowOutward } from "@mui/icons-material";
import { motion, useScroll, useTransform } from "motion/react";
import Image, { StaticImageData } from "next/image";
import { COLORS } from "@/utils/enum";
import { kessel, kessel_bold, monument } from "@/utils/fonts";

const SURFACE_LIGHT = "#F4F7FA";
const TEXT_DARK = "#0B1219";
const TEXT_MUTED = "#5A6672";
const BRAND_BLUE = "#379EE0";
const BRAND_YELLOW = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.12)";
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

interface MetaRow {
  label: string;
  value: string;
  href?: string;
}

interface ProjectHeroShowcaseProps {
  title: string;
  description: string;
  metaRows: MetaRow[];
  heroImage?: string | StaticImageData;
}

const ProjectHeroShowcase = ({
  title,
  description,
  metaRows,
  heroImage,
}: ProjectHeroShowcaseProps) => {
  const heroExpandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroExpandRef,
    offset: ["start end", "end start"],
  });
  const heroWidth = useTransform(
    heroScrollProgress,
    [0, 0.35, 0.7, 1],
    ["82%", "100%", "100%", "88%"],
  );
  const heroHeight = useTransform(
    heroScrollProgress,
    [0, 0.35, 0.7, 1],
    ["52vh", "96vh", "96vh", "60vh"],
  );
  const heroRadius = useTransform(
    heroScrollProgress,
    [0, 0.35, 0.7, 1],
    [16, 0, 0, 16],
  );

  return (
    <Box sx={{ pt: { xs: 14, md: 18 }, pb: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        >
          <Typography
            component="h1"
            sx={{
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 36, sm: 54, md: 74 },
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.025em",
              textTransform: "uppercase",
              color: TEXT_DARK,
              mb: { xs: 4, md: 5 },
            }}
          >
            {title}
          </Typography>
        </motion.div>

        <Box
          sx={{
            borderTop: HAIRLINE,
            pt: { xs: 3.5, md: 4.5 },
            mb: { xs: 5, md: 7 },
          }}
        >
          <Grid
            container
            spacing={{ xs: 4, md: 6 }}
            justifyContent="space-between"
          >
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography
                sx={{
                  fontFamily: kessel_bold.style.fontFamily,
                  fontSize: 13,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: BRAND_BLUE,
                  mb: 2,
                }}
              >
                Project details
              </Typography>

              <Box>
                {metaRows.map((row) => (
                  <Stack
                    key={row.label}
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={2}
                    sx={{ py: 1.4, borderBottom: HAIRLINE }}
                  >
                    <Typography
                      sx={{
                        fontFamily: kessel.style.fontFamily,
                        fontSize: 14,
                        color: TEXT_MUTED,
                      }}
                    >
                      {row.label}
                    </Typography>
                    {row.href ? (
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: BRAND_YELLOW,
                          fontFamily: kessel_bold.style.fontFamily,
                          fontSize: 14,
                          fontWeight: 700,
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        {row.value}
                        <ArrowOutward sx={{ fontSize: 15 }} />
                      </a>
                    ) : (
                      <Typography
                        sx={{
                          fontFamily: kessel_bold.style.fontFamily,
                          fontSize: 14,
                          fontWeight: 600,
                          color: TEXT_DARK,
                          textAlign: "right",
                        }}
                      >
                        {row.value}
                      </Typography>
                    )}
                  </Stack>
                ))}
              </Box>
            </Grid>

            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 3,
              }}
            >
              <Typography
                sx={{
                  fontFamily: kessel.style.fontFamily,
                  fontSize: { xs: 15.5, md: 17 },
                  lineHeight: 1.65,
                  color: TEXT_MUTED,
                }}
              >
                {description}
              </Typography>

              <Box
                component="a"
                href="#project-narrative"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  pb: 1.25,
                  borderBottom: `1px solid ${BRAND_BLUE}`,
                  color: TEXT_DARK,
                  textDecoration: "none",
                  fontFamily: kessel_bold.style.fontFamily,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  transition: "color 0.2s ease, border-color 0.2s ease",
                  "&:hover": {
                    color: BRAND_YELLOW,
                    borderColor: BRAND_YELLOW,
                  },
                }}
              >
                <Box component="span">Scroll to Explore</Box>
                <ArrowDownward sx={{ fontSize: 18, color: BRAND_YELLOW }} />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>

      {heroImage && (
        <>
          {/* Mobile: Clean Scale + Fade Reveal (no 145vh sticky crop) */}
          <Container
            maxWidth="sm"
            sx={{ display: { xs: "block", md: "none" }, mt: 2 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 10",
                  borderRadius: "14px",
                  overflow: "hidden",
                  backgroundColor: SURFACE_LIGHT,
                }}
              >
                <Image
                  src={heroImage}
                  alt={title}
                  fill
                  priority
                  sizes="94vw"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </Box>
            </motion.div>
          </Container>

          {/* Desktop: Scroll-Driven Expandable Hero Showcase */}
          <Box
            ref={heroExpandRef}
            sx={{
              display: { xs: "none", md: "block" },
              position: "relative",
              width: "100%",
              height: "190vh",
              mt: 3,
            }}
          >
            <Box
              sx={{
                position: "sticky",
                top: 0,
                height: "100vh",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <motion.div
                style={{
                  width: heroWidth,
                  height: heroHeight,
                  borderRadius: heroRadius,
                  position: "relative",
                  overflow: "hidden",
                  backgroundColor: SURFACE_LIGHT,
                }}
              >
                <Image
                  src={heroImage}
                  alt={title}
                  fill
                  priority
                  sizes="100vw"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </motion.div>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};

export default ProjectHeroShowcase;
