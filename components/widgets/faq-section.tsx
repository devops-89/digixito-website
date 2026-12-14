"use client";

import { FAQ_DATA } from "@/assets/data/generic-array";
import { COLORS } from "@/utils/enum";
import { archivo, monument } from "@/utils/fonts";
import { Add } from "@mui/icons-material";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import { AnimatePresence, motion } from "motion/react";
import React, { useState } from "react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const FaqSection = ({ darkMode = false }: { darkMode?: boolean }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | false>(0);

  const bg = darkMode ? "#04080C" : COLORS.WHITE;
  const textPrimary = darkMode ? COLORS.WHITE : "#0B1219";
  const textMuted = darkMode ? "#9AA5B1" : "#5A6672";
  const hairline = darkMode
    ? "1px solid rgba(255, 255, 255, 0.14)"
    : "1px solid rgba(11, 18, 25, 0.12)";

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: bg,
        color: textPrimary,
        borderTop: hairline,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="flex-start">
          {/* Left Column: Stacked Heading */}
          <Grid size={{ xs: 12, md: 4.5 }}>
            <Typography
              component="h2"
              sx={{
                fontFamily: monument.style.fontFamily,
                fontSize: { xs: 30, sm: 38, md: 44 },
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: textPrimary,
              }}
            >
              Frequently
              <br />
              Asked
              <br />
              Questions
            </Typography>
          </Grid>

          {/* Right Column: Clean Hairline Accordion */}
          <Grid size={{ xs: 12, md: 7.5 }}>
            <Box sx={{ borderTop: hairline }}>
              {FAQ_DATA.map((item, idx) => {
                const isOpen = expandedIndex === idx;
                return (
                  <Box
                    key={idx}
                    sx={{
                      borderBottom: hairline,
                    }}
                  >
                    <Box
                      onClick={() => setExpandedIndex(isOpen ? false : idx)}
                      sx={{
                        py: { xs: 2.5, md: 3 },
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 3,
                        "&:hover .faq-q": {
                          opacity: 0.78,
                        },
                      }}
                    >
                      <Typography
                        className="faq-q"
                        sx={{
                          fontFamily: archivo.style.fontFamily,
                          fontSize: { xs: 17, sm: 19, md: 21 },
                          fontWeight: 500,
                          lineHeight: 1.35,
                          color: textPrimary,
                          transition: "opacity 0.2s ease",
                        }}
                      >
                        {item.question}
                      </Typography>

                      <Add
                        sx={{
                          fontSize: 22,
                          color: textPrimary,
                          flexShrink: 0,
                          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                          transition:
                            "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      />
                    </Box>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                          style={{ overflow: "hidden" }}
                        >
                          <Box sx={{ pb: 3, pr: { xs: 2, md: 5 } }}>
                            <Typography
                              sx={{
                                fontFamily: archivo.style.fontFamily,
                                fontSize: 15,
                                lineHeight: 1.7,
                                color: textMuted,
                              }}
                            >
                              {item.answer}
                            </Typography>
                          </Box>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Box>
                );
              })}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default FaqSection;
