import { Box, Container, Grid, Typography } from "@mui/material";
import React from "react";
import Image from "next/image";
import { kessel, monument } from "@/utils/fonts";
import { COLORS } from "@/utils/enum";
import { SECURE_CONNECTED_CARD } from "@/utils/types";

const SecureConnectCard = ({
  backgroundImage,
  img,
  heading,
  description,
  isButton,
  darkMode = false,
}: SECURE_CONNECTED_CARD & { darkMode?: boolean }) => {
  if (!darkMode) {
    return (
      <Box>
        <Box
          sx={{
            backgroundImage: `url(${backgroundImage})`,
            height: { lg: "65vh", xs: "50vh" },
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Container maxWidth="lg">
            <Grid container>
              <Grid
                size={{ lg: 8, xs: 12 }}
                margin={"auto"}
                sx={{ textAlign: "center" }}
              >
                <Image src={img} alt="" width={50} data-aos="fade-up" />
                <Typography
                  data-aos="fade-up"
                  data-aos-delay={100}
                  sx={{
                    fontSize: 30,
                    fontFamily: monument.style.fontFamily,
                    color: isButton ? COLORS.WHITE : COLORS.BLACK,
                    lineHeight: "55px",
                    letterSpacing: "-0.92px",
                    fontWeight: 800,
                  }}
                >
                  {heading}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 16,
                    fontFamily: kessel.style.fontFamily,
                    color: isButton ? "#ffffff60" : "#00000060",
                  }}
                  data-aos="fade-up"
                  data-aos-delay={200}
                >
                  {description}
                </Typography>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Box>
    );
  }

  const accent = isButton ? "#379EE0" : COLORS.PRIMARY;

  return (
    <Box
      sx={{
        position: "relative",
        height: { lg: "56vh", xs: "44vh" },
        minHeight: 340,
        width: "100%",
        backgroundColor: isButton ? "#080D0E" : "#0B1011",
        borderTop: "1px solid rgba(55, 158, 224, 0.16)",
        borderBottom: "1px solid rgba(55, 158, 224, 0.16)",
        borderRight: {
          xs: "none",
          sm: isButton ? "1px solid rgba(55, 158, 224, 0.16)" : "none",
        },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        transition: "background-color 0.3s ease",
        "&:hover": {
          backgroundColor: isButton ? "#0B1314" : "#101614",
        },
      }}
    >
      {/* Preserved Circuit Connector Lines Matching Original Section */}
      {isButton ? (
        <>
          {/* Bottom-Left Bent Circuit Line */}
          <Box
            component="svg"
            viewBox="0 0 200 130"
            fill="none"
            sx={{
              position: "absolute",
              left: 0,
              bottom: 0,
              width: { xs: 130, md: 190 },
              height: { xs: 85, md: 124 },
              pointerEvents: "none",
            }}
          >
            <path
              d="M 0 130 L 22 40 Q 25 30 35 30 L 168 30"
              stroke="#379EE0"
              strokeWidth="2"
              strokeOpacity="0.65"
            />
            <circle cx="168" cy="30" r="5" fill="#379EE0" />
          </Box>

          {/* Center-Right Seam Bent Circuit Line */}
          <Box
            component="svg"
            viewBox="0 0 120 130"
            fill="none"
            sx={{
              position: "absolute",
              right: 0,
              top: "48%",
              width: { xs: 80, md: 115 },
              height: { xs: 90, md: 130 },
              pointerEvents: "none",
            }}
          >
            <path
              d="M 18 18 L 68 18 Q 78 18 81 28 L 120 130"
              stroke="#379EE0"
              strokeWidth="2"
              strokeOpacity="0.65"
            />
            <circle cx="18" cy="18" r="5" fill="#379EE0" />
          </Box>
        </>
      ) : (
        <>
          {/* Center-Left Seam Continuation Circuit Line */}
          <Box
            component="svg"
            viewBox="0 0 180 210"
            fill="none"
            sx={{
              position: "absolute",
              left: 0,
              top: "48%",
              width: { xs: 120, md: 170 },
              height: { xs: 150, md: 210 },
              pointerEvents: "none",
            }}
          >
            <path
              d="M 0 130 L 22 184 Q 26 194 36 194 L 152 194"
              stroke={COLORS.PRIMARY}
              strokeWidth="2"
              strokeOpacity="0.7"
            />
            <circle cx="152" cy="194" r="5" fill={COLORS.PRIMARY} />
          </Box>

          {/* Top-Right Bent Circuit Line */}
          <Box
            component="svg"
            viewBox="0 0 170 170"
            fill="none"
            sx={{
              position: "absolute",
              right: 0,
              top: 0,
              width: { xs: 120, md: 165 },
              height: { xs: 120, md: 165 },
              pointerEvents: "none",
            }}
          >
            <path
              d="M 22 140 L 84 140 Q 94 140 97 130 L 130 16 Q 133 6 143 6 L 170 6"
              stroke={COLORS.PRIMARY}
              strokeWidth="2"
              strokeOpacity="0.7"
            />
            <circle cx="22" cy="140" r="5" fill={COLORS.PRIMARY} />
          </Box>
        </>
      )}

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Grid container>
          <Grid
            size={{ lg: 9, xs: 12 }}
            margin={"auto"}
            sx={{ textAlign: "center" }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: "16px",
                backgroundColor: isButton
                  ? "rgba(55, 158, 224, 0.1)"
                  : "rgba(255, 239, 70, 0.1)",
                border: `1px solid ${accent}44`,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 2.5,
              }}
            >
              <Image src={img} alt="" width={34} />
            </Box>

            <Typography
              sx={{
                fontSize: { xs: 24, md: 30 },
                fontFamily: monument.style.fontFamily,
                color: COLORS.WHITE,
                lineHeight: 1.25,
                letterSpacing: "-0.02em",
                fontWeight: 800,
                mb: 1.5,
              }}
            >
              {heading}
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: 14.5, md: 16 },
                fontFamily: kessel.style.fontFamily,
                color: "#8D9AA6",
                lineHeight: 1.65,
                maxWidth: 460,
                mx: "auto",
              }}
            >
              {description}
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SecureConnectCard;
