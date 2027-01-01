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
import HelixGallery from "./components/HelixGallery";
import ProjectCampaignVideos from "./components/ProjectCampaignVideos";
import ProjectFooterCTA from "./components/ProjectFooterCTA";
import ProjectHeroShowcase from "./components/ProjectHeroShowcase";
import ProjectStrategicResults from "./components/ProjectStrategicResults";

const LIGHT_BG = "#FFFFFF";
const SURFACE_LIGHT = "#F4F7FA";
const TEXT_DARK = "#0B1219";
const TEXT_MUTED = "#5A6672";
const BRAND_BLUE = "#379EE0";
const BRAND_YELLOW = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.12)";
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const getYouTubeEmbedUrl = (url: string): string | null => {
  if (url.endsWith(".mp4")) return url;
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


  console.log("project",projectDetails)

  return (
    <Box
      sx={{
        backgroundColor: LIGHT_BG,
        color: TEXT_DARK,
        minHeight: "100vh",
      }}
    >
      <ProjectHeroShowcase
        title={title}
        description={projectDetails.description ?? ""}
        metaRows={metaRows}
        heroImage={heroImage}
      />

      <Box id="project-narrative" sx={{ py: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg">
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

          <ProjectStrategicResults
            strategyBlock={strategyBlock}
            featuresBlock={featuresBlock}
            resultBlock={resultBlock}
            conclusionBlock={conclusionBlock}
          />
        </Container>
      </Box>

      <ProjectCampaignVideos videoEmbedUrls={videoEmbedUrls} title={title} />

      {galleryImages.length > 0 && (
        <HelixGallery images={galleryImages} title={title} />
      )}

      <ProjectFooterCTA relatedProjects={relatedProjects} />
    </Box>
  );
};

export default ProjectDetailsLayout2;
