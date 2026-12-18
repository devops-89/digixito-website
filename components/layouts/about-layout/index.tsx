"use client";
import { Box } from "@mui/material";
import React from "react";
import AboutHeroSection from "./about-hero-section";
import Ourvalues from "./our-values";
import OurMission from "./our-mission";
import ServiceSection from "../home-layout/service-section";
import FaqSection from "@/components/widgets/faq-section";
import SecureConnect from "@/components/widgets/secure-connect";
import { COLORS } from "@/utils/enum";

const AboutLayout = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#04080C",
        color: COLORS.WHITE,
        minHeight: "100vh",
      }}
    >
      <AboutHeroSection />
      <Ourvalues />
      <OurMission />
      <ServiceSection darkMode />
      <FaqSection darkMode />
      <SecureConnect darkMode />
    </Box>
  );
};

export default AboutLayout;
