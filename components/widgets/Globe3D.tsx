"use client";

import React, { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import * as THREE from "three";

interface Globe3DProps {
  size?: number;
}

const Globe3D = ({ size = 320 }: Globe3DProps) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 3.1;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(size, size);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Wireframe geodesic sphere
    const icoGeo = new THREE.IcosahedronGeometry(1.15, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(icoGeo, wireMat);
    group.add(wireMesh);

    // Yellow glowing vertex nodes
    const pointsMat = new THREE.PointsMaterial({
      color: 0xffef46,
      size: 0.045,
      transparent: true,
      opacity: 0.95,
    });
    const points = new THREE.Points(icoGeo, pointsMat);
    group.add(points);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      group.rotation.y += 0.004;
      group.rotation.x = 0.2;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      icoGeo.dispose();
      wireMat.dispose();
      pointsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [size]);

  return (
    <Box
      ref={mountRef}
      sx={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mx: "auto",
      }}
    />
  );
};

export default Globe3D;
