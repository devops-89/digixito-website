"use client";
import { COLORS } from "@/utils/enum";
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
import logo_initial from "@/logo/foote_logo.svg";
import {
  EmailOutlined,
  LinkedIn,
  LocationOnOutlined,
  X,
  YouTube,
} from "@mui/icons-material";
import { LINK_LIST_DATA, TERMS_PAGE_LINKS } from "@/assets/data/generic-array";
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

  const socialIcons = [
    { Icon: X, url: "https://x.com/digixito", label: "X" },
    { Icon: YouTube, url: "https://www.youtube.com/@digixito", label: "YouTube" },
    {
      Icon: LinkedIn,
      url: "https://www.linkedin.com/company/digixito/",
      label: "LinkedIn",
    },
  ];

  const columns = [
    LINK_LIST_DATA[0], // What we offer
    {
      heading: "Solutions",
      data: [
        { label: "Our Projects", url: "/our-projects" },
        { label: "Automation", url: "/automation" },
        { label: "Digital Marketing", url: "/digital-marketing" },
        { label: "Branding", url: "/branding" },
        { label: "Website Development", url: "/website-development" },
      ],
    },
    {
      heading: "Resources",
      data: [
        { label: "Case Studies", url: "/case-studies" },
        { label: "Blogs", url: "/blogs" },
      ],
    },
    {
      heading: "Company",
      data: [
        { label: "About Us", url: "/about-us" },
        { label: "Life At Digixito", url: "/careers/life-at-digixito" },
        { label: "Contact Us", url: "/contact-us" },
      ],
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        pt: { xs: 7, md: 9 },
        pb: { xs: 4, md: 5 },
        position: "relative",
        zIndex: 3,
        backgroundImage:
          'linear-gradient(180deg, rgba(16, 20, 26, 0.72) 0%, rgba(10, 13, 18, 0.85) 55%, rgba(4, 6, 9, 0.96) 100%), url("/images/banners/home_banner.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: COLORS.WHITE,
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <Container maxWidth="lg">
        {/* Centered Top Logo */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={1.25}
          sx={{ mb: { xs: 5, md: 7 } }}
        >
          <Image src={logo_initial} alt="Digixito" width={34} height={34} />
          <Typography
            sx={{
              fontFamily: monument.style.fontFamily,
              fontSize: { xs: 18, md: 20 },
              fontWeight: 800,
              letterSpacing: "0.04em",
              color: COLORS.WHITE,
            }}
          >
            DIGIXITO
          </Typography>
        </Stack>

        {/* 5-Column Grid */}
        <Grid container spacing={{ xs: 4, md: 4 }} sx={{ mb: { xs: 6, md: 8 } }}>
          {columns.map((col) => (
            <Grid key={col.heading} size={{ xs: 6, sm: 4, md: 2.3 }}>
              <Typography
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  fontSize: 15,
                  fontWeight: 700,
                  color: COLORS.WHITE,
                  mb: 2.25,
                }}
              >
                {col.heading}
              </Typography>
              <Stack spacing={1.25}>
                {col.data.map((item) => (
                  <Link
                    key={item.label}
                    href={item.url || "#"}
                    style={{ textDecoration: "none" }}
                  >
                    <Typography
                      sx={{
                        fontFamily: archivo.style.fontFamily,
                        fontSize: 13.5,
                        color: "rgba(255, 255, 255, 0.72)",
                        transition: "color 0.2s ease",
                        "&:hover": { color: BRAND_BLUE },
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}

          {/* Contact Us Column */}
          <Grid size={{ xs: 12, sm: 6, md: 2.8 }}>
            <Typography
              sx={{
                fontFamily: archivo.style.fontFamily,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.WHITE,
                mb: 2.25,
              }}
            >
              Contact Us
            </Typography>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1.25} alignItems="flex-start">
                <LocationOnOutlined
                  sx={{ fontSize: 19, color: "rgba(255, 255, 255, 0.8)", mt: 0.2 }}
                />
                <Typography
                  sx={{
                    fontFamily: archivo.style.fontFamily,
                    fontSize: 13.5,
                    lineHeight: 1.5,
                    color: "rgba(255, 255, 255, 0.72)",
                  }}
                >
                  Digixito Media Pvt. Ltd.
                  <br />
                  New Delhi, India
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.25} alignItems="center">
                <EmailOutlined
                  sx={{ fontSize: 18, color: "rgba(255, 255, 255, 0.8)" }}
                />
                <Link href="/contact-us" style={{ textDecoration: "none" }}>
                  <Typography
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      fontSize: 13.5,
                      color: "rgba(255, 255, 255, 0.72)",
                      "&:hover": { color: BRAND_BLUE },
                    }}
                  >
                    hello@digixito.com
                  </Typography>
                </Link>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        {/* Full-Width Light "Follow us" Bar */}
        <Box
          sx={{
            backgroundColor: "rgba(232, 235, 239, 0.92)",
            borderRadius: "10px",
            py: { xs: 2.25, md: 2.75 },
            px: 3,
            mb: { xs: 4, md: 5 },
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: 15,
              fontWeight: 700,
              color: "#111418",
              mb: 1.25,
            }}
          >
            Follow us
          </Typography>
          <Stack
            direction="row"
            spacing={{ xs: 2, sm: 3.5 }}
            justifyContent="center"
            alignItems="center"
          >
            {socialIcons.map(({ Icon, url, label }) => (
              <IconButton
                key={label}
                component="a"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                sx={{
                  color: "#111418",
                  p: 0.75,
                  transition: "transform 0.2s ease, color 0.2s ease",
                  "&:hover": {
                    color: BRAND_BLUE,
                    transform: "translateY(-2px)",
                    backgroundColor: "transparent",
                  },
                }}
              >
                <Icon sx={{ fontSize: 22 }} />
              </IconButton>
            ))}
          </Stack>
        </Box>

        {/* Bottom Copyright & Legal Links */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={2}
        >
          <Typography
            sx={{
              fontFamily: archivo.style.fontFamily,
              fontSize: 12.5,
              color: "rgba(255, 255, 255, 0.55)",
            }}
          >
            © {new Date().getFullYear()} All Rights Reserved
          </Typography>

          <Stack direction="row" spacing={3} alignItems="center" flexWrap="wrap">
            {TERMS_PAGE_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.url}
                style={{ textDecoration: "none" }}
              >
                <Typography
                  sx={{
                    fontFamily: archivo.style.fontFamily,
                    fontSize: 12.5,
                    color: "rgba(255, 255, 255, 0.68)",
                    transition: "color 0.2s ease",
                    "&:hover": { color: COLORS.WHITE },
                  }}
                >
                  {item.label}
                </Typography>
              </Link>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
