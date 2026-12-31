"use client";

import React from "react";
import { Box, Grid, Stack, Typography } from "@mui/material";
import { CheckCircleOutline } from "@mui/icons-material";
import { COLORS } from "@/utils/enum";
import { kessel, kessel_bold, monument } from "@/utils/fonts";

const TEXT_DARK = "#0B1219";
const TEXT_MUTED = "#5A6672";
const BRAND_BLUE = "#379EE0";
const BRAND_YELLOW = COLORS.PRIMARY;
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.12)";

const Eyebrow = ({ label }: { label: string }) => (
  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
    <Box
      sx={{
        width: 7,
        height: 7,
        borderRadius: "50%",
        backgroundColor: BRAND_BLUE,
        flexShrink: 0,
      }}
    />
    <Typography
      sx={{
        fontSize: 11.5,
        fontWeight: 700,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: BRAND_BLUE,
        fontFamily: "monospace",
      }}
    >
      {label}
    </Typography>
  </Stack>
);

interface ProjectStrategicResultsProps {
  strategyBlock: any;
  featuresBlock: any;
  resultBlock: any;
  conclusionBlock: any;
}

const ProjectStrategicResults = ({
  strategyBlock,
  featuresBlock,
  resultBlock,
  conclusionBlock,
}: ProjectStrategicResultsProps) => {
  const items = strategyBlock?.details?.data ?? featuresBlock?.data ?? [];
  const hasStrategy = items.length > 0;

  return (
    <>
      {hasStrategy && (
        <Box sx={{ mb: { xs: 7, md: 10 }, pt: 4, borderTop: HAIRLINE }}>
          <Grid container spacing={{ xs: 3, md: 6 }} sx={{ mb: 5 }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Eyebrow label="EXECUTION" />
              <Typography
                component="h2"
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: { xs: 28, md: 38 },
                  lineHeight: 1.05,
                  textTransform: "uppercase",
                  color: TEXT_DARK,
                }}
              >
                {strategyBlock?.details?.heading ||
                  featuresBlock?.heading ||
                  "Strategic Pillars"}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={2}>
                {items.map((item: any, idx: number) => (
                  <Stack
                    key={idx}
                    direction="row"
                    alignItems="flex-start"
                    spacing={1.5}
                    sx={{ pb: 1.75, borderBottom: HAIRLINE }}
                  >
                    <CheckCircleOutline
                      sx={{
                        fontSize: 20,
                        color: BRAND_YELLOW,
                        mt: 0.25,
                        flexShrink: 0,
                      }}
                    />
                    <Box>
                      {item.primary && (
                        <Typography
                          sx={{
                            fontFamily: kessel_bold.style.fontFamily,
                            fontSize: 16,
                            fontWeight: 700,
                            color: TEXT_DARK,
                            mb: 0.35,
                          }}
                        >
                          {item.primary}
                        </Typography>
                      )}
                      {item.secondary && (
                        <Typography
                          sx={{
                            fontFamily: kessel.style.fontFamily,
                            fontSize: 14.5,
                            lineHeight: 1.6,
                            color: TEXT_MUTED,
                          }}
                        >
                          {item.secondary}
                        </Typography>
                      )}
                    </Box>
                  </Stack>
                ))}

                {strategyBlock?.details?.endDescription && (
                  <Typography
                    sx={{
                      fontFamily: kessel.style.fontFamily,
                      fontSize: 15,
                      lineHeight: 1.65,
                      color: TEXT_MUTED,
                      pt: 1,
                    }}
                  >
                    {strategyBlock.details.endDescription}
                  </Typography>
                )}
              </Stack>
            </Grid>
          </Grid>
        </Box>
      )}

      {(resultBlock || conclusionBlock) && (
        <Box sx={{ mb: { xs: 4, md: 6 }, pt: 4, borderTop: HAIRLINE }}>
          <Grid container spacing={{ xs: 3, md: 6 }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Eyebrow label="THE FINAL RESULT" />
              <Typography
                component="h2"
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: { xs: 28, md: 38 },
                  lineHeight: 1.05,
                  textTransform: "uppercase",
                  color: TEXT_DARK,
                }}
              >
                Impact &amp; Outcome
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={2}>
                {[
                  ...(resultBlock?.description ?? []),
                  ...(conclusionBlock?.description ?? []),
                ].map((p: string, idx: number) => (
                  <Typography
                    key={idx}
                    sx={{
                      fontFamily: kessel.style.fontFamily,
                      fontSize: { xs: 15.5, md: 16.5 },
                      lineHeight: 1.7,
                      color: TEXT_MUTED,
                    }}
                  >
                    {p}
                  </Typography>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>
      )}
    </>
  );
};

export default ProjectStrategicResults;
