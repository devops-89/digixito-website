import React from "react";
import { Box, Typography } from "@mui/material";
import { COLORS } from "@/utils/enum";
import { kessel, kessel_bold } from "@/utils/fonts";
import { WORK_CARD_PROPS } from "@/utils/types";

const WorkCard2 = ({ number, title, description }: WORK_CARD_PROPS) => {
  return (
    <Box
      sx={{
        boxSizing: "border-box",
        height: "100%",
        width: "100%",
        backgroundColor: "rgba(8, 13, 18, 0.85)",
        border: "1px solid rgba(90, 175, 200, 0.14)",
        borderRadius: "16px",
        p: { xs: 3, sm: 3.5, lg: 4.5 },
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        transition: "all 0.3s ease",
        "&:hover": {
          borderColor: "rgba(75, 188, 230, 0.45)",
          backgroundColor: "rgba(11, 18, 25, 0.95)",
          transform: "translateY(-3px)",
          boxShadow: "0 14px 32px rgba(0, 0, 0, 0.4)",
        },
      }}
    >
      {/* Number Index (01, 02, 03, 04) */}
      {number && (
        <Typography
          sx={{
            fontSize: 12.5,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "#4A98B0",
            fontFamily: "monospace",
            mb: 1.5,
          }}
        >
          {number}
        </Typography>
      )}

      {/* Card Title */}
      <Typography
        component="h4"
        sx={{
          color: COLORS.WHITE,
          fontFamily: kessel_bold.style.fontFamily,
          fontSize: { xs: 20, sm: 22, lg: 24 },
          fontWeight: 700,
          lineHeight: 1.3,
          letterSpacing: "-0.015em",
          textTransform: "capitalize",
          mb: 1.75,
        }}
      >
        {title}
      </Typography>

      {/* Card Description */}
      <Typography
        sx={{
          color: "rgba(255, 255, 255, 0.65)",
          fontFamily: kessel.style.fontFamily,
          fontSize: { xs: 14.5, md: 15.5 },
          lineHeight: 1.7,
          letterSpacing: "0.005em",
        }}
      >
        {description}
      </Typography>
    </Box>
  );
};

export default WorkCard2;
