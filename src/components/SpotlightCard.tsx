"use client";

import React, { MouseEvent, ReactNode, useRef } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function SpotlightCard({
  children,
  className = "",
  style = {},
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      className={`card spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      style={{
        height: "100%",
        ...style,
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Inner card border glow overlay */}
      <div className="spotlight-glow" />
      <div 
        className="spotlight-content" 
        style={{ 
          position: "relative", 
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          height: "100%",
          width: "100%",
          justifyContent: "space-between"
        }}
      >
        {children}
      </div>
    </div>
  );
}
