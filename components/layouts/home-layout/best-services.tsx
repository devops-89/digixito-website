"use client";

import StarCard from "@/components/widgets/star-card";
import bgImage1 from "@/homepage/best-service1.png";
import bgImage2 from "@/homepage/best-service2.png";
import { COLORS } from "@/utils/enum";
import { kessel, kessel_bold, monument } from "@/utils/fonts";
import { ArrowOutward } from "@mui/icons-material";
import {
  Box,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import React, { useRef } from "react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

interface Tilt3DCardProps {
  imageSrc: string;
  badgeText: string;
  accentColor: string;
  borderColor: string;
  hoverBorderColor: string;
  enterDelay?: number;
  initialRotateY?: number;
  children: React.ReactNode;
}

const Tilt3DCard = ({
  imageSrc,
  badgeText,
  accentColor,
  borderColor,
  hoverBorderColor,
  enterDelay = 0,
  initialRotateY = -6,
  children,
}: Tilt3DCardProps) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 22,
  });

  // Opposite inner parallax shift for depth inside the card window
  const imgX = useSpring(useTransform(rawX, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 24,
  });
  const imgY = useSpring(useTransform(rawY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(px);
    rawY.set(py);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 36,
        rotateX: 12,
        rotateY: initialRotateY,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: enterDelay,
        ease: EASE_OUT_EXPO,
      }}
      style={{
        perspective: 1100,
        width: "100%",
        display: "flex",
      }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          width: "100%",
          display: "flex",
        }}
      >
        <Box
          sx={{
            width: "100%",
            borderRadius: "20px",
            overflow: "hidden",
            border: `1px solid ${borderColor}`,
            backgroundColor: "#080D13",
            display: "flex",
            flexDirection: "column",
            transformStyle: "preserve-3d",
            transition: "border-color 0.3s ease, box-shadow 0.3s ease",
            boxShadow: "0 20px 44px -22px rgba(0, 0, 0, 0.85)",
            "&:hover": {
              borderColor: hoverBorderColor,
              boxShadow: "0 28px 60px -20px rgba(0, 0, 0, 0.95)",
              "& .edge-link-arrow": {
                transform: "translate(2px, -2px)",
              },
            },
          }}
        >
          {/* Image Window with Inner 3D Parallax */}
          <Box
            sx={{
              position: "relative",
              height: { xs: 230, sm: 270, md: 310 },
              overflow: "hidden",
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              style={{
                x: imgX,
                y: imgY,
                scale: 1.08,
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${imageSrc})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <Box
              sx={{
                position: "relative",
                zIndex: 2,
                p: 2.25,
                transform: "translateZ(34px)",
              }}
            >
              <Box
                sx={{
                  display: "inline-block",
                  px: 1.4,
                  py: 0.55,
                  borderRadius: "999px",
                  backgroundColor: "rgba(4, 8, 12, 0.78)",
                  border: `1px solid ${accentColor}66`,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: accentColor,
                    fontFamily: "monospace",
                    lineHeight: 1.2,
                  }}
                >
                  {badgeText}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Elevated Foreground Content Panel */}
          <Box
            sx={{
              p: { xs: 2.25, md: 3 },
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(55, 158, 224, 0.12)",
              transform: "translateZ(20px)",
            }}
          >
            {children}
          </Box>
        </Box>
      </motion.div>
    </motion.div>
  );
};

const BestService = ({ darkMode = false }: { darkMode?: boolean }) => {
  if (!darkMode) {
    return (
      <Box
        sx={{
          backgroundColor: COLORS.WHITE,
          py: { lg: 10, xs: 5 },
        }}
      >
        <Container>
          <Grid container spacing={3}>
            <Grid size={{ lg: 6, xs: 12, sm: 6 }}>
              <Typography
                component="h2"
                variant="h2"
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: { lg: 28, xs: 22 },
                  fontWeight: 400,
                  lineHeight: { lg: "42px", xs: "30px" },
                  color: COLORS.BLACK,
                }}
              >
                Driving Conversions with our Creative Edge
              </Typography>
              <Divider
                sx={{
                  borderColor: COLORS.BLACK,
                  width: "90%",
                }}
              />
            </Grid>
            <Grid size={{ lg: 6, xs: 12, sm: 6 }}>
              <Typography
                sx={{
                  fontSize: 19,
                  fontWeight: 500,
                  lineHeight: "30px",
                  fontFamily: kessel.style.fontFamily,
                  textAlign: "justify",
                  color: COLORS.BLACK,
                }}
              >
                Our passionate &amp; strategic team builds stronger businesses
                in a digital-first era. With our deep understanding of the
                ever-evolving online landscape, we stay at the forefront of
                industry trends and technologies.
              </Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mt: 5 }} spacing={5}>
            <Grid size={{ lg: 7.5, xs: 12, sm: 12 }} data-aos="fade-up">
              <StarCard
                backgroundImage={bgImage1.src}
                iconPosition="top"
                height={{ xs: "40vh", lg: "60vh", sm: "20vh" }}
              />
            </Grid>
            <Grid size={{ lg: 4.5, xs: 12, sm: 12 }} data-aos="fade-down">
              <StarCard
                heading="Genesis to"
                boldHeading="Greatest Creation."
                backgroundImage={bgImage2.src}
                iconPosition="bottom"
                height={{ xs: "40vh", lg: "60vh", sm: "20vh" }}
              />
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
        py: { xs: 7, md: 10 },
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        >
          <Grid
            container
            spacing={{ xs: 3, md: 5 }}
            alignItems="flex-end"
            sx={{ mb: { xs: 4.5, md: 6 } }}
          >
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.25}
                sx={{ mb: 1.5 }}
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
                  CREATIVE EDGE &amp; STRATEGY
                </Typography>
              </Stack>

              <Typography
                component="h2"
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: { xs: 28, sm: 34, md: 40 },
                  fontWeight: 400,
                  lineHeight: 1.18,
                  letterSpacing: "-0.02em",
                  color: COLORS.WHITE,
                }}
              >
                Driving Conversions with our{" "}
                <Box component="span" sx={{ color: "#379EE0" }}>
                  Creative Edge
                </Box>
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  borderLeft: "2px solid rgba(55, 158, 224, 0.45)",
                  pl: { xs: 2, md: 3 },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: 15, md: 16.5 },
                    fontWeight: 400,
                    lineHeight: 1.7,
                    fontFamily: kessel.style.fontFamily,
                    color: "#8D9AA6",
                  }}
                >
                  Our passionate &amp; strategic team builds stronger businesses
                  in a digital-first era. With our deep understanding of the
                  ever-evolving online landscape, we stay at the forefront of
                  industry trends and technologies.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </motion.div>

        {/* Asymmetric 3D Tilt Visual Cards */}
        <Grid container spacing={{ xs: 2.5, md: 3.5 }} alignItems="stretch">
          {/* Left Primary 3D Visual Card */}
          <Grid size={{ xs: 12, md: 7 }} sx={{ display: "flex" }}>
            <Tilt3DCard
              imageSrc={bgImage1.src}
              badgeText="01 · DIGITAL ECOSYSTEM"
              accentColor="#379EE0"
              borderColor="rgba(55, 158, 224, 0.18)"
              hoverBorderColor="rgba(55, 158, 224, 0.6)"
              enterDelay={0}
              initialRotateY={-6}
            >
              <Box sx={{ my: "auto" }}>
                <Typography
                  sx={{
                    fontSize: { xs: 18, md: 20 },
                    fontWeight: 700,
                    color: COLORS.WHITE,
                    fontFamily: kessel_bold.style.fontFamily,
                    lineHeight: 1.3,
                    mb: 0.75,
                  }}
                >
                  Strategy, intelligence &amp; execution unified.
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13.5,
                    color: "#8D9AA6",
                    fontFamily: kessel.style.fontFamily,
                    lineHeight: 1.5,
                  }}
                >
                  Engineered to turn creative precision into measurable pipeline
                  and conversion lift.
                </Typography>
              </Box>
            </Tilt3DCard>
          </Grid>

          {/* Right Accent 3D Visual Card */}
          <Grid size={{ xs: 12, md: 5 }} sx={{ display: "flex" }}>
            <Tilt3DCard
              imageSrc={bgImage2.src}
              badgeText="02 · END-TO-END CRAFT"
              accentColor={COLORS.PRIMARY}
              borderColor="rgba(255, 239, 70, 0.22)"
              hoverBorderColor="rgba(255, 239, 70, 0.62)"
              enterDelay={0.14}
              initialRotateY={6}
            >
              <Typography
                sx={{
                  fontSize: { xs: 20, md: 23 },
                  fontWeight: 400,
                  fontFamily: monument.style.fontFamily,
                  color: COLORS.WHITE,
                  lineHeight: 1.25,
                  mb: 1.5,
                }}
              >
                Genesis to{" "}
                <Box component="span" sx={{ color: COLORS.PRIMARY }}>
                  Greatest Creation.
                </Box>
              </Typography>

              <Link href="/about-us" style={{ textDecoration: "none" }}>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={0.85}
                  sx={{
                    display: "inline-flex",
                    color: "#379EE0",
                    fontFamily: kessel_bold.style.fontFamily,
                    fontSize: 13.5,
                    fontWeight: 700,
                  }}
                >
                  <Box component="span">Discover How We Build</Box>
                  <ArrowOutward
                    className="edge-link-arrow"
                    sx={{
                      fontSize: 16,
                      transition: "transform 0.2s ease",
                    }}
                  />
                </Stack>
              </Link>
            </Tilt3DCard>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default BestService;
