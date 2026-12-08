import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { PROJECT_CARD_DATA_PROPS } from "@/utils/types";
import { kessel } from "@/utils/fonts";
import { COLORS } from "@/utils/enum";

const ProjectCard3 = ({
  slug,
  projectName,
  details,
  img,
}: PROJECT_CARD_DATA_PROPS) => {
  const imageSrc = details?.heroImage || img;

  return (
    <Link
      href={`/projects/${slug}`}
      style={{
        textDecoration: "none",
        display: "block",
        width: "100%",
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 11",
          borderRadius: "14px",
          overflow: "hidden",
          backgroundColor: "#111111",
          cursor: "pointer",
          "&:hover .project-card3-bg": {
            filter: "blur(18px) brightness(0.82)",
            transform: "scale(1.12)",
          },
          "&:hover .project-card3-inset": {
            opacity: 1,
            transform: "translate(-50%, -50%) scale(1)",
          },
        }}
      >
        {/* Base Image (blurs & scales on hover) */}
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={projectName}
            fill
            sizes="(max-width: 900px) 100vw, 33vw"
            className="project-card3-bg"
            style={{
              objectFit: "cover",
              transition:
                "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), filter 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        )}

        {/* Sharp Centered Inset Image Revealed on Hover */}
        {imageSrc && (
          <Box
            className="project-card3-inset"
            sx={{
              position: "absolute",
              top: "48%",
              left: "50%",
              width: "68%",
              height: "68%",
              transform: "translate(-50%, -50%) scale(0.92)",
              opacity: 0,
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 18px 40px rgba(0, 0, 0, 0.45)",
              zIndex: 2,
              pointerEvents: "none",
              transition:
                "opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <Image
              src={imageSrc}
              alt={`${projectName} preview`}
              fill
              sizes="(max-width: 900px) 70vw, 24vw"
              style={{ objectFit: "cover" }}
            />
          </Box>
        )}

        {/* Bottom-Left Project Title */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            backgroundColor: "rgba(0, 0, 0, 0.14)",
            display: "flex",
            alignItems: "flex-end",
            p: { xs: 2, md: 2.5 },
          }}
        >
          <Typography
            component="h3"
            sx={{
              fontFamily: kessel.style.fontFamily,
              fontSize: { xs: 18, md: 20 },
              fontWeight: 500,
              color: COLORS.WHITE,
              lineHeight: 1.2,
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.65)",
            }}
          >
            {projectName}
          </Typography>
        </Box>
      </Box>
    </Link>
  );
};

export default ProjectCard3;
