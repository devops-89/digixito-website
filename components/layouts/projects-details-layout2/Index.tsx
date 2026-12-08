"use client";

import React, { useMemo, useRef } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { ArrowDownward, ArrowOutward, CheckCircleOutline } from "@mui/icons-material";
import { motion, useScroll, useTransform } from "motion/react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useProjectDetailsStore } from "@/store/useProjectDetailsStore";
import { OLD_PROJECTS_DATA } from "@/utils/constant";
import { COLORS } from "@/utils/enum";
import { kessel, kessel_bold, monument } from "@/utils/fonts";
import ProjectCard3 from "../home-layout/components/ProjectCard3";

const LIGHT_BG = "#FFFFFF";
const SURFACE_LIGHT = "#F4F7FA";
const TEXT_DARK = "#0B1219";
const TEXT_MUTED = "#5A6672";
const BRAND_BLUE = "#379EE0";
const BRAND_YELLOW = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.12)";
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const Eyebrow = ({ label }: { label: string }) => (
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
      {label}
    </Typography>
  </Stack>
);

const ParallaxSlide = ({
  src,
  alt,
  index,
}: {
  src: string | StaticImageData;
  alt: string;
  index: number;
}) => {
  const slideRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: slideRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <Box
      ref={slideRef}
      sx={{
        position: "sticky",
        top: 0,
        height: { xs: "72vh", md: "95vh" },
        width: "100%",
        zIndex: index + 1,
        overflow: "hidden",
        backgroundColor: LIGHT_BG,
        borderTop: "1px solid rgba(55, 158, 224, 0.22)",
        boxShadow: "0 -24px 60px rgba(0, 0, 0, 0.72)",
      }}
    >
      <motion.div
        style={{
          y: bgY,
          position: "absolute",
          inset: "-12% 0",
          pointerEvents: "none",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          style={{ objectFit: "contain", objectPosition: "center" }}
        />
      </motion.div>
    </Box>
  );
};

const ProjectDetailsLayout2 = () => {
  const { projectDetails } = useProjectDetailsStore();
  const heroExpandRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroExpandRef,
    offset: ["start end", "end start"],
  });

  const heroWidth = useTransform(scrollYProgress, [0.18, 0.55], ["84%", "100%"]);
  const heroHeight = useTransform(scrollYProgress, [0.18, 0.55], ["62vh", "100vh"]);
  const heroRadius = useTransform(scrollYProgress, [0.18, 0.55], ["22px", "0px"]);

  const galleryImages = useMemo(() => {
    if (!projectDetails) return [];
    const raw: (string | StaticImageData)[] = [
      ...(projectDetails.details?.images ?? []),
      ...(projectDetails.details?.shootImages ?? []),
      ...(projectDetails.creative?.images ?? []),
    ];
    return raw.filter(Boolean);
  }, [projectDetails]);

  const relatedProjects = useMemo(() => {
    const currentSlug = projectDetails?.slug;
    return OLD_PROJECTS_DATA.filter(
      (p) => Boolean(p.slug) && p.slug !== currentSlug
    ).slice(0, 6);
  }, [projectDetails?.slug]);

  if (!projectDetails) return null;

  const heroImage =
    projectDetails.details?.heroImage ||
    projectDetails.creative?.heroImage ||
    projectDetails.img;
  const title =
    projectDetails.details?.title || projectDetails.projectName;
  const overviewParagraphs = projectDetails.details?.description ?? [];
  const strategyBlock = projectDetails.details?.strategies;
  const featuresBlock = projectDetails.details?.features;
  const resultBlock = projectDetails.details?.result;
  const conclusionBlock = projectDetails.details?.conclusion;
  const techStack = projectDetails.details?.techStack ?? [];
  const liveLink = projectDetails.details?.liveLink;

  const metaRows: { label: string; value: string; href?: string }[] = [
    { label: "Client:", value: projectDetails.projectName },
    { label: "Department:", value: projectDetails.department },
    {
      label: "Capabilities:",
      value:
        techStack.length > 0
          ? techStack.slice(0, 3).join(", ")
          : "Strategy, Design & Engineering",
    },
  ];
  if (liveLink) {
    metaRows.push({ label: "Website:", value: "Visit Live Site", href: liveLink });
  }

  return (
    <Box
      sx={{
        backgroundColor: LIGHT_BG,
        color: TEXT_DARK,
        minHeight: "100vh",
      }}
    >
      {/* 1. HERO SECTION */}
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

          <Box sx={{ borderTop: HAIRLINE, pt: { xs: 3.5, md: 4.5 }, mb: { xs: 5, md: 7 } }}>
            <Grid container spacing={{ xs: 4, md: 6 }} justifyContent="space-between">
              {/* Left: Project Details Key-Value Table */}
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
                      sx={{
                        py: 1.4,
                        borderBottom: HAIRLINE,
                      }}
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

              {/* Right: Summary + Scroll to Explore */}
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
                  {projectDetails.description}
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

        {/* Scroll-Driven Expandable Hero Showcase Image */}
        {heroImage && (
          <Box
            ref={heroExpandRef}
            sx={{
              position: "relative",
              width: "100%",
              height: { xs: "145vh", md: "190vh" },
              mt: { xs: 2, md: 3 },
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
                  style={{ objectFit: "cover" }}
                />
              </motion.div>
            </Box>
          </Box>
        )}
      </Box>

      {/* 2. CASE STUDY NARRATIVE & GALLERY */}
      <Box id="project-narrative" sx={{ py: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg">
          {/* Section 1: The Big Idea / Overview */}
          {(overviewParagraphs.length > 0 ||
            (strategyBlock?.description?.length ?? 0) > 0) && (
            <Box sx={{ mb: { xs: 7, md: 10 } }}>
              <Grid container spacing={{ xs: 3, md: 6 }} sx={{ mb: 5 }}>
                <Grid size={{ xs: 12, md: 5 }}>
                  <Eyebrow label="THE BIG IDEA" />
                  <Typography
                    component="h2"
                    sx={{
                      fontFamily: monument.style.fontFamily,
                      fontSize: { xs: 28, md: 38 },
                      lineHeight: 1.05,
                      textTransform: "uppercase",
                      color: TEXT_DARK,
                    }}
                  >
                    Overview &amp; Approach
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, md: 7 }}>
                  <Stack spacing={2}>
                    {overviewParagraphs.map((p, idx) => (
                      <Typography
                        key={`ov-${idx}`}
                        sx={{
                          fontFamily: kessel.style.fontFamily,
                          fontSize: { xs: 15.5, md: 16.5 },
                          lineHeight: 1.7,
                          color: TEXT_MUTED,
                        }}
                      >
                        {p}
                      </Typography>
                    ))}
                    {strategyBlock?.description?.map((p, idx) => (
                      <Typography
                        key={`st-${idx}`}
                        sx={{
                          fontFamily: kessel.style.fontFamily,
                          fontSize: { xs: 15.5, md: 16.5 },
                          lineHeight: 1.7,
                          color: TEXT_MUTED,
                        }}
                      >
                        {p}
                      </Typography>
                    ))}
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Section 2: Strategic Pillars & Features */}
          {((strategyBlock?.details?.data?.length ?? 0) > 0 ||
            (featuresBlock?.data?.length ?? 0) > 0) && (
            <Box sx={{ mb: { xs: 7, md: 10 }, pt: 4, borderTop: HAIRLINE }}>
              <Grid container spacing={{ xs: 3, md: 6 }} sx={{ mb: 5 }}>
                <Grid size={{ xs: 12, md: 5 }}>
                  <Eyebrow label="EXECUTION" />
                  <Typography
                    component="h2"
                    sx={{
                      fontFamily: monument.style.fontFamily,
                      fontSize: { xs: 28, md: 38 },
                      lineHeight: 1.05,
                      textTransform: "uppercase",
                      color: TEXT_DARK,
                    }}
                  >
                    {strategyBlock?.details?.heading ||
                      featuresBlock?.heading ||
                      "Strategic Pillars"}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, md: 7 }}>
                  <Stack spacing={2}>
                    {(
                      strategyBlock?.details?.data ??
                      featuresBlock?.data ??
                      []
                    ).map((item, idx) => (
                      <Stack
                        key={idx}
                        direction="row"
                        alignItems="flex-start"
                        spacing={1.5}
                        sx={{
                          pb: 1.75,
                          borderBottom: HAIRLINE,
                        }}
                      >
                        <CheckCircleOutline
                          sx={{
                            fontSize: 20,
                            color: BRAND_YELLOW,
                            mt: 0.25,
                            flexShrink: 0,
                          }}
                        />
                        <Box>
                          {item.primary && (
                            <Typography
                              sx={{
                                fontFamily: kessel_bold.style.fontFamily,
                                fontSize: 16,
                                fontWeight: 700,
                                color: TEXT_DARK,
                                mb: 0.35,
                              }}
                            >
                              {item.primary}
                            </Typography>
                          )}
                          {item.secondary && (
                            <Typography
                              sx={{
                                fontFamily: kessel.style.fontFamily,
                                fontSize: 14.5,
                                lineHeight: 1.6,
                                color: TEXT_MUTED,
                              }}
                            >
                              {item.secondary}
                            </Typography>
                          )}
                        </Box>
                      </Stack>
                    ))}

                    {strategyBlock?.details?.endDescription && (
                      <Typography
                        sx={{
                          fontFamily: kessel.style.fontFamily,
                          fontSize: 15,
                          lineHeight: 1.65,
                          color: TEXT_MUTED,
                          pt: 1,
                        }}
                      >
                        {strategyBlock.details.endDescription}
                      </Typography>
                    )}
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Section 3: Final Result */}
          {(resultBlock || conclusionBlock) && (
            <Box sx={{ mb: { xs: 4, md: 6 }, pt: 4, borderTop: HAIRLINE }}>
              <Grid container spacing={{ xs: 3, md: 6 }}>
                  <Grid size={{ xs: 12, md: 5 }}>
                    <Eyebrow label="THE FINAL RESULT" />
                    <Typography
                      component="h2"
                      sx={{
                        fontFamily: monument.style.fontFamily,
                        fontSize: { xs: 28, md: 38 },
                        lineHeight: 1.05,
                        textTransform: "uppercase",
                        color: TEXT_DARK,
                      }}
                    >
                      Impact &amp; Outcome
                    </Typography>
                  </Grid>

                  <Grid size={{ xs: 12, md: 7 }}>
                    <Stack spacing={2}>
                      {resultBlock?.description?.map((p, idx) => (
                        <Typography
                          key={`res-${idx}`}
                          sx={{
                            fontFamily: kessel.style.fontFamily,
                            fontSize: { xs: 15.5, md: 16.5 },
                            lineHeight: 1.7,
                            color: TEXT_MUTED,
                          }}
                        >
                          {p}
                        </Typography>
                      ))}
                      {conclusionBlock?.description?.map((p, idx) => (
                        <Typography
                          key={`con-${idx}`}
                          sx={{
                            fontFamily: kessel.style.fontFamily,
                            fontSize: { xs: 15.5, md: 16.5 },
                            lineHeight: 1.7,
                            color: TEXT_MUTED,
                          }}
                        >
                          {p}
                        </Typography>
                      ))}
                    </Stack>
                  </Grid>
                </Grid>
            </Box>
          )}
        </Container>
      </Box>

      {/* Full-Width Sticky Parallax Image Stack (Matching Homepage WorkParallaxCards) */}
      {galleryImages.length > 0 && (
        <Box sx={{ position: "relative", width: "100%" }}>
          {galleryImages.map((imgItem, idx) => (
            <ParallaxSlide
              key={idx}
              src={imgItem}
              alt={`${title} showcase ${idx + 1}`}
              index={idx}
            />
          ))}
        </Box>
      )}

      {/* 3. EXPLORE MORE PROJECTS */}
      {relatedProjects.length > 0 && (
        <Box sx={{ py: { xs: 7, md: 10 }, borderTop: HAIRLINE }}>
          <Container maxWidth="lg">
            <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
              <Stack direction="row" justifyContent="center">
                <Eyebrow label="FEATURED PROJECTS" />
              </Stack>
              <Typography
                component="h2"
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: { xs: 28, md: 42 },
                  textTransform: "uppercase",
                  color: TEXT_DARK,
                  lineHeight: 1.05,
                }}
              >
                Explore More{" "}
                <Box component="span" sx={{ color: BRAND_BLUE }}>
                  Projects
                </Box>
              </Typography>
            </Box>

            <Grid container spacing={3}>
              {relatedProjects.map((proj) => (
                <Grid key={proj.slug} size={{ xs: 12, sm: 6, md: 4 }}>
                  <ProjectCard3 {...proj} />
                </Grid>
              ))}
            </Grid>

            <Box sx={{ textAlign: "center", mt: 5 }}>
              <Link href="/projects" style={{ textDecoration: "none" }}>
                <Button
                  endIcon={<ArrowOutward sx={{ fontSize: 16 }} />}
                  sx={{
                    borderRadius: "999px",
                    border: `1px solid ${BRAND_BLUE}`,
                    color: BRAND_BLUE,
                    fontFamily: kessel_bold.style.fontFamily,
                    fontSize: 13.5,
                    fontWeight: 700,
                    textTransform: "none",
                    px: 3,
                    py: 1.15,
                    "&:hover": {
                      backgroundColor: "rgba(55, 158, 224, 0.12)",
                    },
                  }}
                >
                  View All Projects
                </Button>
              </Link>
            </Box>
          </Container>
        </Box>
      )}

      {/* 4. DARK BRAND CTA SECTION */}
      <Box
        sx={{
          backgroundColor: SURFACE_LIGHT,
          borderTop: HAIRLINE,
          color: TEXT_DARK,
          py: { xs: 8, md: 11 },
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Stack direction="row" justifyContent="center">
            <Eyebrow label="GOT A GOOD IDEA?" />
          </Stack>
          <Typography
            component="h2"
            sx={{
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 28, sm: 38, md: 48 },
              lineHeight: 1.05,
              textTransform: "uppercase",
              color: TEXT_DARK,
              mb: 4,
            }}
          >
            Let&apos;s Build Something{" "}
            <Box component="span" sx={{ color: BRAND_YELLOW }}>
              Extraordinary
            </Box>
          </Typography>

          <Link href="/contact-us" style={{ textDecoration: "none" }}>
            <Button
              sx={{
                p: 0,
                borderRadius: "10px",
                overflow: "hidden",
                border: `1px solid ${BRAND_BLUE}`,
                backgroundColor: LIGHT_BG,
                display: "inline-flex",
                alignItems: "stretch",
                textTransform: "none",
                "&:hover .zuppo-cta-arrow": {
                  transform: "translate(2px, -2px)",
                },
              }}
            >
              <Box
                sx={{
                  px: 3,
                  py: 1.4,
                  fontFamily: kessel_bold.style.fontFamily,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TEXT_DARK,
                }}
              >
                Let&apos;s Talk
              </Box>
              <Box
                sx={{
                  px: 2,
                  backgroundColor: BRAND_YELLOW,
                  color: "#04080C",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArrowOutward
                  className="zuppo-cta-arrow"
                  sx={{ fontSize: 18, transition: "transform 0.2s ease" }}
                />
              </Box>
            </Button>
          </Link>
        </Container>
      </Box>
    </Box>
  );
};

export default ProjectDetailsLayout2;
