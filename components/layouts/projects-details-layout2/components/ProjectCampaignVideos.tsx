"use client";

import React, { useRef, useState } from "react";
import { Box, Container, Grid, IconButton, Stack, Typography } from "@mui/material";
import { PlayArrow } from "@mui/icons-material";

const SURFACE_LIGHT = "#F4F7FA";
const BRAND_BLUE = "#379EE0";
const HAIRLINE = "1px solid rgba(11, 18, 25, 0.12)";

const Mp4VideoPlayer = ({ src }: { src: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    videoRef.current?.play();
  };

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        controls={isPlaying}
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      {!isPlaying && (
        <Box
          onClick={handlePlay}
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(4, 8, 12, 0.28)",
            cursor: "pointer",
            zIndex: 2,
          }}
        >
          <IconButton
            aria-label="Play video"
            sx={{
              width: 68,
              height: 68,
              backgroundColor: BRAND_BLUE,
              color: "#FFFFFF",
              boxShadow: "0 8px 28px rgba(55, 158, 224, 0.45)",
              "&:hover": {
                backgroundColor: "#2989C8",
                transform: "scale(1.06)",
              },
              transition: "transform 0.2s ease, background-color 0.2s ease",
            }}
          >
            <PlayArrow sx={{ fontSize: 36 }} />
          </IconButton>
        </Box>
      )}
    </>
  );
};

interface ProjectCampaignVideosProps {
  videoEmbedUrls: string[];
  title: string;
}

const ProjectCampaignVideos = ({
  videoEmbedUrls,
  title,
}: ProjectCampaignVideosProps) => {
  if (videoEmbedUrls.length === 0) return null;

  return (
    <Box sx={{ py: { xs: 5, md: 8 }, borderTop: HAIRLINE }}>
      <Container maxWidth="lg">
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
            Campaign Films
          </Typography>
        </Stack>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {videoEmbedUrls.map((embedUrl, idx) => (
            <Grid
              key={embedUrl}
              size={{ xs: 12, md: videoEmbedUrls.length > 1 ? 6 : 12 }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  borderRadius: "12px",
                  overflow: "hidden",
                  backgroundColor: SURFACE_LIGHT,
                  border: HAIRLINE,
                }}
              >
                {embedUrl.endsWith(".mp4") ? (
                  <Mp4VideoPlayer src={embedUrl} />
                ) : (
                  <iframe
                    src={embedUrl}
                    title={`${title} video ${idx + 1}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  />
                )}
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ProjectCampaignVideos;
