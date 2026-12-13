"use client";
import { useFetchJson } from "@/components/hooks/useFetchData";
import FaqSection from "@/components/widgets/faq-section";
import SecureConnect from "@/components/widgets/secure-connect";
import SubFooter from "@/components/widgets/subfooter";
import { useHomepageData } from "@/store/useHomepageData";
import { COLORS } from "@/utils/enum";
import { Box, Stack, Typography, useMediaQuery } from "@mui/material";
import { ArrowOutward } from "@mui/icons-material";
import Aos from "aos";
import { useEffect } from "react";
import BestService from "./best-services";
import HeroSection3 from "./components/HeroSection3";
import HeroSection4 from "./components/HeroSection4";
import HowitWorks from "./how-it-works";
import OurProjects from "./Our-Projects";
import RobinProjectsShowcase from "@/components/widgets/RobinProjectsShowcase";
import ServiceSection from "./service-section";
const HomeLayouts = () => {
  const phone = useMediaQuery("(max-width:600px)");

  const { pageData, setPageData, cleanPageData } = useHomepageData();
  const { data, error, loading } = useFetchJson("/locale/homepage.json");

  useEffect(() => {
    if (data) {
      setPageData(data);
    }
  }, [setPageData, data]);

  useEffect(() => {
    Aos.init({ duration: 1000, mirror: true });
  }, []);

  return (
    <Box
      sx={{
        backgroundColor: "#04080C",
        color: COLORS.WHITE,
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* <SimpleHeroSection /> */}
      {/* <HeroSection3 /> */}
      <HeroSection4 />

      <Box sx={{ position: "relative", zIndex: 3 }}>
        <BestService darkMode />
        <ServiceSection darkMode />
        <HowitWorks />
        {/* <BestWorks /> */}
        {/* <OurProjects darkMode /> */}
        <RobinProjectsShowcase />
        <FaqSection darkMode />
        <SecureConnect darkMode={false} />
        {/* <SubFooter /> */}
      </Box>

      {/* Sticky Right-Side Vertical Edge Tabs */}
      <Stack
        spacing={0}
        sx={{
          position: "fixed",
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 1100,
          borderRadius: "10px 0 0 10px",
          overflow: "hidden",
        }}
      >
        {[
          {
            label: "Ecomguru",
            href: "https://thecomguru.com",
            bg: "#379EE0",
            color: "#FFFFFF",
          },
          {
            label: "Employvirtual",
            href: "https://www.employvirtual.com",
            bg: COLORS.PRIMARY,
            color: "#0B1219",
          },
        ].map((company) => (
          <Box
            key={company.label}
            component="a"
            href={company.href}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              px: 1.15,
              py: 2.25,
              backgroundColor: company.bg,
              color: company.color,
              textDecoration: "none",
              transition: "opacity 0.2s ease",
              "&:hover": {
                opacity: 0.9,
              },
            }}
          >
            <ArrowOutward sx={{ fontSize: 14 }} />
            <Typography
              sx={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
              }}
            >
              {company.label}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default HomeLayouts;
