"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  IconButton,
  Modal,
  Stack,
  Typography,
} from "@mui/material";
import { ArrowDownward, ArrowOutward, CheckCircleOutline, Close } from "@mui/icons-material";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";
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

const getYouTubeEmbedUrl = (url: string): string | null => {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace(/^\//, "");
      return id ? `https://www.youtube.com/embed/${id}${parsed.search}` : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) {
        return url;
      }
      const v = parsed.searchParams.get("v");
      return v ? `https://www.youtube.com/embed/${v}` : null;
    }
  } catch {
    return null;
  }
  return null;
};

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
  const total = Math.max(images.length, 1);
  const stepAngle = 360 / total;
  const radius = Math.max(260, Math.round((total * 290) / (2 * Math.PI)));

  const rotateY = useMotionValue(0);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const lastXRef = useRef(0);
  const velocityRef = useRef(0);

  useAnimationFrame((_, delta) => {
    if (isDraggingRef.current) return;
    const baseSpeed = 360 / Math.max(18, total * 4);
    velocityRef.current *= Math.pow(0.93, delta / 16.67);
    if (Math.abs(velocityRef.current) < 0.05) {
      velocityRef.current = 0;
    }
    rotateY.set(
      rotateY.get() + (baseSpeed + velocityRef.current) * (delta / 1000)
    );
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    if (Math.abs(e.clientX - dragStartXRef.current) > 6) {
      hasDraggedRef.current = true;
    }
    const deltaDeg = dx * 0.45;
    rotateY.set(rotateY.get() + deltaDeg);
    velocityRef.current = deltaDeg * 60;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        py: { xs: 8, md: 12 },
        backgroundColor: LIGHT_BG,
        borderTop: HAIRLINE,
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg" sx={{ mb: 4 }}>
        <Eyebrow label="Project Showcase" />
      </Container>

      <Box
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        sx={{
          width: "100%",
          height: { xs: "460px", sm: "560px", md: "660px" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          perspective: "1600px",
          cursor: "grab",
          userSelect: "none",
          touchAction: "pan-y",
          "&:active": { cursor: "grabbing" },
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "100%",
            transform: "rotateX(-14deg) rotateZ(-8deg)",
            transformStyle: "preserve-3d",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography
            sx={{
              position: "absolute",
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 18, md: 24 },
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              color: TEXT_DARK,
              textAlign: "center",
              pointerEvents: "none",
              zIndex: 0,
            }}
          >
            {title}
          </Typography>
          <motion.div
            style={{
              rotateY,
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transformStyle: "preserve-3d",
            }}
          >
            {images.map((imgItem, idx) => {
              const angle = idx * stepAngle;
              const helixY = Math.round((idx - (total - 1) / 2) * 52);
              return (
                <Box
                  key={idx}
                  onClick={() => {
                    if (!hasDraggedRef.current) {
                      setSelectedImage(imgItem);
                    }
                  }}
                  sx={{
                    position: "absolute",
                    width: { xs: "170px", sm: "210px", md: "240px" },
                    height: { xs: "220px", sm: "270px", md: "320px" },
                    transform: `rotateY(${angle}deg) translateZ(${radius}px) translateY(${helixY}px)`,
                    backfaceVisibility: "visible",
                    cursor: "pointer",
                    "& img": {
                      pointerEvents: "none",
                    },
                  }}
                >
                  <Image
                    src={imgItem}
                    alt={`${title} showcase ${idx + 1}`}
                    fill
                    sizes="(max-width: 900px) 210px, 240px"
                    style={{ objectFit: "contain", objectPosition: "center" }}
                  />
                </Box>
              );
            })}
          </motion.div>
        </Box>
      </Box>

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

  const videoEmbedUrls = useMemo(() => {
    const raw = projectDetails?.creative?.videoUrls ?? [];
    return raw
      .map((u: string) => getYouTubeEmbedUrl(u))
      .filter((u: string | null): u is string => Boolean(u));
  }, [projectDetails]);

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

      {/* Campaign Videos */}
      {videoEmbedUrls.length > 0 && (
        <Box sx={{ py: { xs: 5, md: 8 }, borderTop: HAIRLINE }}>
          <Container maxWidth="lg">
            <Eyebrow label="Campaign Films" />
            <Grid container spacing={{ xs: 3, md: 4 }}>
              {videoEmbedUrls.map((embedUrl, idx) => (
                <Grid key={embedUrl} size={{ xs: 12, md: videoEmbedUrls.length > 1 ? 6 : 12 }}>
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "16 / 9",
                      borderRadius: "12px",
                      overflow: "hidden",
                      backgroundColor: SURFACE_LIGHT,
                      border: HAIRLINE,
                    }}
                  >
                    <iframe
                      src={embedUrl}
                      title={`${title} video ${idx + 1}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        border: 0,
                      }}
                    />
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      )}

      {/* 3D Cylindrical / Helical Gallery (ashfall.studio/lab style) */}
      {galleryImages.length > 0 && (
        <HelixGallery images={galleryImages} title={title} />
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
