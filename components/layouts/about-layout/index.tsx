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
import BrandStorySection from "./BrandStorySection";
import CreativelyStrategicSection from "./CreativelyStrategicSection";
import TeamCommitmentSection from "./TeamCommitmentSection";
import CompetitiveAdvantageSection from "./CompetitiveAdvantageSection";

const AboutLayout = () => {
  return (
    <Box
      sx={{
        backgroundColor: COLORS.BLACK,
        color: COLORS.WHITE,
        minHeight: "100vh",
      }}
    >
      <AboutHeroSection />
      {/* <Ourvalues /> */}
      <BrandStorySection />
      <CreativelyStrategicSection />
      <TeamCommitmentSection />
      {/* <OurMission /> */}
      <ServiceSection />
      <FaqSection />
      {/* <SecureConnect darkMode /> */}
      <CompetitiveAdvantageSection />
    </Box>
  );
};

export default AboutLayout;
