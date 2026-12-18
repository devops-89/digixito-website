"use client";

import { archivo } from "@/utils/fonts";
import {
  Box,
  Container,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import Image from "next/image";
import React from "react";
import logo_initial from "@/logo/Digixito_Logo.svg";
import { LinkedIn, X, YouTube } from "@mui/icons-material";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BRAND_BLUE = "#379EE0";

const Footer = () => {
  const pathname = usePathname();
  if (
    pathname === "/automation" ||
    pathname?.startsWith("/automation/") ||
    pathname === "/digital-marketing" ||
    pathname?.startsWith("/digital-marketing/") ||
    pathname === "/branding" ||
    pathname?.startsWith("/branding/") ||
    pathname === "/website-development" ||
    pathname?.startsWith("/website-development/") ||
    pathname === "/thank-you" ||
    pathname?.startsWith("/thank-you/")
  ) {
    return null;
  }

  const solutionsLinks = [
    { label: "AI Transformation", url: "/ai-transformation" },
    { label: "Design Intelligence", url: "/design-intelligence" },
    { label: "Product Engineering", url: "/product-engineering" },
    { label: "AI Marketing", url: "/ai-marketing-growth" },
  ];

  const companyLinks = [
    { label: "About Us", url: "/about-us" },
    { label: "Our Projects", url: "/our-projects" },
    { label: "Case Studies", url: "/case-studies" },
    { label: "Blogs", url: "/blogs" },
    { label: "Contact Us", url: "/contact-us" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", url: "/privacy-policy" },
    { label: "Terms of Service", url: "/terms" },
  ];

  const socialLinks = [
    { label: "X", url: "https://x.com/digixito", Icon: X },
    { label: "YouTube", url: "https://www.youtube.com/@digixito", Icon: YouTube },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/digixito/",
      Icon: LinkedIn,
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        pt: { xs: 8, md: 10 },
        pb: { xs: 6, md: 8 },
        position: "relative",
        zIndex: 3,
        backgroundColor: "#FAFAF7",
        color: "#111418",
        borderTop: "1px solid rgba(17, 20, 24, 0.08)",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        {/* Top Row: Brand Left + 3 Columns Right */}
        <Grid container spacing={{ xs: 4, md: 5 }} sx={{ mb: { xs: 6, md: 8 } }}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Link href="/" style={{ display: "inline-block", marginBottom: 16 }}>
              <Image
                src={logo_initial}
                alt="Digixito"
                width={150}
                height={56}
                style={{ width: "auto", height: "52px" }}
              />
            </Link>
            <Typography
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: 14.5,
                lineHeight: 1.65,
                color: "#5A6672",
                maxWidth: 340,
                mb: 2.5,
              }}
            >
              We combine creative intelligence with AI-driven engineering to
              help ambitious brands launch, automate, and scale.
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
              {socialLinks.map(({ Icon, url, label }) => (
                <IconButton
                  key={label}
                  component="a"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  size="small"
                  sx={{
                    color: "#5A6672",
                    "&:hover": { color: BRAND_BLUE },
                  }}
                >
                  <Icon sx={{ fontSize: 19 }} />
                </IconButton>
              ))}
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: "#22C55E",
                }}
              />
              <Typography
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#111418",
                }}
              >
                All services are online
              </Typography>
            </Stack>
          </Grid>

          {/* Solutions */}
          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#8A949E",
                mb: 2,
              }}
            >
              Solutions
            </Typography>
            <Stack spacing={1.25}>
              {solutionsLinks.map((item) => (
                <Link key={item.label} href={item.url} style={{ textDecoration: "none" }}>
                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 14,
                      color: "#2D3339",
                      "&:hover": { color: BRAND_BLUE },
                    }}
                  >
                    {item.label}
                  </Typography>
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Company */}
          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#8A949E",
                mb: 2,
              }}
            >
              Company
            </Typography>
            <Stack spacing={1.25}>
              {companyLinks.map((item) => (
                <Link key={item.label} href={item.url} style={{ textDecoration: "none" }}>
                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 14,
                      color: "#2D3339",
                      "&:hover": { color: BRAND_BLUE },
                    }}
                  >
                    {item.label}
                  </Typography>
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Legal */}
          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#8A949E",
                mb: 2,
              }}
            >
              Legal
            </Typography>
            <Stack spacing={1.25}>
              {legalLinks.map((item) => (
                <Link key={item.label} href={item.url} style={{ textDecoration: "none" }}>
                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 14,
                      color: "#2D3339",
                      "&:hover": { color: BRAND_BLUE },
                    }}
                  >
                    {item.label}
                  </Typography>
                </Link>
              ))}
            </Stack>
          </Grid>
        </Grid>

        {/* Copyright & Quick CTA Row */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ pb: 4 }}
        >
          <Typography
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: 13,
              color: "#8A949E",
            }}
          >
            © {new Date().getFullYear()} Digixito.
          </Typography>

          <Link href="/contact-us" style={{ textDecoration: "none" }}>
            <Typography
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: 13.5,
                fontWeight: 600,
                color: "#111418",
                "&:hover": { color: BRAND_BLUE },
              }}
            >
              Start a Project →
            </Typography>
          </Link>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
