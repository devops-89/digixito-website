"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import * as THREE from "three";
import { OLD_PROJECTS_DATA } from "@/utils/constant";
import { COLORS } from "@/utils/enum";
import { kessel, kessel_bold, monument } from "@/utils/fonts";

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uBend;
  uniform float uCurveZ;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Normalized coordinates [-1, 1] across the subdivided plane
    float nx = (uv.x - 0.5) * 2.0;
    float ny = (uv.y - 0.5) * 2.0;

    // Signature robin-noguier.com curved horizontal edges (subtle upward bow)
    pos.y += (1.0 - nx * nx) * uBend;

    // Subtle cylindrical barrel depth across X and Y
    pos.z += (1.0 - nx * nx) * uCurveZ;
    pos.z -= ny * ny * (uCurveZ * 0.35);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uHasTexture;
  uniform float uActive;
  uniform vec3 uBgColor;
  uniform float uAspect;
  uniform float uRadius;

  float roundedBoxSDF(vec2 centerPos, vec2 size, float radius) {
    return length(max(abs(centerPos) - size + radius, 0.0)) - radius;
  }

  void main() {
    // Rounded corners SDF in aspect-corrected space
    vec2 halfSize = vec2(0.5 * uAspect, 0.5);
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    float dist = roundedBoxSDF(p, halfSize, uRadius);
    float edgeAlpha = 1.0 - smoothstep(-0.004, 0.004, dist);
    if (edgeAlpha <= 0.01) discard;

    vec3 texColor = uHasTexture > 0.5
      ? texture2D(uTexture, vUv).rgb
      : vec3(0.08, 0.11, 0.12);

    // Desaturate & blend neighbor (top/bottom) cards toward the dark canvas
    float luma = dot(texColor, vec3(0.299, 0.587, 0.114));
    vec3 mono = vec3(luma * 0.72);
    vec3 neighborTint = mix(mono, uBgColor, 0.55);

    vec3 finalColor = mix(neighborTint, texColor, uActive);
    float finalAlpha = edgeAlpha * mix(0.45, 1.0, uActive);

    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`;

function resolveSrc(
  asset: string | { src: string } | undefined
): string | null {
  if (!asset) return null;
  return typeof asset === "string" ? asset : asset.src || null;
}

const RobinProjectsShowcase = () => {
  const projects = useMemo(
    () => OLD_PROJECTS_DATA.filter((p) => Boolean(p.slug)),
    []
  );

  const total = projects.length;
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const targetIndexRef = useRef(0);
  const smoothIndexRef = useRef(0);
  const activeIndexRef = useRef(0);
  const pointerNormRef = useRef({ x: 0, y: 0 });

  const scrollToProject = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      const el = sectionRef.current;
      if (!el || total <= 1) return;

      const rect = el.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetY = sectionTop + (clamped / (total - 1)) * scrollable;

      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [total]
  );

  // Sync scroll position inside the sticky runway -> targetIndexRef
  useEffect(() => {
    const updateFromScroll = () => {
      const el = sectionRef.current;
      if (!el || total <= 1) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      targetIndexRef.current = progress * (total - 1);
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [total]);

  // Three.js Curved 3D Card Stack Renderer (Desktop)
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0, 9.2);

    const cardWidth = 4.35;
    const cardHeight = 2.68; // ~1.62:1 aspect ratio matching robin-noguier.com
    const cardAspect = cardWidth / cardHeight;
    const geometry = new THREE.PlaneGeometry(cardWidth, cardHeight, 32, 32);
    const bgVec = new THREE.Color("#FFFFFF");

    const loader = new THREE.TextureLoader();
    const textures: (THREE.Texture | null)[] = [];

    const meshes = projects.map((proj) => {
      const imgSrc = resolveSrc(proj.details?.heroImage || proj.img);
      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTexture: { value: null },
          uHasTexture: { value: 0 },
          uActive: { value: 0 },
          uBgColor: { value: bgVec },
          uAspect: { value: cardAspect },
          uRadius: { value: 0.032 },
          uBend: { value: 0.14 },
          uCurveZ: { value: 0.22 },
        },
      });

      if (imgSrc) {
        loader.load(imgSrc, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          textures.push(tex);
          material.uniforms.uTexture.value = tex;
          material.uniforms.uHasTexture.value = 1;
        });
      }

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      return mesh;
    });

    const handleResize = () => {
      if (!renderer || !host) return;
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerNormRef.current = { x: nx, y: ny };
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let rafId = 0;

    const animate = () => {
      const target = targetIndexRef.current;
      const prevSmooth = smoothIndexRef.current;
      const nextSmooth = prevSmooth + (target - prevSmooth) * 0.11;
      smoothIndexRef.current = nextSmooth;

      const rounded = Math.max(0, Math.min(total - 1, Math.round(nextSmooth)));
      if (rounded !== activeIndexRef.current) {
        activeIndexRef.current = rounded;
        if (window.innerWidth >= 900) {
          setActiveIndex(rounded);
        }
      }

      const vw = Math.max(1, host.clientWidth);
      const isDesktop = vw >= 900;

      // Project visible viewport bounds at z=0 to place stack cleanly on right half
      const vHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const vWidth = vHeight * camera.aspect;
      const baseRightX = isDesktop ? vWidth * 0.2 : 0;
      const verticalSpacing = vHeight * 0.56;

      const px = pointerNormRef.current.x;
      const py = pointerNormRef.current.y;

      for (let i = 0; i < meshes.length; i++) {
        const mesh = meshes[i];
        const mat = mesh.material as THREE.ShaderMaterial;
        const offset = i - nextSmooth; // -1 = top neighbor, 0 = active center, +1 = bottom neighbor
        const absOffset = Math.abs(offset);

        // Only render the 3-card window (+ smooth transition buffer)
        if (absOffset > 2.2) {
          mesh.visible = false;
          continue;
        }
        mesh.visible = true;

        // Curved vertical arc path: top card shifts slightly further right, center sits at ~48% X
        const arcX = offset * offset * 0.34 - offset * 0.22;
        mesh.position.x = baseRightX + arcX + (isDesktop ? px * 0.06 : 0);
        mesh.position.y = -offset * verticalSpacing + (isDesktop ? -py * 0.04 : 0);
        mesh.position.z = -absOffset * 0.72;

        // Perspective foreshortening: right edge closer/taller (negative Y rotation) + subtle Z tilt
        mesh.rotation.y = -0.34 + offset * 0.08 + px * 0.04;
        mesh.rotation.z = 0.045 - offset * 0.065;
        mesh.rotation.x = offset * 0.14 - py * 0.03;

        const scaleFactor = isDesktop
          ? Math.max(0.76, 1.0 - absOffset * 0.12)
          : 0.72;
        mesh.scale.setScalar(scaleFactor);

        // Smooth active blend: 1.0 when centered, 0.0 for neighbors
        const activeFactor = Math.max(0, 1 - absOffset * 1.15);
        mat.uniforms.uActive.value = activeFactor * activeFactor * (3 - 2 * activeFactor);
      }

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      textures.forEach((t) => t?.dispose());
      meshes.forEach((m) => (m.material as THREE.Material).dispose());
      geometry.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [projects, total]);

  const activeProject = projects[activeIndex] ?? projects[0];
  if (!activeProject) return null;

  const accent = activeIndex % 2 === 0 ? "#379EE0" : COLORS.PRIMARY;
  const previewImg = resolveSrc(
    activeProject.details?.images?.[0] ||
      activeProject.details?.shootImages?.[0] ||
      activeProject.details?.heroImage ||
      activeProject.img
  );
  const mobileHeroImg = resolveSrc(
    activeProject.details?.heroImage || activeProject.img
  );

  return (
    <Box
      ref={sectionRef}
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        // Scroll runway on desktop so normal scrolling steps cleanly through all projects
        height: { xs: "auto", md: `${100 + Math.max(1, total - 1) * 44}vh` },
        backgroundColor: "#000000",
        borderBottom: "1px solid rgba(55, 158, 224, 0.18)",
      }}
    >
      {/* Sticky Full-Viewport Stage */}
      <Box
        sx={{
          position: { xs: "relative", md: "sticky" },
          top: 0,
          height: { xs: "auto", md: "100vh" },
          minHeight: { xs: "auto", md: "100vh" },
          width: "100%",
          overflow: "hidden",
          backgroundColor: "#000000",
          display: "flex",
          alignItems: "center",
          py: { xs: 4, md: 0 },
        }}
      >
        {/* 1. BACK TITLE LAYER (Solid Fill — sits BEHIND the WebGL 3D card stack) */}
        <Box
          aria-hidden
          sx={{
            display: { xs: "none", md: "flex" },
            position: "absolute",
            inset: 0,
            alignItems: "center",
            pointerEvents: "none",
            zIndex: 2,
            px: { md: "6.25%" },
          }}
        >
          <Box sx={{ transform: "translateY(-12vh)" }}>
            <motion.div
              key={`back-${activeProject.slug}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <Typography
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: "clamp(58px, 7.6vw, 124px)",
                  fontWeight: 500,
                  lineHeight: 0.98,
                  letterSpacing: "-0.025em",
                  color: accent,
                  whiteSpace: "nowrap",
                  userSelect: "none",
                }}
              >
                {activeProject.projectName}
              </Typography>
            </motion.div>
          </Box>
        </Box>

        {/* 3. WEBGL 3D CURVED CARD STACK CANVAS (Desktop, zIndex 4 — straddles Back & Front H1) */}
        <Box
          ref={canvasHostRef}
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            inset: 0,
            zIndex: 4,
            pointerEvents: "none",
          }}
        />

        {/* Desktop Click Targets for Top/Bottom Peeking Cards & Active Center Card */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            right: "6%",
            top: 0,
            bottom: 0,
            width: "44%",
            zIndex: 7,
          }}
        >
          {activeIndex > 0 && (
            <Box
              onClick={() => scrollToProject(activeIndex - 1)}
              title="Previous project"
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "24%",
                cursor: "pointer",
              }}
            />
          )}
          <Link
            href={`/projects/${activeProject.slug}`}
            aria-label={`Open ${activeProject.projectName} case study`}
            style={{
              position: "absolute",
              top: "25%",
              left: 0,
              right: 0,
              height: "50%",
              display: "block",
            }}
          />
          {activeIndex < total - 1 && (
            <Box
              onClick={() => scrollToProject(activeIndex + 1)}
              title="Next project"
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "24%",
                cursor: "pointer",
              }}
            />
          )}
        </Box>

        {/* 4. FRONT TITLE LAYER (Transparent Fill + 2px Stroke — sits ABOVE the WebGL 3D cards) */}
        <Box
          aria-hidden
          sx={{
            display: { xs: "none", md: "flex" },
            position: "absolute",
            inset: 0,
            alignItems: "center",
            pointerEvents: "none",
            zIndex: 6,
            px: { md: "6.25%" },
          }}
        >
          <Box sx={{ transform: "translateY(-12vh)" }}>
            <motion.div
              key={`front-${activeProject.slug}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <Typography
                sx={{
                  fontFamily: monument.style.fontFamily,
                  fontSize: "clamp(58px, 7.6vw, 124px)",
                  fontWeight: 500,
                  lineHeight: 0.98,
                  letterSpacing: "-0.025em",
                  color: "transparent",
                  WebkitTextStroke: `2px ${accent}`,
                  whiteSpace: "nowrap",
                  userSelect: "none",
                }}
              >
                {activeProject.projectName}
              </Typography>
            </motion.div>
          </Box>
        </Box>

        {/* 5. DOM UI OVERLAY: Left Column Description, CTA & Bottom Preview Box */}
        <Box
          sx={{
            position: "relative",
            zIndex: 9,
            width: "100%",
            px: { xs: 2.5, sm: 4, md: "6.25%" },
            pointerEvents: "none",
          }}
        >
          {/* Top Section Label */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{
              mb: { xs: 3, md: 0 },
              position: { md: "fixed" },
              display: { xs: "flex", md: "none" },
            }}
          >
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#ffffff",
                fontFamily: "monospace",
              }}
            >
              {activeProject.department}
            </Typography>
          </Stack>

          {/* Mobile Card Showcase (Swiper-style Touch Drag + Slide Transition on Mobile) */}
          <Box sx={{ display: { xs: "block", md: "none" }, mb: 3, pointerEvents: "auto" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.slug || activeIndex}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -45 || info.velocity.x < -300) {
                    setActiveIndex((prev) => (prev + 1) % total);
                  } else if (info.offset.x > 45 || info.velocity.x > 300) {
                    setActiveIndex((prev) => (prev - 1 + total) % total);
                  }
                }}
                initial={{ opacity: 0, x: 48, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -48, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                style={{ touchAction: "pan-y", cursor: "grab" }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1.618 / 1",
                    borderRadius: "14px",
                    overflow: "hidden",
                    border: `1px solid ${accent}55`,
                    backgroundColor: "#F4F7FA",
                  }}
                >
                  {mobileHeroImg && (
                    <Image
                      src={mobileHeroImg}
                      alt={activeProject.projectName}
                      fill
                      sizes="92vw"
                      style={{ objectFit: "cover" }}
                    />
                  )}
                </Box>

                <Typography
                  component="h2"
                  sx={{
                    mt: 2.5,
                    fontFamily: monument.style.fontFamily,
                    fontSize: 34,
                    lineHeight: 1.05,
                    color: accent,
                  }}
                >
                  {activeProject.projectName}
                </Typography>
              </motion.div>
            </AnimatePresence>
          </Box>

          {/* Left Showcase Info (Description + CTA) */}
          <Box
            sx={{
              maxWidth: { xs: "100%", md: "42%" },
              mt: { xs: 1, md: "14vh" },
              pointerEvents: "auto",
            }}
          >
            <Typography
              sx={{
                display: { xs: "none", md: "block" },
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255, 255, 255, 0.68)",
                fontFamily: "monospace",
                mb: 1.5,
              }}
            >
              {activeProject.department}
            </Typography>

            <motion.div
              key={`desc-${activeProject.slug}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <Typography
                sx={{
                  fontFamily: kessel.style.fontFamily,
                  fontSize: { xs: 15, md: 17 },
                  lineHeight: 1.65,
                  color: "rgba(255, 255, 255, 0.88)",
                  maxWidth: 480,
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  mb: 3,
                }}
              >
                {activeProject.description}
              </Typography>
            </motion.div>

            <Link
              href={`/projects/${activeProject.slug}`}
              style={{ textDecoration: "none", display: "inline-flex" }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.25}
                sx={{
                  color: COLORS.WHITE,
                  fontFamily: kessel_bold.style.fontFamily,
                  fontSize: { xs: 13.5, md: 15 },
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  "&:hover .robin-arrow": {
                    transform: "translateX(5px)",
                  },
                }}
              >
                <Box component="span">OPEN CASE STUDY</Box>
                <ArrowForward
                  className="robin-arrow"
                  sx={{
                    fontSize: 18,
                    color: accent,
                    transition: "transform 0.2s ease-in-out",
                  }}
                />
              </Stack>
            </Link>

            {/* Mobile Prev/Next + All Projects Bar */}
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ display: { xs: "flex", md: "none" }, mt: 3 }}
            >
              <Box
                component="button"
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                sx={{
                  px: 1.75,
                  py: 0.75,
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  backgroundColor: "transparent",
                  color: COLORS.WHITE,
                  fontSize: 12,
                  fontFamily: "monospace",
                  opacity: activeIndex === 0 ? 0.35 : 1,
                  cursor: activeIndex === 0 ? "default" : "pointer",
                }}
              >
                PREV
              </Box>
              <Box
                component="button"
                type="button"
                disabled={activeIndex === total - 1}
                onClick={() =>
                  setActiveIndex((i) => Math.min(total - 1, i + 1))
                }
                sx={{
                  px: 1.75,
                  py: 0.75,
                  borderRadius: "999px",
                  border: `1px solid ${accent}`,
                  backgroundColor: "transparent",
                  color: accent,
                  fontSize: 12,
                  fontFamily: "monospace",
                  opacity: activeIndex === total - 1 ? 0.35 : 1,
                  cursor: activeIndex === total - 1 ? "default" : "pointer",
                }}
              >
                NEXT
              </Box>
            </Stack>
          </Box>
        </Box>

        {/* Bottom-Left Preview Box (4px solid accent border matching robin-noguier.com) */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            left: "6.25%",
            bottom: 32,
            zIndex: 10,
            pointerEvents: "auto",
          }}
        >
          <Link
            href={`/projects/${activeProject.slug}`}
            style={{ textDecoration: "none", display: "block" }}
          >
            <Box
              sx={{
                position: "relative",
                width: 224,
                height: 128,
                border: `4px solid ${accent}`,
                borderRadius: "6px",
                overflow: "hidden",
                backgroundColor: "#F4F7FA",
                transition: "border-color 0.3s ease, transform 0.25s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                },
              }}
            >
              {previewImg && (
                <Image
                  src={previewImg}
                  alt={`${activeProject.projectName} preview`}
                  fill
                  sizes="224px"
                  style={{ objectFit: "cover" }}
                />
              )}
            </Box>
          </Link>
        </Box>
      </Box>
    </Box>
  );
};

export default RobinProjectsShowcase;
