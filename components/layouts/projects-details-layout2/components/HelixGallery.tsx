"use client";

import React, { useState } from "react";
import { Box, Container, IconButton, Modal, Stack, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { motion } from "motion/react";
import Image, { StaticImageData } from "next/image";
import { monument } from "@/utils/fonts";

const LIGHT_BG = "#FFFFFF";
const BRAND_BLUE = "#379EE0";
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.12)";
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const HelixGallery = ({
  images,
  title,
}: {
  images: (string | StaticImageData)[];
  title: string;
}) => {
  const [selectedImage, setSelectedImage] = useState<
    string | StaticImageData | null
  >(null);

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 2,
        isolation: "isolate",
        width: "100%",
        py: { xs: 7, md: 12 },
        backgroundColor: LIGHT_BG,
        borderTop: HAIRLINE,
      }}
    >
      <Container maxWidth="lg" sx={{ mb: { xs: 4, md: 6 } }}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: BRAND_BLUE,
              flexShrink: 0,
            }}
          />
          <Typography
            sx={{
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: BRAND_BLUE,
              fontFamily: "monospace",
            }}
          >
            Project Showcase
          </Typography>
        </Stack>
      </Container>

      {/* Pinned Oversized Background Typography */}
      <Box
        sx={{
          position: "sticky",
          top: "42vh",
          zIndex: 0,
          pointerEvents: "none",
          textAlign: "center",
          px: 2,
          mb: { xs: -12, md: -20 },
        }}
      >
        <Typography
          sx={{
            fontFamily: monument.style.fontFamily,
            fontSize: { xs: "12vw", md: "9.5vw" },
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            color: "rgba(11, 18, 25, 0.07)",
            userSelect: "none",
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* Staggered Vertical Stream Over Pinned Typography */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Stack spacing={{ xs: 6, md: 12 }}>
          {images.map((imgItem, idx) => {
            const align =
              idx % 3 === 0
                ? "flex-start"
                : idx % 3 === 1
                  ? "flex-end"
                  : "center";
            return (
              <Box
                key={idx}
                sx={{
                  display: "flex",
                  justifyContent: { xs: "center", md: align },
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                >
                  <Box
                    onClick={() => setSelectedImage(imgItem)}
                    sx={{
                      position: "relative",
                      width: {
                        xs: "88vw",
                        sm: "72vw",
                        md: idx % 3 === 2 ? "54vw" : "42vw",
                      },
                      maxWidth: idx % 3 === 2 ? 760 : 580,
                      height: { xs: 280, sm: 380, md: 460 },
                      cursor: "pointer",
                      overflow: "hidden",
                      "& img": {
                        transition:
                          "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                      },
                      "&:hover img": {
                        transform: "scale(1.03)",
                      },
                    }}
                  >
                    <Image
                      src={imgItem}
                      alt={`${title} showcase ${idx + 1}`}
                      fill
                      sizes="(max-width: 900px) 88vw, 50vw"
                      style={{ objectFit: "contain", objectPosition: "center" }}
                    />
                  </Box>
                </motion.div>
              </Box>
            );
          })}
        </Stack>
      </Container>

      <Modal
        open={Boolean(selectedImage)}
        onClose={() => setSelectedImage(null)}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, md: 4 },
          backgroundColor: "rgba(4, 8, 12, 0.88)",
        }}
      >
        <Box
          onClick={() => setSelectedImage(null)}
          sx={{
            position: "relative",
            width: "92vw",
            height: "88vh",
            outline: "none",
          }}
        >
          <IconButton
            aria-label="Close full image"
            onClick={() => setSelectedImage(null)}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              zIndex: 10,
              color: "#FFFFFF",
              backgroundColor: "rgba(0, 0, 0, 0.55)",
              "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.8)" },
            }}
          >
            <Close />
          </IconButton>
          {selectedImage && (
            <Image
              src={selectedImage}
              alt={`${title} full preview`}
              fill
              sizes="92vw"
              style={{ objectFit: "contain", objectPosition: "center" }}
            />
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default HelixGallery;
