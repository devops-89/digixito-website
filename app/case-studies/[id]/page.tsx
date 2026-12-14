"use client";

import React, { useState } from "react";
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
import {
  ArrowBack,
  ArrowOutward,
  CheckCircleOutline,
  Close,
} from "@mui/icons-material";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";
import { CASE_STUDIES_DATA } from "@/public/locale/case-studies-data";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const BRAND_BLUE = "#379EE0";
const TEXT_DARK = "#0B1219";
const TEXT_MUTED = "#5A6672";
const SURFACE_LIGHT = "#F4F7FA";
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.1)";

type NarrativeTab = "overview" | "challenge" | "solution";

const CaseStudyDetail = () => {
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<NarrativeTab>("overview");
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  const currentIdx = CASE_STUDIES_DATA.findIndex((c) => c.id === params?.id);
  const caseStudy = currentIdx >= 0 ? CASE_STUDIES_DATA[currentIdx] : null;
  const nextStudy =
    CASE_STUDIES_DATA.length > 1
      ? CASE_STUDIES_DATA[(currentIdx + 1) % CASE_STUDIES_DATA.length]
      : null;

  if (!caseStudy) {
    return (
      <Box
        sx={{
          backgroundColor: COLORS.WHITE,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          px: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontFamily: monument.style.fontFamily,
              mb: 3,
              color: TEXT_DARK,
            }}
          >
            Case Study Not Found
          </Typography>
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={() => router.push("/case-studies")}
            sx={{
              borderColor: BRAND_BLUE,
              color: BRAND_BLUE,
              borderRadius: "999px",
              px: 3,
            }}
          >
            Back to Case Studies
          </Button>
        </Box>
      </Box>
    );
  }

  const narrativeContent: Record<
    NarrativeTab,
    { label: string; subtitle: string; text: string; bullets: string[] }
  > = {
    overview: {
      label: "Overview",
      subtitle: "Strategic Context & Scope",
      text: `${caseStudy.fullDescription} Designed for ${caseStudy.clientName} over a ${caseStudy.projectDuration} engagement, the system unifies data ingestion, domain-specific intelligence, and an intuitive operator interface into a single production-ready platform.`,
      bullets: [
        `End-to-end delivery tailored for ${caseStudy.clientName}`,
        `Built on ${caseStudy.toolsUsed.slice(0, 3).join(", ")}`,
        `Architected for high reliability, security, and measurable ROI`,
      ],
    },
    challenge: {
      label: "The Challenge",
      subtitle: "Operational Bottlenecks",
      text: `${caseStudy.challenge} Legacy workflows required heavy manual intervention, creating delays, inconsistent outputs, and limited visibility across teams.`,
      bullets: [
        "Fragmented data sources slowing down decision cycles",
        "High manual effort and error-prone review processes",
        "Need for real-time accuracy without disrupting existing operations",
      ],
    },
    solution: {
      label: "Our Solution",
      subtitle: "Architecture & Execution",
      text: `${caseStudy.solution} Our engineering and design teams collaborated closely with stakeholders to ship iterative milestones, validate accuracy against real-world edge cases, and deploy with zero downtime.`,
      bullets: [
        `Modular pipeline powered by ${caseStudy.toolsUsed.slice(0, 2).join(" & ")}`,
        "Human-in-the-loop verification with clear auditability",
        "Scalable cloud deployment built for future expansion",
      ],
    },
  };

  return (
    <Box
      sx={{
        backgroundColor: COLORS.WHITE,
        color: TEXT_DARK,
        minHeight: "100vh",
        pb: { xs: 10, md: 14 },
      }}
    >
      {/* Top Reading Progress Bar */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: "0% 50%",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          backgroundColor: BRAND_BLUE,
          zIndex: 1200,
        }}
      />

      {/* Hero Section */}
      <Box sx={{ pt: { xs: 14, md: 18 }, pb: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Button
            startIcon={<ArrowBack sx={{ fontSize: 16 }} />}
            onClick={() => router.push("/case-studies")}
            sx={{
              color: TEXT_MUTED,
              fontFamily: archivo.style.fontFamily,
              fontSize: 13.5,
              fontWeight: 600,
              textTransform: "none",
              mb: 3,
              px: 0,
              "&:hover": { color: BRAND_BLUE, backgroundColor: "transparent" },
            }}
          >
            Back to Case Studies
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: BRAND_BLUE,
                mb: 1.5,
              }}
            >
              ● {caseStudy.category}
            </Typography>

            <Typography
              component="h1"
              sx={{
                fontFamily: monument.style.fontFamily,
                fontSize: { xs: 30, sm: 44, md: 60 },
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.02em",
                color: TEXT_DARK,
                mb: 4,
                maxWidth: 960,
              }}
            >
              {caseStudy.title}
            </Typography>
          </motion.div>

          {/* Metadata Strip */}
          <Grid
            container
            spacing={3}
            sx={{
              py: 3,
              borderTop: HAIRLINE,
              borderBottom: HAIRLINE,
              mb: { xs: 4, md: 6 },
            }}
          >
            {[
              { label: "Client", value: caseStudy.clientName },
              { label: "Duration", value: caseStudy.projectDuration },
              { label: "Category", value: caseStudy.category },
            ].map((meta) => (
              <Grid key={meta.label} size={{ xs: 12, sm: 4 }}>
                <Typography
                  sx={{
                    fontFamily: "monospace",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: TEXT_MUTED,
                    mb: 0.5,
                  }}
                >
                  {meta.label}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: archivo.style.fontFamily,
                    fontSize: 15,
                    fontWeight: 600,
                    color: TEXT_DARK,
                  }}
                >
                  {meta.value}
                </Typography>
              </Grid>
            ))}
          </Grid>

          {/* Cover Image */}
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(8% 0% 0% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: { xs: 260, sm: 400, md: 520 },
                borderRadius: "18px",
                overflow: "hidden",
                border: HAIRLINE,
                backgroundColor: SURFACE_LIGHT,
              }}
            >
              <Image
                src={caseStudy.coverImage}
                alt={caseStudy.title}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
                style={{ objectFit: "cover" }}
              />
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Interactive Tabbed Narrative */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: BRAND_BLUE,
                mb: 2,
              }}
            >
              Project Breakdown
            </Typography>
            <Stack spacing={1}>
              {(["overview", "challenge", "solution"] as NarrativeTab[]).map(
                (tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <Box
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      sx={{
                        px: 2.5,
                        py: 1.5,
                        borderRadius: "12px",
                        cursor: "pointer",
                        border: isActive
                          ? `1px solid ${BRAND_BLUE}`
                          : HAIRLINE,
                        backgroundColor: isActive
                          ? SURFACE_LIGHT
                          : "transparent",
                        transition: "all 0.2s ease",
                        "&:hover": { borderColor: BRAND_BLUE },
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: monument.style.fontFamily,
                          fontSize: 15,
                          fontWeight: 700,
                          color: isActive ? BRAND_BLUE : TEXT_DARK,
                        }}
                      >
                        {narrativeContent[tab].label}
                      </Typography>
                    </Box>
                  );
                }
              )}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Box
              sx={{
                p: { xs: 3, md: 4.5 },
                borderRadius: "18px",
                border: HAIRLINE,
                backgroundColor: SURFACE_LIGHT,
                minHeight: 220,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                >
                  <Typography
                    sx={{
                      fontFamily: "monospace",
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: BRAND_BLUE,
                      mb: 0.75,
                    }}
                  >
                    {narrativeContent[activeTab].subtitle}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: monument.style.fontFamily,
                      fontSize: { xs: 20, md: 24 },
                      fontWeight: 800,
                      color: TEXT_DARK,
                      mb: 2,
                    }}
                  >
                    {narrativeContent[activeTab].label}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 15.5,
                      lineHeight: 1.75,
                      color: TEXT_MUTED,
                      mb: 3,
                    }}
                  >
                    {narrativeContent[activeTab].text}
                  </Typography>
                  <Stack spacing={1.25} sx={{ pt: 2.5, borderTop: HAIRLINE }}>
                    {narrativeContent[activeTab].bullets.map((bullet, bIdx) => (
                      <Stack key={bIdx} direction="row" spacing={1.25} alignItems="center">
                        <CheckCircleOutline sx={{ fontSize: 17, color: BRAND_BLUE }} />
                        <Typography
                          sx={{
                            fontFamily: archivo.style.fontFamily,
                            fontSize: 14,
                            fontWeight: 500,
                            color: TEXT_DARK,
                          }}
                        >
                          {bullet}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </motion.div>
              </AnimatePresence>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Results & Impact */}
      {caseStudy.results?.length > 0 && (
        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 }, borderTop: HAIRLINE }}>
          <Typography
            sx={{
              fontFamily: "monospace",
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: BRAND_BLUE,
              mb: 1.5,
            }}
          >
            ● Measurable Impact
          </Typography>
          <Typography
            sx={{
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 24, md: 32 },
              fontWeight: 800,
              color: TEXT_DARK,
              mb: 4,
            }}
          >
            Key Results
          </Typography>

          <Grid container spacing={3}>
            {caseStudy.results.map((res, idx) => (
              <Grid key={idx} size={{ xs: 12, sm: 6, md: 4 }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  style={{ height: "100%" }}
                >
                  <Box
                    sx={{
                      p: 3,
                      height: "100%",
                      borderRadius: "16px",
                      border: HAIRLINE,
                      backgroundColor: SURFACE_LIGHT,
                      transition: "border-color 0.25s ease, transform 0.25s ease",
                      "&:hover": {
                        borderColor: BRAND_BLUE,
                        transform: "translateY(-4px)",
                      },
                    }}
                  >
                    <CheckCircleOutline
                      sx={{ color: BRAND_BLUE, fontSize: 24, mb: 1.5 }}
                    />
                    <Typography
                      sx={{
                        fontFamily: monument.style.fontFamily,
                        fontSize: 20,
                        fontWeight: 800,
                        color: TEXT_DARK,
                        mb: 1,
                      }}
                    >
                      {res.metric}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: archivo.style.fontFamily,
                        fontSize: 14,
                        lineHeight: 1.6,
                        color: TEXT_MUTED,
                      }}
                    >
                      {res.description}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      )}

      {/* Tools & Gallery */}
      {(caseStudy.toolsUsed?.length > 0 || caseStudy.gallery?.length > 0) && (
        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 }, borderTop: HAIRLINE }}>
          {caseStudy.toolsUsed?.length > 0 && (
            <Box sx={{ mb: 5 }}>
              <Typography
                sx={{
                  fontFamily: "monospace",
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: TEXT_MUTED,
                  mb: 2,
                }}
              >
                Technologies &amp; Stack
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {caseStudy.toolsUsed.map((tool) => (
                  <Box
                    key={tool}
                    sx={{
                      px: 2,
                      py: 0.75,
                      borderRadius: "999px",
                      border: HAIRLINE,
                      backgroundColor: SURFACE_LIGHT,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: archivo.style.fontFamily,
                        fontSize: 13,
                        fontWeight: 600,
                        color: TEXT_DARK,
                      }}
                    >
                      {tool}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          )}

          {caseStudy.gallery?.length > 0 && (
            <Grid container spacing={3}>
              {caseStudy.gallery.map((imgSrc, idx) => (
                <Grid key={idx} size={{ xs: 12, md: 6 }}>
                  <Box
                    onClick={() => setLightboxImg(imgSrc)}
                    sx={{
                      position: "relative",
                      height: { xs: 220, md: 300 },
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: HAIRLINE,
                      cursor: "pointer",
                      "&:hover img": { transform: "scale(1.04)" },
                    }}
                  >
                    <Image
                      src={imgSrc}
                      alt={`${caseStudy.title} gallery ${idx + 1}`}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                      style={{
                        objectFit: "cover",
                        transition: "transform 0.5s ease",
                      }}
                    />
                  </Box>
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      )}

      {/* Execution Process */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 }, borderTop: HAIRLINE }}>
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: BRAND_BLUE,
            mb: 1.5,
          }}
        >
          ● Delivery Framework
        </Typography>
        <Typography
          sx={{
            fontFamily: monument.style.fontFamily,
            fontSize: { xs: 24, md: 32 },
            fontWeight: 800,
            color: TEXT_DARK,
            mb: 4,
          }}
        >
          How We Delivered
        </Typography>
        <Grid container spacing={3}>
          {[
            {
              step: "01",
              title: "Discovery & Architecture",
              desc: `Mapped ${caseStudy.clientName} workflows, identified high-leverage automation points, and designed the technical blueprint.`,
            },
            {
              step: "02",
              title: "Engineering & Integration",
              desc: `Built and integrated core modules using ${caseStudy.toolsUsed.slice(0, 3).join(", ")} with continuous stakeholder feedback.`,
            },
            {
              step: "03",
              title: "Validation & Scale",
              desc: `Benchmarked accuracy, hardened security, and rolled out into production within ${caseStudy.projectDuration}.`,
            },
          ].map((phase) => (
            <Grid key={phase.step} size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  p: 3,
                  height: "100%",
                  borderRadius: "16px",
                  border: HAIRLINE,
                  backgroundColor: SURFACE_LIGHT,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "monospace",
                    fontSize: 12,
                    fontWeight: 700,
                    color: BRAND_BLUE,
                    mb: 1,
                  }}
                >
                  PHASE {phase.step}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: monument.style.fontFamily,
                    fontSize: 18,
                    fontWeight: 800,
                    color: TEXT_DARK,
                    mb: 1,
                  }}
                >
                  {phase.title}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: archivo.style.fontFamily,
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: TEXT_MUTED,
                  }}
                >
                  {phase.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Next Case Study */}
      {nextStudy && (
        <Container maxWidth="lg" sx={{ pt: { xs: 5, md: 7 }, borderTop: HAIRLINE }}>
          <Link
            href={`/case-studies/${nextStudy.id}`}
            style={{ textDecoration: "none", display: "block" }}
          >
            <Box
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: "18px",
                border: HAIRLINE,
                backgroundColor: SURFACE_LIGHT,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
                transition: "border-color 0.25s ease",
                "&:hover": { borderColor: BRAND_BLUE },
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontFamily: "monospace",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: BRAND_BLUE,
                    mb: 0.75,
                  }}
                >
                  Next Case Study
                </Typography>
                <Typography
                  sx={{
                    fontFamily: monument.style.fontFamily,
                    fontSize: { xs: 18, md: 24 },
                    fontWeight: 800,
                    color: TEXT_DARK,
                  }}
                >
                  {nextStudy.title}
                </Typography>
              </Box>
              <ArrowOutward sx={{ color: BRAND_BLUE, fontSize: 24 }} />
            </Box>
          </Link>
        </Container>
      )}

      {/* Lightbox Modal */}
      <Modal
        open={Boolean(lightboxImg)}
        onClose={() => setLightboxImg(null)}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
          backgroundColor: "rgba(4, 8, 12, 0.88)",
        }}
      >
        <Box
          onClick={() => setLightboxImg(null)}
          sx={{ position: "relative", width: "90vw", height: "85vh", outline: "none" }}
        >
          <IconButton
            onClick={() => setLightboxImg(null)}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              zIndex: 10,
              color: "#FFFFFF",
              backgroundColor: "rgba(0,0,0,0.5)",
            }}
          >
            <Close />
          </IconButton>
          {lightboxImg && (
            <Image
              src={lightboxImg}
              alt="Case study preview"
              fill
              sizes="90vw"
              style={{ objectFit: "contain" }}
            />
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default CaseStudyDetail;
