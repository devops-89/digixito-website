import { Box, SxProps, Typography } from "@mui/material";
import React from "react";
import headingBanner from "@/homepage/heading-banner.png";
import { COLORS } from "@/utils/enum";
import { monument } from "@/utils/fonts";
const ImageHeading = ({ title, sx }: { title: string; sx?: SxProps }) => {
  return (
    <Box sx={{ display: "inline-block" }}>
      <Box
        sx={{
          px: { xs: 1, md: 1.5 },
          py: { xs: 0.25, md: 0.5 },
          ...sx,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minWidth: "fit-content",
        }}
      >
        <Typography
          sx={{
            fontSize: { lg: 32, md: 28, xs: 18 },
            fontFamily: monument.style.fontFamily,
            fontWeight: 700,
            textAlign: "center",
            whiteSpace: "nowrap",
            color: "#379EE0",
          }}
        >
          {title}
        </Typography>
      </Box>
    </Box>
  );
};

export default ImageHeading;
