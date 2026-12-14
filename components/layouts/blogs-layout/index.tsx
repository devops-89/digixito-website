"use client";

import React, { useMemo, useState } from "react";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import { ArrowOutward } from "@mui/icons-material";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";
import { BLOGS_DATA } from "@/public/locale/blogs-data";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const BRAND_BLUE = "#379EE0";
const TEXT_DARK = "#0B1219";
const TEXT_MUTED = "#5A6672";
const SURFACE_LIGHT = "#F8FAFC";
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.1)";

const BlogsLayout = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(BLOGS_DATA.map((b) => b.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, []);

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === "All") return BLOGS_DATA;
    return BLOGS_DATA.filter((b) => b.category === selectedCategory);
  }, [selectedCategory]);

  const featuredBlog =
    selectedCategory === "All" && filteredBlogs.length > 0
      ? filteredBlogs[0]
      : null;
  const gridBlogs = featuredBlog ? filteredBlogs.slice(1) : filteredBlogs;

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
                Digixito Journal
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
              }}
            >
              Insights &amp;{" "}
              <Box component="span" sx={{ color: BRAND_BLUE }}>
                Ideas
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
              Deep dives on AI transformation, product engineering, and
              design intelligence from the Digixito team.
            </Typography>

            {/* Category Filter Pills */}
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {categories.map((cat) => {
                const isActive = cat === selectedCategory;
                return (
                  <Box
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    sx={{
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

      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 8 } }}>
        {/* Featured Article Spotlight */}
        {featuredBlog && (
          <motion.div
            initial={{ opacity: 0, y: 28, clipPath: "inset(8% 0% 0% 0%)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          >
            <Link
              href={`/blogs/${featuredBlog.id}`}
              style={{ textDecoration: "none", display: "block" }}
            >
              <Box
                sx={{
                  mb: { xs: 5, md: 7 },
                  border: HAIRLINE,
                  borderRadius: "20px",
                  overflow: "hidden",
                  backgroundColor: SURFACE_LIGHT,
                  transition: "border-color 0.3s ease",
                  "&:hover": { borderColor: BRAND_BLUE },
                  "&:hover .feat-img": { transform: "scale(1.04)" },
                  "&:hover .feat-arrow": {
                    transform: "translate(3px, -3px)",
                    color: BRAND_BLUE,
                  },
                }}
              >
                <Grid container alignItems="stretch">
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        height: { xs: 240, sm: 320, md: "100%" },
                        minHeight: { md: 360 },
                        overflow: "hidden",
                        backgroundColor: "#EEF2F6",
                      }}
                    >
                      <Image
                        className="feat-img"
                        src={featuredBlog.coverImage}
                        alt={featuredBlog.title}
                        fill
                        priority
                        sizes="(max-width: 900px) 100vw, 50vw"
                        style={{
                          objectFit: "cover",
                          transition:
                            "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      />
                    </Box>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box
                      sx={{
                        p: { xs: 3, sm: 4, md: 5 },
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          sx={{ mb: 2 }}
                        >
                          <Typography
                            sx={{
                              fontFamily: "monospace",
                              fontSize: 11.5,
                              fontWeight: 700,
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: BRAND_BLUE,
                            }}
                          >
                            Featured · {featuredBlog.category}
                          </Typography>
                          <ArrowOutward
                            className="feat-arrow"
                            sx={{
                              fontSize: 20,
                              color: TEXT_MUTED,
                              transition:
                                "transform 0.25s ease, color 0.25s ease",
                            }}
                          />
                        </Stack>

                        <Typography
                          sx={{
                            fontFamily: monument.style.fontFamily,
                            fontSize: { xs: 22, md: 28 },
                            fontWeight: 800,
                            lineHeight: 1.18,
                            color: TEXT_DARK,
                            mb: 2,
                          }}
                        >
                          {featuredBlog.title}
                        </Typography>

                        <Typography
                          sx={{
                            fontFamily: archivo.style.fontFamily,
                            fontSize: 15,
                            lineHeight: 1.65,
                            color: TEXT_MUTED,
                            mb: 3,
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {featuredBlog.shortDescription.replace(
                            /\[([^\]]+)\]\([^)]+\)/g,
                            "$1"
                          )}
                        </Typography>
                      </Box>

                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ pt: 2.5, borderTop: HAIRLINE }}
                      >
                        <Typography
                          sx={{
                            fontFamily: archivo.style.fontFamily,
                            fontSize: 13,
                            fontWeight: 600,
                            color: TEXT_MUTED,
                          }}
                        >
                          {featuredBlog.author} · {featuredBlog.date}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: "monospace",
                            fontSize: 12,
                            fontWeight: 700,
                            color: TEXT_DARK,
                          }}
                        >
                          Read Article →
                        </Typography>
                      </Stack>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Link>
          </motion.div>
        )}

        {/* Equal-Height Article Grid */}
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {gridBlogs.map((blog, idx) => (
            <Grid key={blog.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.07,
                  ease: EASE_OUT_EXPO,
                }}
                style={{ height: "100%" }}
              >
                <Link
                  href={`/blogs/${blog.id}`}
                  style={{
                    textDecoration: "none",
                    display: "block",
                    height: "100%",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      height: 380,
                      borderRadius: "20px",
                      overflow: "hidden",
                      border: HAIRLINE,
                      backgroundColor: "#0B1219",
                      transition:
                        "border-color 0.3s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      "&:hover": {
                        borderColor: BRAND_BLUE,
                        transform: "translateY(-5px)",
                      },
                      "&:hover .blog-img": { transform: "scale(1.07)" },
                      "&:hover .blog-arrow": {
                        backgroundColor: BRAND_BLUE,
                        borderColor: BRAND_BLUE,
                        color: "#FFFFFF",
                        transform: "translate(2px, -2px)",
                      },
                    }}
                  >
                    <Image
                      className="blog-img"
                      src={blog.coverImage}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                      style={{
                        objectFit: "cover",
                        transition:
                          "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />

                    {/* Gradient Scrim */}
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(4, 8, 12, 0.15) 0%, rgba(4, 8, 12, 0.45) 45%, rgba(4, 8, 12, 0.92) 100%)",
                      }}
                    />

                    {/* Top Row: Category Pill + Arrow */}
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{
                        position: "relative",
                        zIndex: 2,
                        p: 2.5,
                      }}
                    >
                      <Box
                        sx={{
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "999px",
                          backgroundColor: "rgba(4, 8, 12, 0.65)",
                          backdropFilter: "blur(8px)",
                          border: "1px solid rgba(255, 255, 255, 0.16)",
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "monospace",
                            fontSize: 10.5,
                            fontWeight: 700,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: BRAND_BLUE,
                          }}
                        >
                          {blog.category}
                        </Typography>
                      </Box>

                      <Box
                        className="blog-arrow"
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "rgba(4, 8, 12, 0.55)",
                          border: "1px solid rgba(255, 255, 255, 0.2)",
                          color: "#FFFFFF",
                          transition: "all 0.25s ease",
                        }}
                      >
                        <ArrowOutward sx={{ fontSize: 16 }} />
                      </Box>
                    </Stack>

                    {/* Bottom Content */}
                    <Box
                      sx={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 2,
                        p: 2.75,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: monument.style.fontFamily,
                          fontSize: 17.5,
                          fontWeight: 800,
                          lineHeight: 1.22,
                          color: "#FFFFFF",
                          mb: 1,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {blog.title}
                      </Typography>

                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{
                          pt: 1.5,
                          borderTop: "1px solid rgba(255, 255, 255, 0.16)",
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: archivo.style.fontFamily,
                            fontSize: 12,
                            color: "rgba(255, 255, 255, 0.72)",
                          }}
                        >
                          {blog.date}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: "monospace",
                            fontSize: 11.5,
                            fontWeight: 700,
                            color: BRAND_BLUE,
                          }}
                        >
                          Read Article →
                        </Typography>
                      </Stack>
                    </Box>
                  </Box>
                </Link>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default BlogsLayout;
