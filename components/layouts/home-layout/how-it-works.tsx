import { WORK_CARD_DATA } from "@/assets/data/generic-array";
import ImageHeading from "@/components/widgets/image-heading";
import SectionCard from "@/components/widgets/section-card";
import borderDown from "@/homepage/primary-rotatable-border-down.png";
import borderTop from "@/homepage/primary-rotatable-border.png";
import star from "@/icons/white-star.png";
import { COLORS, VARIANTS } from "@/utils/enum";
import { kessel, monument } from "@/utils/fonts";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";
import WorkCard from "./components/work-card";
import WorkCard2 from "./components/WorkCard2";
import WorkParallaxCards from "./components/WorkParallaxCards";

const HowitWorks = () => {
  return (
    <Box sx={{ position: "relative" }}>
      <Image
        src={borderTop}
        alt=""
        style={{
          width: "100%",
          position: "absolute",
          top: -20,
          zIndex: 0,
          height: 50,
          
        }}
      />

      <SectionCard title="How it works" variant={VARIANTS.DARK} />

      <Box
        sx={{
          backgroundColor: "transparent",
          width: "100%",
          position: "relative",
          zIndex: 1,
          pt: 10,
          pb: 6,
        }}
      >
        <Container maxWidth="lg">
          <Image src={star} alt="" className="rotator spin" />

          <Stack
            direction={{ lg: "row", xs: "column", sm: "row" }}
            alignItems={{ lg: "center", xs: "flex-start" }}
            spacing={2}
            justifyContent={{ lg: "center", xs: "flex-start" }}
          >
            <Typography
              component="h2"
              sx={{
                textAlign: "center",
                color: COLORS.WHITE,
                fontSize: { lg: 40, xs: 30 },
                fontFamily: monument.style.fontFamily,
              }}
            >
              why choose
            </Typography>

            <ImageHeading title="Digixito." />
          </Stack>

          <Typography
            component="h3"
            sx={{
              color: COLORS.GRAY_90,
              fontSize: 18,
              fontFamily: kessel.style.fontFamily,
              lineHeight: "24px",
              letterSpacing: "-0.114px",
              mt: 3,
            }}
          >
            We make sure your audience finds you everywhere from Google search
            results to the platforms they scroll every day.
          </Typography>
        </Container>

        {/* Full-Width Single-Card-at-a-Time Parallax Stacking Showcase */}
        <WorkParallaxCards data={WORK_CARD_DATA} />

        <Container maxWidth="lg">
          <Box sx={{ textAlign: "end", mt: 4 }}>
            <Image src={star} alt="" className="rotator spin" />
          </Box>
        </Container>
      </Box>

      <Image
        src={borderDown}
        alt=""
        style={{
          width: "100%",
          position: "absolute",
          bottom: -20,
          zIndex: 0,
          height: 50,
        }}
      />
    </Box>
  );
};

export default HowitWorks;