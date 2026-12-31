"use client";

import { COLORS } from "@/utils/enum";
import { ArrowOutward } from "@mui/icons-material";
import { Box, Stack, Typography } from "@mui/material";
import React from "react";

const GroupCompaniesSticky = () => {
  return (
    <Stack
      spacing={0}
      sx={{
        position: "fixed",
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 1100,
        borderRadius: "10px 0 0 10px",
        overflow: "hidden",
      }}
    >
      {[
        {
          label: "Ecomguru",
          href: "https://theecomguru.com",
          bg: "#379EE0",
          color: "#FFFFFF",
        },
        {
          label: "Employvirtual",
          href: "https://www.employvirtual.com",
          bg: COLORS.PRIMARY,
          color: "#0B1219",
        },
      ].map((company) => (
        <Box
          key={company.label}
          component="a"
          href={company.href}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            px: 1.15,
            py: 2.25,
            backgroundColor: company.bg,
            color: company.color,
            textDecoration: "none",
            transition: "opacity 0.2s ease",
            "&:hover": {
              opacity: 0.9,
            },
          }}
        >
          <ArrowOutward sx={{ fontSize: 14 }} />
          <Typography
            sx={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.06em",
              whiteSpace: "nowrap",
            }}
          >
            {company.label}
          </Typography>
        </Box>
      ))}
    </Stack>
  );
};

export default GroupCompaniesSticky;
