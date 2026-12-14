"use client";
import { archivo, monument } from "@/utils/fonts";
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
import { ArrowOutward, LinkedIn, X, YouTube } from "@mui/icons-material";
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

  const navigationLinks = [
    { label: "Home", url: "/" },
    { label: "Our Projects", url: "/our-projects" },
    { label: "About Us", url: "/about-us" },
    { label: "Blogs", url: "/blogs" },
    { label: "Contact Us", url: "/contact-us" },
  ];

  const privacyLinks = [
    { label: "Privacy Policy", url: "/privacy-policy" },
    { label: "Terms & Conditions", url: "/terms" },
  ];

  const solutionLinks = [
    { label: "AI Transformation", url: "/ai-transformation" },
    { label: "Design Intelligence", url: "/design-intelligence" },
    { label: "Product Engineering", url: "/product-engineering" },
    { label: "AI Marketing", url: "/ai-marketing-growth" },
  ];

  const socialLinks = [
    { label: "X (Twitter)", url: "https://x.com/digixito", Icon: X },
    {
      label: "YouTube",
      url: "https://www.youtube.com/@digixito",
      Icon: YouTube,
    },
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
        pt: { xs: 7, md: 10 },
        pb: 0,
        position: "relative",
        zIndex: 3,
        backgroundColor: "#FFFFFF",
        color: "#111418",
        borderTop: "1px solid rgba(17, 20, 24, 0.08)",
        overflow: "hidden",
      }}
    >
      {/* Subtle Architectural Grid Pattern */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(17, 20, 24, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 20, 24, 0.04) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Top Row: Brand Icon + 4 Columns */}
        <Grid container spacing={{ xs: 4, md: 4 }} sx={{ mb: { xs: 7, md: 10 } }}>
          <Grid size={{ xs: 12, md: 2 }}>
            <Link href="/" style={{ display: "inline-block" }}>
              <Image
                src={logo_initial}
                alt="Digixito"
                width={180}
                height={72}
                style={{ width: "auto", height: "72px" }}
              />
            </Link>
          </Grid>

          <Grid size={{ xs: 6, sm: 3, md: 2.5 }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#6C757D",
                mb: 2.25,
              }}
            >
              Navigation
            </Typography>
            <Stack spacing={1.5}>
              {navigationLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.url}
                  style={{ textDecoration: "none" }}
                >
                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 15,
                      fontWeight: 500,
                      color: "#111418",
                      "&:hover": { color: BRAND_BLUE },
                    }}
                  >
                    {item.label}
                  </Typography>
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 3, md: 2.5 }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#6C757D",
                mb: 2.25,
              }}
            >
              Privacy
            </Typography>
            <Stack spacing={1.5}>
              {privacyLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.url}
                  style={{ textDecoration: "none" }}
                >
                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 15,
                      fontWeight: 500,
                      color: "#111418",
                      "&:hover": { color: BRAND_BLUE },
                    }}
                  >
                    {item.label}
                  </Typography>
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 3, md: 2.5 }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#6C757D",
                mb: 2.25,
              }}
            >
              Solutions
            </Typography>
            <Stack spacing={1.5}>
              {solutionLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.url}
                  style={{ textDecoration: "none" }}
                >
                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 15,
                      fontWeight: 500,
                      color: "#111418",
                      "&:hover": { color: BRAND_BLUE },
                    }}
                  >
                    {item.label}
                  </Typography>
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 3, md: 2.5 }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#6C757D",
                mb: 2.25,
              }}
            >
              Social
            </Typography>
            <Stack spacing={1.5}>
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 15,
                      fontWeight: 500,
                      color: "#111418",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.5,
                      "&:hover": { color: BRAND_BLUE },
                    }}
                  >
                    {item.label}
                    <ArrowOutward sx={{ fontSize: 14, color: "#6C757D" }} />
                  </Typography>
                </a>
              ))}
            </Stack>
          </Grid>
        </Grid>

        {/* Middle Row: Accent Square + Bio + Right Vertical Social Icons */}
        <Grid
          container
          alignItems="flex-end"
          justifyContent="space-between"
          spacing={3}
          sx={{ mb: { xs: 5, md: 7 } }}
        >
          <Grid size={{ xs: 12, sm: 2 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "4px",
                background:
                  "linear-gradient(135deg, #379EE0 0%, #5DA485 55%, #FFEF46 100%)",
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 8, md: 6 }}>
            <Typography
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: { xs: 14, md: 15 },
                lineHeight: 1.65,
                color: "#4A5568",
                maxWidth: 460,
              }}
            >
              At Digixito, we combine creative intelligence with AI-driven
              engineering to help ambitious brands launch, automate, and scale.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 2 }} sx={{ display: "flex", justifyContent: { sm: "flex-end" } }}>
            <Stack direction={{ xs: "row", sm: "column" }} spacing={1}>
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
                    color: "#6C757D",
                    "&:hover": { color: BRAND_BLUE },
                  }}
                >
                  <Icon sx={{ fontSize: 18 }} />
                </IconButton>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* Oversized Edge-to-Edge Gradient Wordmark */}
      <Box sx={{ width: "100%", overflow: "hidden", lineHeight: 0.78 }}>
        <Typography
          aria-hidden
          sx={{
            fontFamily: monument.style.fontFamily,
            fontSize: { xs: "17vw", md: "15.5vw" },
            fontWeight: 900,
            lineHeight: 0.78,
            letterSpacing: "-0.04em",
            textAlign: "center",
            userSelect: "none",
            background:
              "linear-gradient(90deg, #379EE0 0%, #2296A0 35%, #5DA485 65%, #379EE0 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            transform: "translateY(10%)",
          }}
        >
          DIGIXITO
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
