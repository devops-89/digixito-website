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
import ScrollMorphParticles from "./components/ScrollMorphParticles";

const AboutLayout = () => {
  return (
    <Box
      sx={{
        position: "relative",
        backgroundColor: "#FAF9F6",
        color: "#141413",
        minHeight: "100vh",
      }}
    >
      <ScrollMorphParticles />
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <AboutHeroSection />
        <CreativelyStrategicSection />
        <BrandStorySection />
        <CompetitiveAdvantageSection />
        <FaqSection />
      </Box>
    </Box>
  );
};

export default AboutLayout;
