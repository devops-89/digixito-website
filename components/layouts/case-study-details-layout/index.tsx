"use client";

import React, { useMemo, useState } from "react";
import { Box, Container, Grid, MenuItem, Select, Stack, Typography } from "@mui/material";
import { ArrowOutward } from "@mui/icons-material";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";
import { CASE_STUDIES_DATA } from "@/public/locale/case-studies-data";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const BRAND_BLUE = "#379EE0";
const TEXT_DARK = "#0B1219";
const TEXT_MUTED = "#5A6672";
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.1)";
const FALLBACK_IMG = "/images/banners/home_banner.jpg";

const CaseStudyThumb = ({ src, alt }: { src: string; alt: string }) => {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMG);
  return (
    <Image
      className="row-thumb"
      src={imgSrc}
      alt={alt}
      fill
      sizes="160px"
      onError={() => setImgSrc(FALLBACK_IMG)}
      style={{
        objectFit: "cover",
        transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    />
  );
};

const CaseStudiesLayout = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(CASE_STUDIES_DATA.map((c) => c.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, []);

  const filteredStudies = useMemo(() => {
    if (selectedCategory === "All") return CASE_STUDIES_DATA;
    return CASE_STUDIES_DATA.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <Box
      sx={{
        backgroundColor: COLORS.WHITE,
        color: TEXT_DARK,
        minHeight: "100vh",
        pb: { xs: 10, md: 14 },
      }}
    >
      {/* Editorial Hero */}
      <Box
        sx={{
          pt: { xs: 14, md: 18 },
          pb: { xs: 5, md: 7 },
          borderBottom: HAIRLINE,
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: BRAND_BLUE,
                }}
              />
              <Typography
                sx={{
                  fontFamily: "monospace",
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: BRAND_BLUE,
                }}
              >
                Selected Case Studies
              </Typography>
            </Stack>

            <Typography
              component="h1"
              sx={{
                fontFamily: monument.style.fontFamily,
                fontWeight: 800,
                fontSize: { xs: 34, sm: 50, md: 68 },
                lineHeight: 1.02,
                letterSpacing: "-0.025em",
                textTransform: "uppercase",
                color: TEXT_DARK,
                mb: 2.5,
                maxWidth: 920,
              }}
            >
              Building the next era of{" "}
              <Box component="span" sx={{ color: BRAND_BLUE }}>
                digital.
              </Box>
            </Typography>

            <Typography
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: { xs: 15, md: 17 },
                lineHeight: 1.65,
                color: TEXT_MUTED,
                maxWidth: 620,
                mb: 4,
              }}
            >
              Explore our portfolio of successful transformations, where we
              merge strategy, design intelligence, and product engineering.
            </Typography>

            {/* Mobile: Clean Category Dropdown */}
            <Box sx={{ display: { xs: "block", md: "none" }, pr: 4 }}>
              <Select
                fullWidth
                size="small"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                sx={{
                  borderRadius: "12px",
                  fontFamily: archivo.style.fontFamily,
                  fontSize: 14,
                  fontWeight: 600,
                  color: TEXT_DARK,
                  backgroundColor: "#FAFBFD",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(11, 18, 25, 0.16)",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: BRAND_BLUE,
                  },
                }}
              >
                {categories.map((cat) => (
                  <MenuItem
                    key={cat}
                    value={cat}
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 14,
                    }}
                  >
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </Box>

            {/* Desktop: Wrapped Category Filter Pills */}
            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {categories.map((cat) => {
                const isActive = cat === selectedCategory;
                return (
                  <Box
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    sx={{
                      flexShrink: 0,
                      px: 2.25,
                      py: 0.9,
                      borderRadius: "999px",
                      cursor: "pointer",
                      border: isActive ? `1px solid ${BRAND_BLUE}` : HAIRLINE,
                      backgroundColor: isActive ? "#F4F7FA" : "transparent",
                      transition: "all 0.2s ease",
                      "&:hover": { borderColor: BRAND_BLUE },
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: archivo.style.fontFamily,
                        fontSize: 13,
                        fontWeight: isActive ? 700 : 500,
                        whiteSpace: "nowrap",
                        color: isActive ? BRAND_BLUE : TEXT_MUTED,
                      }}
                    >
                      {cat}
                    </Typography>
                  </Box>
                );
              })}
            </Stack>
          </motion.div>
        </Container>
      </Box>

      {/* Interactive Editorial Row List */}
      <Container maxWidth="lg">
        {filteredStudies.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.05,
              ease: EASE_OUT_EXPO,
            }}
          >
            <Link
              href={`/case-studies/${item.id}`}
              style={{ textDecoration: "none", display: "block" }}
            >
              <Box
                sx={{
                  py: { xs: 2, md: 4.5 },
                  px: { xs: 2, md: 0 },
                  my: { xs: 2, md: 0 },
                  borderRadius: { xs: "16px", md: 0 },
                  border: { xs: HAIRLINE, md: "none" },
                  borderBottom: HAIRLINE,
                  backgroundColor: { xs: "#FAFBFD", md: "transparent" },
                  transition: "background-color 0.25s ease",
                  "&:hover": {
                    backgroundColor: "#FAFBFD",
                  },
                  "&:hover .row-title": {
                    transform: "translateX(8px)",
                    color: BRAND_BLUE,
                  },
                  "&:hover .row-thumb": {
                    transform: "scale(1.06)",
                  },
                  "&:hover .row-btn": {
                    backgroundColor: BRAND_BLUE,
                    borderColor: BRAND_BLUE,
                    color: "#FFFFFF",
                    transform: "translate(2px, -2px)",
                  },
                }}
              >
                <Grid container spacing={{ xs: 2.5, md: 4 }} alignItems="center">
                  {/* Index + Category + Title */}
                  <Grid size={{ xs: 12, md: 5 }}>
                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                      <Typography
                        sx={{
                          fontFamily: "monospace",
                          fontSize: 12,
                          fontWeight: 700,
                          color: BRAND_BLUE,
                        }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: "monospace",
                          fontSize: 11,
                          fontWeight: 600,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: TEXT_MUTED,
                        }}
                      >
                        {item.category}
                      </Typography>
                    </Stack>
                    <Typography
                      className="row-title"
                      sx={{
                        fontFamily: monument.style.fontFamily,
                        fontSize: { xs: 20, md: 24 },
                        fontWeight: 800,
                        lineHeight: 1.18,
                        color: TEXT_DARK,
                        transition:
                          "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.25s ease",
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Grid>

                  {/* Description + Client */}
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Typography
                      sx={{
                        fontFamily: archivo.style.fontFamily,
                        fontSize: 14,
                        lineHeight: 1.6,
                        color: TEXT_MUTED,
                        mb: 1,
                      }}
                    >
                      {item.shortDescription}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: archivo.style.fontFamily,
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: TEXT_DARK,
                      }}
                    >
                      {item.clientName}
                    </Typography>
                  </Grid>

                  {/* Thumbnail + Arrow Button (full-width top image on mobile) */}
                  <Grid
                    size={{ xs: 12, md: 3 }}
                    sx={{ order: { xs: -1, md: 3 } }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent={{ xs: "space-between", md: "flex-end" }}
                      spacing={2.5}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          width: { xs: "100%", md: 160 },
                          height: { xs: 185, sm: 220, md: 100 },
                          borderRadius: { xs: "12px", md: "10px" },
                          overflow: "hidden",
                          border: HAIRLINE,
                          backgroundColor: "#F4F7FA",
                          flexShrink: 0,
                        }}
                      >
                        <CaseStudyThumb src={item.coverImage} alt={item.title} />
                      </Box>

                      <Box
                        className="row-btn"
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: "50%",
                          border: HAIRLINE,
                          display: { xs: "none", md: "flex" },
                          alignItems: "center",
                          justifyContent: "center",
                          color: TEXT_DARK,
                          flexShrink: 0,
                          transition: "all 0.25s ease",
                        }}
                      >
                        <ArrowOutward sx={{ fontSize: 18 }} />
                      </Box>
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            </Link>
          </motion.div>
        ))}
      </Container>
    </Box>
  );
};

export default CaseStudiesLayout;
