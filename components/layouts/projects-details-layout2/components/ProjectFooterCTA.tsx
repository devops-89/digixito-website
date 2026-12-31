"use client";

import React from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { ArrowOutward } from "@mui/icons-material";
import Link from "next/link";
import { COLORS } from "@/utils/enum";
import { kessel_bold, monument } from "@/utils/fonts";
import ProjectCard3 from "../../home-layout/components/ProjectCard3";

const LIGHT_BG = "#FFFFFF";
const SURFACE_LIGHT = "#F4F7FA";
const TEXT_DARK = "#0B1219";
const BRAND_BLUE = "#379EE0";
const BRAND_YELLOW = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.12)";

const SectionEyebrow = ({ label }: { label: string }) => (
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

const ProjectFooterCTA = ({ relatedProjects }: { relatedProjects: any[] }) => {
  return (
    <>
      {relatedProjects.length > 0 && (
        <Box sx={{ py: { xs: 7, md: 10 }, borderTop: HAIRLINE }}>
          <Container maxWidth="lg">
            <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
              <Stack direction="row" justifyContent="center">
                <SectionEyebrow label="FEATURED PROJECTS" />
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
            <SectionEyebrow label="GOT A GOOD IDEA?" />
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
    </>
  );
};

export default ProjectFooterCTA;
