"use client";

import React from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { ArrowOutward } from "@mui/icons-material";
import Link from "next/link";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";
import BeamPillarCard from "./components/BeamPillarCard";
import {
  ACTION_LINKS,
  BRAND_BLUE,
  GOLD,
  HAIRLINE,
  PILLARS,
} from "./components/brandStoryData";

const BrandStorySection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 9, md: 13 },
        backgroundColor: "transparent",
        color: "#0B1219",
        borderTop: HAIRLINE,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 5, md: 7 }, maxWidth: 720 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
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
              Brand Leaders
            </Typography>
          </Stack>

          <Typography
            component="h2"
            sx={{
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 28, sm: 38, md: 48 },
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#0B1219",
              mb: 1.5,
            }}
          >
            We are a team of innovative{" "}
            <Box component="span" sx={{ color: BRAND_BLUE }}>
              brand leaders
            </Box>
          </Typography>

          <Typography
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: { xs: 15, md: 16.5 },
              color: "#5A6672",
            }}
          >
            For a transversal management of your brand — combining strategy,
            storytelling, and engineering.
          </Typography>
        </Box>

        {/* 3-Column Beam Border Animation Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
            gap: { xs: 3, md: 3.5 },
            mb: { xs: 6, md: 8 },
          }}
        >
          {PILLARS.map((item, idx) => (
            <BeamPillarCard key={item.num} item={item} index={idx} />
          ))}
        </Box>

        {/* Bottom Action Pills */}
        <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
          {ACTION_LINKS.map((action) => (
            <Button
              key={action.href}
              component={Link}
              href={action.href}
              variant={action.variant}
              endIcon={<ArrowOutward />}
              sx={
                action.variant === "contained"
                  ? {
                      backgroundColor: GOLD,
                      color: "#0B1219",
                      fontFamily: archivo.style.fontFamily,
                      fontWeight: 700,
                      fontSize: 13.5,
                      px: 3,
                      py: 1.15,
                      borderRadius: "999px",
                      textTransform: "none",
                      "&:hover": { backgroundColor: "#E5D530" },
                    }
                  : {
                      borderColor: "rgba(255, 255, 255, 0.22)",
                      color: "#0B1219",
                      fontFamily: archivo.style.fontFamily,
                      fontWeight: 600,
                      fontSize: 13.5,
                      px: 3,
                      py: 1.15,
                      borderRadius: "999px",
                      textTransform: "none",
                      "&:hover": { borderColor: BRAND_BLUE, color: BRAND_BLUE },
                    }
              }
            >
              {action.label}
            </Button>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};

export default BrandStorySection;
