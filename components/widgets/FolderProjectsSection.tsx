"use client";

import React, { useMemo, useState } from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { ArrowOutward, East, FolderOpen } from "@mui/icons-material";
import Link from "next/link";
import Image from "next/image";
import Folder from "./Folder";
import { OLD_PROJECTS_DATA } from "@/utils/constant";
import { COLORS } from "@/utils/enum";
import { kessel, kessel_bold, monument } from "@/utils/fonts";

interface FolderCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  slugs: string[];
  folderColor: string;
  glowRgba: string;
}

const FOLDER_CATEGORIES: FolderCategory[] = [
  {
    id: "ai-saas",
    number: "01",
    title: "Development",
    subtitle: "Intelligent platforms & cloud systems",
    slugs: ["mytreks-ai", "netra-niti", "microsoft"],
    folderColor: "#379EE0",
    glowRgba: "rgba(55, 158, 224, 0.26)",
  },
  {
    id: "digital-growth",
    number: "02",
    title: "Digital Growth",
    subtitle: "High-converting performance engines",
    slugs: ["max-bupa-health-insurance", "home-shop18", "gcube", "rasdelta"],
    folderColor: COLORS.PRIMARY,
    glowRgba: "rgba(255, 239, 70, 0.22)",
  },
  {
    id: "creative-brand",
    number: "03",
    title: "Creative & Brand",
    subtitle: "Identity, packaging & bold campaigns",
    slugs: ["bellacasa", "rspl", "jk-tyres", "ornet"],
    folderColor: "#379EE0",
    glowRgba: "rgba(55, 158, 224, 0.26)",
  },
  {
    id: "web-commerce",
    number: "04",
    title: "Web & Commerce",
    subtitle: "Custom storefronts & product builds",
    slugs: ["hautebaby", "namaste-india", "hp"],
    folderColor: COLORS.PRIMARY,
    glowRgba: "rgba(255, 239, 70, 0.22)",
  },
];

const FolderProjectsSection = () => {
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);

  const projectMap = useMemo(() => {
    const map = new Map<string, (typeof OLD_PROJECTS_DATA)[number]>();
    OLD_PROJECTS_DATA.forEach((p) => {
      if (p.slug) map.set(p.slug, p);
    });
    return map;
  }, []);

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        backgroundColor: "transparent",
        py: { xs: 7, md: 10 },
        width: "100%",
        overflow: "visible",
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ xs: "flex-start", md: "flex-end" }}
          justifyContent="space-between"
          spacing={3}
          sx={{ mb: { xs: 5, md: 6 } }}
        >
          <Box sx={{ maxWidth: 610 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.25}
              sx={{ mb: 1.25 }}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: "#379EE0",
                  boxShadow: "0 0 10px rgba(55, 158, 224, 0.8)",
                }}
              />
              <Typography
                sx={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#379EE0",
                  fontFamily: "monospace",
                }}
              >
                INTERACTIVE PROJECT ARCHIVES
              </Typography>
            </Stack>

            <Typography
              component="h2"
              sx={{
                fontSize: { xs: 30, sm: 38, md: 44 },
                fontFamily: monument.style.fontFamily,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: COLORS.WHITE,
              }}
            >
              Explore Our{" "}
              <Box component="span" sx={{ color: "#379EE0" }}>
                Folders
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: 14, md: 15 },
                color: "#8D9AA6",
                fontFamily: kessel.style.fontFamily,
                mt: 1.25,
                lineHeight: 1.6,
              }}
            >
              Click any folder to fan out featured client engagements and jump
              directly into the case study.
            </Typography>
          </Box>

          <Button
            component={Link}
            href="/projects"
            endIcon={<East />}
            sx={{
              backgroundColor: "#379EE0",
              color: "#050A0E",
              fontFamily: kessel_bold.style.fontFamily,
              fontSize: 13.5,
              fontWeight: 800,
              textTransform: "none",
              borderRadius: "999px",
              px: 3.25,
              py: 1.3,
              flexShrink: 0,
              transition: "all 0.25s ease",
              "&:hover": {
                opacity: 0.94,
                transform: "translateY(-2px)",
                boxShadow: "0 10px 26px rgba(55, 158, 224, 0.28)",
              },
            }}
          >
            View All Projects
          </Button>
        </Stack>

        {/* 4-Column Open-Top Illuminated Pedestals (All Category Projects Inside Folders) */}
        <Grid container rowSpacing={5} columnSpacing={3} alignItems="stretch">
          {FOLDER_CATEGORIES.map((category) => {
            const isOpen = openFolderId === category.id;
            const isDimmed = openFolderId !== null && !isOpen;
            const categoryProjects = category.slugs
              .map((slug) => projectMap.get(slug))
              .filter(Boolean) as (typeof OLD_PROJECTS_DATA)[number][];

            const paperItems = categoryProjects.map((project) => {
              const imgSrc = project.details?.heroImage || project.img;
              return (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  title={`Open ${project.projectName} case study`}
                  onClick={(e) => {
                    if (isOpen) {
                      e.stopPropagation();
                    } else {
                      e.preventDefault();
                    }
                  }}
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    position: "relative",
                    textDecoration: "none",
                  }}
                >
                  {imgSrc && (
                    <Image
                      src={imgSrc}
                      alt={project.projectName}
                      fill
                      sizes="150px"
                      style={{
                        objectFit: "cover",
                      }}
                    />
                  )}
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(4, 8, 12, 0.38)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      p: 0.65,
                    }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                      <Box
                        sx={{
                          width: 14,
                          height: 14,
                          borderRadius: "50%",
                          backgroundColor: "rgba(4, 8, 12, 0.72)",
                          border: "1px solid rgba(255,255,255,0.25)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <ArrowOutward
                          sx={{ fontSize: 8.5, color: COLORS.WHITE }}
                        />
                      </Box>
                    </Box>
                    <Typography
                      sx={{
                        fontSize: "8px",
                        fontWeight: 800,
                        color: COLORS.WHITE,
                        fontFamily: kessel_bold.style.fontFamily,
                        lineHeight: 1.15,
                        textShadow: "0 1px 4px rgba(0,0,0,0.95)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        width: "100%",
                      }}
                    >
                      {project.projectName}
                    </Typography>
                  </Box>
                </Link>
              );
            });

            return (
              <Grid
                key={category.id}
                size={{ xs: 12, sm: 6, lg: 3 }}
                sx={{
                  display: "flex",
                  position: "relative",
                  zIndex: isOpen ? 20 : 1,
                }}
              >
                <Box
                  onClick={() =>
                    setOpenFolderId(isOpen ? null : category.id)
                  }
                  sx={{
                    position: "relative",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    cursor: "pointer",
                    opacity: isDimmed ? 0.56 : 1,
                    transition: "opacity 0.3s ease, transform 0.3s ease",
                    "&:hover": {
                      opacity: 1,
                      "& .pedestal-glow": {
                        opacity: 0.95,
                      },
                      "& .pedestal-line": {
                        opacity: 1,
                      },
                      "& .pedestal-base": {
                        borderColor: `${category.folderColor}66`,
                        backgroundColor: "rgba(11, 18, 17, 0.94)",
                      },
                    },
                  }}
                >
                  {/* Open-Top Interactive Folder Stage */}
                  <Box
                    sx={{
                      position: "relative",
                      height: "200px",
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "center",
                      pb: 2.5,
                      overflow: "visible",
                    }}
                  >
                    {/* Exact React Bits Folder */}
                    <Box
                      onClick={(e) => e.stopPropagation()}
                      sx={{
                        position: "relative",
                        zIndex: 2,
                        display: "inline-flex",
                        alignItems: "flex-end",
                        justifyContent: "center",
                      }}
                    >
                      <Folder
                        color={category.folderColor}
                        size={1.26}
                        items={paperItems}
                        isOpen={isOpen}
                        onToggle={(next) =>
                          setOpenFolderId(next ? category.id : null)
                        }
                      />
                    </Box>

                    {/* Solid Pedestal Horizon Line */}
                    <Box
                      className="pedestal-line"
                      sx={{
                        position: "absolute",
                        left: "8%",
                        right: "8%",
                        bottom: 0,
                        height: "1px",
                        backgroundColor: category.folderColor,
                        opacity: isOpen ? 1 : 0.35,
                        transition: "opacity 0.3s ease",
                        pointerEvents: "none",
                      }}
                    />
                  </Box>

                  {/* Uniform Frosted Glass Base */}
                  <Box
                    className="pedestal-base"
                    sx={{
                      flex: 1,
                      mt: 1.5,
                      px: 2.25,
                      py: 2,
                      borderRadius: "16px",
                      backgroundColor: isOpen
                        ? "rgba(11, 18, 17, 0.94)"
                        : "rgba(8, 13, 14, 0.78)",
                      backdropFilter: "blur(12px)",
                      border: isOpen
                        ? `1px solid ${category.folderColor}75`
                        : "1px solid rgba(55, 158, 224, 0.16)",
                      boxShadow: isOpen
                        ? `0 16px 36px -14px ${category.glowRgba}`
                        : "0 10px 24px -16px rgba(0, 0, 0, 0.7)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "all 0.28s ease",
                    }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      sx={{ mb: 1.35 }}
                    >
                      <Typography
                        sx={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          color: category.folderColor,
                          fontFamily: "monospace",
                        }}
                      >
                        {category.number}
                      </Typography>

                      <Box
                        sx={{
                          px: 1.1,
                          py: 0.35,
                          borderRadius: "999px",
                          backgroundColor: isOpen
                            ? `${category.folderColor}20`
                            : "rgba(255, 255, 255, 0.04)",
                          border: isOpen
                            ? `1px solid ${category.folderColor}55`
                            : "1px solid rgba(255, 255, 255, 0.08)",
                          transition: "all 0.25s ease",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 10.5,
                            fontWeight: 600,
                            color: isOpen
                              ? category.folderColor
                              : "rgba(255, 255, 255, 0.52)",
                            fontFamily: kessel.style.fontFamily,
                            lineHeight: 1,
                          }}
                        >
                          {isOpen
                            ? "Select project ↑"
                            : `${categoryProjects.length} Case Studies`}
                        </Typography>
                      </Box>
                    </Stack>

                    <Box>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mb: 0.6 }}
                      >
                        <FolderOpen
                          sx={{ fontSize: 17, color: category.folderColor }}
                        />
                        <Typography
                          component="h3"
                          sx={{
                            fontSize: 17,
                            fontWeight: 700,
                            color: COLORS.WHITE,
                            fontFamily: kessel_bold.style.fontFamily,
                            lineHeight: 1.25,
                          }}
                        >
                          {category.title}
                        </Typography>
                      </Stack>

                      <Typography
                        sx={{
                          fontSize: 13,
                          color: "rgba(255, 255, 255, 0.6)",
                          fontFamily: kessel.style.fontFamily,
                          lineHeight: 1.45,
                          minHeight: "38px",
                        }}
                      >
                        {category.subtitle}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};

export default FolderProjectsSection;
