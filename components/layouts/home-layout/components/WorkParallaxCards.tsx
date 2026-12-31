"use client";

import { COLORS } from "@/utils/enum";
import { kessel, monument } from "@/utils/fonts";
import { WORK_CARD_PROPS } from "@/utils/types";
import { Box, Container, Stack, Typography } from "@mui/material";
import React from "react";

interface WorkParallaxCardsProps {
  data: WORK_CARD_PROPS[];
}

const ParallaxCardSlide = ({
  item,
  index,
}: {
  item: WORK_CARD_PROPS;
  index: number;
}) => {
  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        height: "100vh",
        width: "100%",
        zIndex: index + 1,
        overflow: "hidden",
        backgroundColor: "#04080C",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${item.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.78)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(4, 8, 12, 0.45)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          px: { xs: 2.5, sm: 4, md: 6 },
        }}
      >
        <Box sx={{ maxWidth: 960, mx: "auto", textAlign: "center" }}>
          <Typography
            component="h3"
            sx={{
              color: COLORS.WHITE,
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 36, sm: 54, md: 74, lg: 86 },
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
            }}
          >
            {item.title}
          </Typography>
        </Box>
      </Container>

     
      <Box
        sx={{
          position: "absolute",
          left: { xs: 20, sm: 36, md: 56 },
          bottom: { xs: 28, md: 44 },
          maxWidth: 420,
          zIndex: 2,
        }}
      >
        <Typography
          sx={{
            color: COLORS.PRIMARY,
            fontFamily: "monospace",
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            mb: 0.75,
          }}
        >
          {item.number} · {item.title}
        </Typography>
        <Typography
          sx={{
            color: "rgba(255, 255, 255, 0.82)",
            fontFamily: kessel.style.fontFamily,
            fontSize: { xs: 13, md: 14.5 },
            lineHeight: 1.55,
          }}
        >
          {item.description}
        </Typography>
      </Box>
    </Box>
  );
};

const WorkParallaxCards = ({ data = [] }: WorkParallaxCardsProps) => {
  return (
    <>
      {/* Desktop: Full-Screen Sticky Parallax Slides */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          display: { xs: "none", md: "block" },
        }}
      >
        {data.map((item, idx) => (
          <ParallaxCardSlide key={item.number || idx} item={item} index={idx} />
        ))}
      </Box>

      {/* Mobile: Clean Stacked Cards */}
      <Container
        maxWidth="sm"
        sx={{ display: { xs: "block", md: "none" }, px: 2 }}
      >
        <Stack spacing={2.5}>
          {data.map((item, idx) => (
            <Box
              key={item.number || idx}
              sx={{
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                backgroundColor: "#0B1118",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  height: 190,
                  backgroundImage: `url(${item.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(4,8,12,0.15) 0%, rgba(11,17,24,0.85) 100%)",
                  }}
                />
                <Typography
                  sx={{
                    position: "absolute",
                    top: 14,
                    left: 16,
                    fontFamily: "monospace",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "#379EE0",
                    backgroundColor: "rgba(4, 8, 12, 0.72)",
                    px: 1.25,
                    py: 0.4,
                    borderRadius: "999px",
                    border: "1px solid rgba(55, 158, 224, 0.35)",
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </Typography>
              </Box>

              <Box sx={{ p: 2.5 }}>
                <Typography
                  component="h3"
                  sx={{
                    color: COLORS.WHITE,
                    fontFamily: monument.style.fontFamily,
                    fontSize: 22,
                    fontWeight: 800,
                    lineHeight: 1.15,
                    textTransform: "uppercase",
                    mb: 1,
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    color: "rgba(255, 255, 255, 0.78)",
                    fontFamily: kessel.style.fontFamily,
                    fontSize: 14.5,
                    lineHeight: 1.55,
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>
      </Container>
    </>
  );
};

export default WorkParallaxCards;
