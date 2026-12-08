"use client";

import { SERVICES_TAB, SERVICES_TAB_DATA } from "@/assets/data/generic-array";
import SectionCard from "@/components/widgets/section-card";
import StarCard from "@/components/widgets/star-card";
import TabPanel from "@/components/widgets/tab-panel";
import bgImage from "@/homepage/best-service3.png";
import { COLORS, VARIANTS } from "@/utils/enum";
import { kessel, kessel_bold, monument } from "@/utils/fonts";
import { ArrowForward, ArrowOutward } from "@mui/icons-material";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { motion } from "motion/react";
import Link from "next/link";
import React, { useState } from "react";
import ArrowCard from "./components/arrow-card";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const CAPABILITY_META: Record<
  string,
  {
    color: string;
    glow: string;
    tagline: string;
    href: string;
  }
> = {
  "AI Transformation": {
    color: "#379EE0",
    glow: "rgba(55, 158, 224, 0.24)",
    tagline: "LLMs, predictive automation & intelligent workflows",
    href: "/ai-transformation",
  },
  "Business Transformation": {
    color: COLORS.PRIMARY,
    glow: "rgba(255, 239, 70, 0.2)",
    tagline: "Operating models rebuilt for measurable scale",
    href: "/business-transformation",
  },
  "Product Engineering": {
    color: "#379EE0",
    glow: "rgba(55, 158, 224, 0.24)",
    tagline: "Resilient cloud architectures & full-stack platforms",
    href: "/product-engineering",
  },
  "Design Intelligence": {
    color: COLORS.PRIMARY,
    glow: "rgba(255, 239, 70, 0.2)",
    tagline: "Adaptive UX systems engineered for conversion",
    href: "/design-intelligence",
  },
};

const SERVICES_MAP = {
  "AI Transformation": SERVICES_TAB_DATA.AI_TRANSFORMATION,
  "Business Transformation": SERVICES_TAB_DATA.BUSINESS_TRANSFORMATION,
  "Design Intelligence": SERVICES_TAB_DATA.Design_intelligence,
  "Product Engineering": SERVICES_TAB_DATA.Product_Engineering,
} as const;

const ServiceSection = ({ darkMode = false }: { darkMode?: boolean }) => {
  const [value, setValue] = useState(0);

  const selectedLabel = SERVICES_TAB[value]
    .label as keyof typeof SERVICES_MAP;
  const servicesData = SERVICES_MAP[selectedLabel];
  const activeMeta =
    CAPABILITY_META[selectedLabel] || CAPABILITY_META["AI Transformation"];

  const tabChangeHandler = (_e: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  if (!darkMode) {
    return (
      <Box
        sx={{
          backgroundColor: COLORS.WHITE,
          py: 10,
        }}
      >
        <SectionCard title="What we do" variant={VARIANTS.PRIMARY} />
        <Container maxWidth="lg">
          <Grid container spacing={5}>
            <Grid size={{ lg: 5, xs: 12, sm: 5 }}>
              <Stack direction={"row"} alignItems={"center"} spacing={2}>
                <Typography
                  component="h2"
                  variant="h2"
                  sx={{
                    fontSize: { lg: 35, xs: 25 },
                    fontFamily: monument.style.fontFamily,
                    color: COLORS.BLACK,
                  }}
                >
                  What We Do
                </Typography>
              </Stack>
              <Typography
                component="h3"
                sx={{
                  mt: 4,
                  fontFamily: kessel.style.fontFamily,
                  fontSize: 18,
                  fontWeight: 300,
                  color: COLORS.BLACK,
                }}
              >
                Build AI Powered business with Digixito, the all-in-one platform
              </Typography>
              <Box sx={{ width: "100%", mt: 3 }}>
                <Tabs
                  value={value}
                  orientation="vertical"
                  TabIndicatorProps={{ style: { display: "none" } }}
                  sx={{
                    width: "100%",
                    "& .MuiTab-root": {
                      minHeight: "auto",
                      padding: "18px 20px",
                      borderRadius: "50px",
                      backgroundColor: "#fff",
                      color: "#000",
                      textTransform: "none",
                      fontFamily: kessel.style.fontFamily,
                      fontSize: { lg: "18px", sm: "14px" },
                      fontWeight: 400,
                      justifyContent: "space-between",
                      alignItems: "center",
                      transition: "all 0.3s ease",
                      border: "1px solid #D7D7D7",
                      width: "100%",
                      mb: "20px",
                    },
                    "& .Mui-selected": {
                      color: "#fff !important",
                      backgroundColor: "#000",
                      border: "1px solid #000",
                      "& svg": {
                        color: "#fff",
                      },
                      "& .number": {
                        color: "#FFD84D",
                      },
                    },
                  }}
                  onChange={tabChangeHandler}
                >
                  {SERVICES_TAB.map((val, i) => (
                    <Tab
                      key={i}
                      label={
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            width: "100%",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                            }}
                          >
                            <Box
                              component="span"
                              className="number"
                              sx={{ fontWeight: 700 }}
                            >
                              0{i + 1}
                            </Box>
                            <Box component="span">{val.label}</Box>
                          </Box>
                          <ArrowForward
                            sx={{ fontSize: 22, color: "inherit" }}
                            className="arrow-icon"
                          />
                        </Box>
                      }
                    />
                  ))}
                </Tabs>
              </Box>
            </Grid>
            <Grid size={{ lg: 7, xs: 12, sm: 7 }}>
              {SERVICES_TAB.map((_val, i) => (
                <TabPanel value={value} index={i} key={i}>
                  {servicesData.map((item, idx) => (
                    <Grid container spacing={2} key={idx} alignItems="stretch">
                      <Grid size={{ lg: 6, xs: 12 }}>
                        <StarCard
                          backgroundImage={bgImage.src}
                          iconPosition="top"
                          heading={item.starCardData.normalHeading}
                          boldHeading={item.starCardData.boldHeading}
                          height={{ lg: "60vh", xs: "40vh" }}
                        />
                      </Grid>
                      <Grid size={{ lg: 6, xs: 12 }}>
                        <Stack alignItems="center" spacing={1} height="100%">
                          {item.data.map((card, cardIdx) => (
                            <ArrowCard
                              title={card.heading}
                              textColor={card.textColor}
                              backgroundColor={card.backgroundColor}
                              secondTitle={card.bottomTitle}
                              iconBgColor={card.iconBgColor}
                              iconColor={card.iconColor}
                              key={cardIdx}
                            />
                          ))}
                        </Stack>
                      </Grid>
                    </Grid>
                  ))}
                </TabPanel>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Box>
    );
  }

  const activeItem = servicesData[0];

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: "transparent",
        py: { xs: 7, md: 10 },
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "flex-end" }}
            justifyContent="space-between"
            spacing={3}
            sx={{ mb: { xs: 4.5, md: 6 } }}
          >
          <Box sx={{ maxWidth: 620 }}>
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
                CORE CAPABILITIES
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
              What We{" "}
              <Box component="span" sx={{ color: "#379EE0" }}>
                Do
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: 14.5, md: 15.5 },
                color: "#8D9AA6",
                fontFamily: kessel.style.fontFamily,
                mt: 1.25,
                lineHeight: 1.6,
              }}
            >
              Build an AI-powered business with Digixito — strategy,
              engineering, and design intelligence unified.
            </Typography>
          </Box>

          <Button
            component={Link}
            href={activeMeta.href}
            endIcon={<ArrowOutward sx={{ fontSize: 17 }} />}
            sx={{
              borderRadius: "999px",
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              color: COLORS.WHITE,
              border: `1px solid ${activeMeta.color}66`,
              fontFamily: kessel_bold.style.fontFamily,
              fontSize: 13,
              fontWeight: 700,
              textTransform: "none",
              px: 2.75,
              py: 1.15,
              flexShrink: 0,
              transition: "all 0.25s ease",
              "&:hover": {
                backgroundColor: `${activeMeta.color}18`,
                borderColor: activeMeta.color,
                transform: "translateY(-1px)",
              },
            }}
          >
            Explore {selectedLabel}
          </Button>
          </Stack>
        </motion.div>

        {/* Split Capability Selector & Frosted Showcase Stage */}
        <Grid container spacing={{ xs: 3, md: 3.5 }} alignItems="stretch">
          {/* Left: Interactive Capability Selector */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <Stack spacing={1.5} sx={{ height: "100%" }}>
              {SERVICES_TAB.map((tab, i) => {
                const isSelected = value === i;
                const meta =
                  CAPABILITY_META[tab.label] ||
                  CAPABILITY_META["AI Transformation"];
                const indexLabel = `0${i + 1}`;

                return (
                  <motion.div
                    key={tab.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: i * 0.07,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    style={{ display: "flex", flex: 1 }}
                  >
                    <Box
                      component="button"
                      type="button"
                      onClick={() => setValue(i)}
                      sx={{
                        width: "100%",
                        flex: 1,
                        textAlign: "left",
                        cursor: "pointer",
                        position: "relative",
                        borderRadius: "16px",
                        p: { xs: 2, sm: 2.25 },
                        outline: "none",
                        backgroundColor: isSelected
                          ? "rgba(11, 18, 17, 0.94)"
                          : "rgba(8, 13, 14, 0.72)",
                        backdropFilter: "blur(12px)",
                        border: isSelected
                          ? `1px solid ${meta.color}88`
                          : "1px solid rgba(55, 158, 224, 0.16)",
                        boxShadow: isSelected
                          ? `0 16px 36px -18px ${meta.glow}`
                          : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        transition:
                          "border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease",
                        "&:focus-visible": {
                          boxShadow: `0 0 0 2px ${meta.color}`,
                        },
                        "&:hover": {
                          borderColor: `${meta.color}66`,
                          backgroundColor: "rgba(11, 18, 17, 0.9)",
                        },
                      }}
                    >
                      {/* Gliding Active Left Indicator */}
                      {isSelected && (
                        <motion.div
                          layoutId="service-active-bar"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          style={{
                            position: "absolute",
                            left: 0,
                            top: "20%",
                            bottom: "20%",
                            width: "3px",
                            borderRadius: "0 4px 4px 0",
                            backgroundColor: meta.color,
                          }}
                        />
                      )}

                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={2}
                        sx={{ minWidth: 0 }}
                      >
                        <Box
                          sx={{
                            width: 38,
                            height: 38,
                            borderRadius: "10px",
                            backgroundColor: isSelected
                              ? `${meta.color}20`
                              : "rgba(255, 255, 255, 0.04)",
                            border: isSelected
                              ? `1px solid ${meta.color}55`
                              : "1px solid rgba(255, 255, 255, 0.08)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            transition: "all 0.25s ease",
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: 12.5,
                              fontWeight: 700,
                              fontFamily: "monospace",
                              color: isSelected
                                ? meta.color
                                : "rgba(255, 255, 255, 0.55)",
                            }}
                          >
                            {indexLabel}
                          </Typography>
                        </Box>

                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontSize: { xs: 16, sm: 17.5 },
                              fontWeight: 700,
                              fontFamily: kessel_bold.style.fontFamily,
                              color: isSelected
                                ? COLORS.WHITE
                                : "rgba(255, 255, 255, 0.82)",
                              lineHeight: 1.25,
                            }}
                          >
                            {tab.label}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: 12.5,
                              fontFamily: kessel.style.fontFamily,
                              color: "rgba(255, 255, 255, 0.5)",
                              mt: 0.35,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {meta.tagline}
                          </Typography>
                        </Box>
                      </Stack>

                      <ArrowForward
                        sx={{
                          fontSize: 19,
                          color: isSelected
                            ? meta.color
                            : "rgba(255, 255, 255, 0.35)",
                          transform: isSelected
                            ? "translateX(3px)"
                            : "translateX(0)",
                          transition: "all 0.25s ease",
                          flexShrink: 0,
                        }}
                      />
                    </Box>
                  </motion.div>
                );
              })}
            </Stack>
          </Grid>

          {/* Right: Live Capability Showcase Panel */}
          <Grid size={{ xs: 12, lg: 7 }}>
            {activeItem && (
              <motion.div
                key={selectedLabel}
                initial={{ opacity: 0.65, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                style={{ height: "100%" }}
              >
                <Stack spacing={2.25} sx={{ height: "100%" }}>
                  {/* Hero Statement Card */}
                  <Box
                    sx={{
                      position: "relative",
                      minHeight: { xs: 250, sm: 280 },
                      flex: 1,
                      borderRadius: "20px",
                      overflow: "hidden",
                      border: `1px solid ${activeMeta.color}44`,
                      backgroundColor: "#080D13",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      p: { xs: 2.5, sm: 3.5 },
                      transition: "border-color 0.3s ease",
                    }}
                  >
                    <motion.div
                      initial={{ scale: 1.07 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage: `url(${bgImage.src})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        opacity: 0.45,
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: "rgba(4, 8, 12, 0.42)",
                      }}
                    />

                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      style={{ position: "relative", zIndex: 2, alignSelf: "flex-start" }}
                    >
                      <Box
                        sx={{
                          px: 1.4,
                          py: 0.5,
                          borderRadius: "999px",
                          backgroundColor: "rgba(4, 8, 12, 0.72)",
                          border: `1px solid ${activeMeta.color}44`,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            color: activeMeta.color,
                            fontFamily: "monospace",
                            lineHeight: 1.2,
                          }}
                        >
                          0{value + 1} · {selectedLabel}
                        </Typography>
                      </Box>
                    </motion.div>

                    <Box
                      sx={{
                        position: "relative",
                        zIndex: 2,
                        maxWidth: 520,
                        overflow: "hidden",
                      }}
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.05,
                          ease: EASE_OUT_EXPO,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { xs: 22, sm: 26, md: 29 },
                            fontFamily: monument.style.fontFamily,
                            color: COLORS.WHITE,
                            lineHeight: 1.28,
                          }}
                        >
                          {activeItem.starCardData.normalHeading}{" "}
                          <Box
                            component="span"
                            sx={{ color: activeMeta.color }}
                          >
                            {activeItem.starCardData.boldHeading}
                          </Box>
                        </Typography>
                      </motion.div>
                    </Box>
                  </Box>

                  {/* Two-Column Editorial Insight Cards */}
                  <Grid container spacing={2.25}>
                    {activeItem.data.map((card, idx) => {
                      const targetHref =
                        idx === 0 ? "/about-us" : activeMeta.href;
                      const isSecond = idx === 1;

                      return (
                        <Grid key={idx} size={{ xs: 12, sm: 6 }} sx={{ display: "flex" }}>
                          <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.4,
                              delay: 0.08 + idx * 0.07,
                              ease: EASE_OUT_EXPO,
                            }}
                            style={{ display: "flex", width: "100%" }}
                          >
                            <Link
                              href={targetHref}
                              style={{
                                textDecoration: "none",
                                display: "flex",
                                width: "100%",
                              }}
                            >
                              <Box
                                sx={{
                                  width: "100%",
                                  p: { xs: 2.25, sm: 2.75 },
                                  borderRadius: "18px",
                                  backgroundColor: isSecond
                                    ? "rgba(14, 20, 18, 0.9)"
                                    : "rgba(8, 13, 14, 0.85)",
                                  border: isSecond
                                    ? `1px solid ${activeMeta.color}55`
                                    : "1px solid rgba(55, 158, 224, 0.16)",
                                  display: "flex",
                                  flexDirection: "column",
                                  justifyContent: "space-between",
                                  gap: 2.25,
                                  transition: "all 0.25s ease",
                                  "&:hover": {
                                    borderColor: activeMeta.color,
                                    transform: "translateY(-3px)",
                                    "& .insight-arrow": {
                                      color: activeMeta.color,
                                      transform: "translate(2px, -2px)",
                                    },
                                  },
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: { xs: 15.5, sm: 16.5 },
                                    fontWeight: 600,
                                    fontFamily: kessel.style.fontFamily,
                                    color: "rgba(255, 255, 255, 0.9)",
                                    lineHeight: 1.5,
                                  }}
                                >
                                  {card.heading}
                                </Typography>

                                <Stack
                                  direction="row"
                                  alignItems="center"
                                  justifyContent="space-between"
                                >
                                  <Typography
                                    sx={{
                                      fontSize: 12.5,
                                      fontWeight: 700,
                                      fontFamily: kessel_bold.style.fontFamily,
                                      color: isSecond
                                        ? activeMeta.color
                                        : "rgba(255, 255, 255, 0.68)",
                                    }}
                                  >
                                    {card.bottomTitle}
                                  </Typography>
                                  <ArrowOutward
                                    className="insight-arrow"
                                    sx={{
                                      fontSize: 16,
                                      color: isSecond
                                        ? activeMeta.color
                                        : "rgba(255, 255, 255, 0.5)",
                                      transition: "all 0.2s ease",
                                    }}
                                  />
                                </Stack>
                              </Box>
                            </Link>
                          </motion.div>
                        </Grid>
                      );
                    })}
                  </Grid>
                </Stack>
              </motion.div>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ServiceSection;
