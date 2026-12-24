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
        color: COLORS.WHITE,
        borderTop: HAIRLINE,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          sx={{
            mb: { xs: 5, md: 7 },
            maxWidth: 680,
            mx: "auto",
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 0.6,
              mb: 2.5,
              borderRadius: "999px",
              border: "1px solid rgba(55, 158, 224, 0.28)",
              backgroundColor: "rgba(55, 158, 224, 0.08)",
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: BRAND_BLUE,
              }}
            />
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: BRAND_BLUE,
              }}
            >
              Our Approach
            </Typography>
          </Box>

          <Typography
            component="h2"
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: { xs: 34, sm: 46, md: 58 },
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              color: COLORS.WHITE,
              mb: 2,
            }}
          >
            Innovative{" "}
            <Box component="span" sx={{ color: BRAND_BLUE }}>
              Brand Leaders
            </Box>
          </Typography>

          <Typography
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: { xs: 15.5, md: 17 },
              lineHeight: 1.65,
              color: "rgba(255, 255, 255, 0.72)",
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
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          flexWrap="wrap"
          useFlexGap
        >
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
                      borderColor: "rgba(255, 255, 255, 0.25)",
                      color: COLORS.WHITE,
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
