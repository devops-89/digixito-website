"use client";

import React, { useState } from "react";
import "./Folder.css";

interface FolderProps {
  color?: string;
  size?: number;
  items?: React.ReactNode[];
  className?: string;
  isOpen?: boolean;
  onToggle?: (nextOpen: boolean) => void;
}

const darkenColor = (hex: string, percent: number): string => {
  let color = hex.startsWith("#") ? hex.slice(1) : hex;
  if (color.length === 3) {
    color = color
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const num = parseInt(color, 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;
  r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))));
  g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))));
  b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))));
  return (
    "#" +
    ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()
  );
};

export const Folder: React.FC<FolderProps> = ({
  color = "#FFEF46",
  size = 1,
  items = [],
  className = "",
  isOpen,
  onToggle,
}) => {
  const paperCount = items.length > 3 ? 4 : 3;
  const papers = items.slice(0, paperCount);
  while (papers.length < paperCount) {
    papers.push(null);
  }

  const [internalOpen, setInternalOpen] = useState(false);
  const open = isOpen !== undefined ? isOpen : internalOpen;

  const [paperOffsets, setPaperOffsets] = useState<{ x: number; y: number }[]>(
    Array.from({ length: paperCount }, () => ({ x: 0, y: 0 }))
  );

  const folderBackColor = darkenColor(color, 0.12);
  const paper1 = darkenColor("#ffffff", 0.1);
  const paper2 = darkenColor("#ffffff", 0.05);
  const paper3 = "#ffffff";

  const handleClick = () => {
    const next = !open;
    if (isOpen === undefined) {
      setInternalOpen(next);
    }
    onToggle?.(next);
    if (open) {
      setPaperOffsets(
        Array.from({ length: paperCount }, () => ({ x: 0, y: 0 }))
      );
    }
  };

  const handlePaperMouseMove = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number
  ) => {
    if (!open) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const offsetX = (e.clientX - centerX) * 0.15;
    const offsetY = (e.clientY - centerY) * 0.15;
    setPaperOffsets((prev) => {
      const next = [...prev];
      next[index] = { x: offsetX, y: offsetY };
      return next;
    });
  };

  const handlePaperMouseLeave = (index: number) => {
    setPaperOffsets((prev) => {
      const next = [...prev];
      next[index] = { x: 0, y: 0 };
      return next;
    });
  };

  const folderStyle = {
    "--folder-color": color,
    "--folder-back-color": folderBackColor,
    "--paper-1": paper1,
    "--paper-2": paper2,
    "--paper-3": paper3,
  } as React.CSSProperties;

  return (
    <div
      style={{
        transform: `scale(${size})`,
        transformOrigin: "center bottom",
        display: "inline-block",
      }}
      className={className}
    >
      <div
        className={`rb-folder-wrapper`}
        style={folderStyle}
      >
        <div
          className={`rb-folder ${paperCount === 4 ? "papers-4" : ""} ${open ? "open" : ""}`}
          onClick={handleClick}
        >
          <div className="rb-folder__back">
            {papers.map((item, i) => (
              <div
                key={i}
                className={`rb-paper paper-${i + 1}`}
                onMouseMove={(e) => handlePaperMouseMove(e, i)}
                onMouseLeave={() => handlePaperMouseLeave(i)}
                style={
                  open
                    ? ({
                        marginLeft: `${paperOffsets[i]?.x ?? 0}px`,
                        marginTop: `${paperOffsets[i]?.y ?? 0}px`,
                      } as React.CSSProperties)
                    : undefined
                }
              >
                {item}
              </div>
            ))}
            <div className="rb-folder__front" />
            <div className="rb-folder__front right" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Folder;
