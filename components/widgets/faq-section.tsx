"use client";

import { FAQ_DATA } from "@/assets/data/generic-array";
import { COLORS } from "@/utils/enum";
import { archivo, kessel, kessel_bold, monument } from "@/utils/fonts";
import { Add, ArrowOutward, HelpOutline } from "@mui/icons-material";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import React, { useState } from "react";
import FaqQuestionCard from "./common/faq-question-card";

const FAQ_ACCENTS = ["#379EE0", COLORS.PRIMARY, "#379EE0", COLORS.PRIMARY];
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const FaqSection = ({ darkMode = false }: { darkMode?: boolean }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | false>(0);

  if (!darkMode) {
    return (
      <Box
        sx={{
          pt: 10,
          height: { lg: "90vh", xs: "100%" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={2}>
            <Grid size={{ lg: 6, xs: 12, sm: 6 }}>
              <Typography
                component="h2"
                sx={{
                  fontSize: { lg: 38, xs: 25, sm: 30 },
                  fontFamily: monument.style.fontFamily,
                  textTransform: "capitalize",
                  color: COLORS.BLACK,
                }}
                data-aos="fade-up"
              >
                Frequently Asked Questions
              </Typography>

              <Typography
                component="h3"
                sx={{
                  fontFamily: kessel.style.fontFamily,
                  fontSize: 18,
                  mt: 4,
                  color: COLORS.BLACK,
                }}
                data-aos="fade-up"
              >
                Still you have any questions? Contact our Team via
                info@digixito.com
              </Typography>

              <Stack
                direction={"row"}
                alignItems={"center"}
                justifyContent={"flex-start"}
                spacing={4}
                sx={{ mt: 5 }}
                data-aos="fade-up"
              >
                <Link href="/contact-us" style={{ textDecoration: "none" }}>
                  <Button
                    sx={{
                      fontFamily: archivo.style.fontFamily,
                      borderRadius: "50px",
                      border: "1px solid #010205",
                      padding: "17px",
                      width: "176px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      textTransform: "capitalize",
                      fontSize: 16,
                      color: COLORS.BLACK,
                    }}
                  >
                    Contact Us
                  </Button>
                </Link>
              </Stack>
            </Grid>

            <Grid size={{ lg: 6, xs: 12, sm: 6 }}>
              <FaqQuestionCard data={FAQ_DATA} darkMode={false} />
            </Grid>
          </Grid>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: "transparent",
        py: { xs: 8, md: 11 },
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        {/* Animated Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        >
          <Box sx={{ mb: { xs: 4.5, md: 6 } }}>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: 28, sm: 36, md: 42 },
                fontFamily: monument.style.fontFamily,
                textTransform: "capitalize",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: COLORS.WHITE,
              }}
            >
              Frequently Asked{" "}
              <Box component="span" sx={{ color: "#379EE0" }}>
                Questions
              </Box>
            </Typography>
          </Box>
        </motion.div>

        {/* Animated Accordion Stack */}
        <Box
          sx={{
            borderTop: "1px solid rgba(55, 158, 224, 0.16)",
          }}
        >
          {FAQ_DATA.map((item, i) => {
            const accent = FAQ_ACCENTS[i % FAQ_ACCENTS.length];
            const isExpanded = expandedIndex === i;
            const indexLabel = String(i + 1).padStart(2, "0");

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.08,
                  ease: EASE_OUT_EXPO,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    borderBottom: "1px solid rgba(55, 158, 224, 0.16)",
                  }}
                >
                  {/* Animated Active Bottom Accent Sweep */}
                  <motion.div
                    initial={false}
                    animate={{ scaleX: isExpanded ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: -1,
                      height: "1.5px",
                      backgroundColor: accent,
                      transformOrigin: "left center",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Clickable Question Row */}
                  <Box
                    component="button"
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedIndex(isExpanded ? false : i)}
                    sx={{
                      width: "100%",
                      textAlign: "left",
                      backgroundColor: "transparent",
                      border: "none",
                      px: 0,
                      py: { xs: 2.25, md: 2.75 },
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                      "&:hover .faq-question-text": {
                        color: accent,
                        transform: "translateX(6px)",
                      },
                    }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={{ xs: 1.5, md: 2.25 }}
                      sx={{ minWidth: 0 }}
                    >
                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: isExpanded
                            ? accent
                            : "rgba(255, 255, 255, 0.4)",
                          fontFamily: "monospace",
                          flexShrink: 0,
                          transition: "color 0.25s ease",
                        }}
                      >
                        {indexLabel}
                      </Typography>

                      <motion.div
                        animate={{
                          scale: isExpanded ? 1.08 : 1,
                          rotate: isExpanded ? 12 : 0,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 20,
                        }}
                        style={{ flexShrink: 0 }}
                      >
                        <Box
                          sx={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            border: `1px solid ${accent}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <HelpOutline sx={{ fontSize: 15, color: accent }} />
                        </Box>
                      </motion.div>

                      <Typography
                        component="h3"
                        className="faq-question-text"
                        sx={{
                          fontFamily: kessel_bold.style.fontFamily,
                          fontSize: { xs: 16.5, md: 19 },
                          fontWeight: 700,
                          color: isExpanded
                            ? COLORS.WHITE
                            : "rgba(255, 255, 255, 0.88)",
                          lineHeight: 1.38,
                          transition:
                            "color 0.25s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      >
                        {item.question}
                      </Typography>
                    </Stack>

                    {/* Rotating + to × Toggle Icon */}
                    <motion.div
                      animate={{ rotate: isExpanded ? 45 : 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 22,
                      }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          border: isExpanded
                            ? `1px solid ${accent}`
                            : "1px solid rgba(255, 255, 255, 0.16)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: isExpanded
                            ? accent
                            : "rgba(255, 255, 255, 0.72)",
                          transition: "border-color 0.25s ease, color 0.25s ease",
                        }}
                      >
                        <Add sx={{ fontSize: 18 }} />
                      </Box>
                    </motion.div>
                  </Box>

                  {/* Smooth Height & Content Reveal */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key={`faq-body-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
                        style={{ overflow: "hidden" }}
                      >
                        <motion.div
                          initial={{ y: -8 }}
                          animate={{ y: 0 }}
                          exit={{ y: -6 }}
                          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                        >
                          <Box
                            sx={{
                              pb: { xs: 2.5, md: 3 },
                              pl: { xs: 0, sm: "68px" },
                              pr: { xs: 0, md: 6 },
                            }}
                          >
                            <Typography
                              sx={{
                                fontFamily: kessel.style.fontFamily,
                                fontSize: { xs: 14.5, md: 15.5 },
                                color: "#8D9AA6",
                                lineHeight: 1.7,
                                maxWidth: 820,
                              }}
                            >
                              {item.answer}
                            </Typography>
                          </Box>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Box>
              </motion.div>
            );
          })}
        </Box>

        {/* Bottom Contact Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT_EXPO }}
        >
          <Box sx={{ mt: { xs: 4, md: 5 } }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "flex-start", sm: "center" }}
              justifyContent="space-between"
              spacing={2.5}
            >
              <Typography
                component="h3"
                sx={{
                  fontFamily: kessel.style.fontFamily,
                  fontSize: { xs: 15, md: 16.5 },
                  color: "rgba(255, 255, 255, 0.72)",
                }}
              >
                Still you have any questions? Contact our Team via
                info@digixito.com
              </Typography>

              <Button
                component={Link}
                href="/contact-us"
                endIcon={<ArrowOutward sx={{ fontSize: 16 }} />}
                sx={{
                  fontFamily: archivo.style.fontFamily,
                  borderRadius: "999px",
                  border: `1px solid ${COLORS.PRIMARY}`,
                  backgroundColor: "rgba(255, 239, 70, 0.08)",
                  px: 3.25,
                  py: 1.25,
                  fontWeight: 700,
                  textTransform: "capitalize",
                  fontSize: 14.5,
                  color: COLORS.PRIMARY,
                  flexShrink: 0,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    backgroundColor: "rgba(255, 239, 70, 0.16)",
                    borderColor: COLORS.PRIMARY,
                    transform: "translateY(-1px)",
                  },
                }}
              >
                Contact Us
              </Button>
            </Stack>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default FaqSection;
