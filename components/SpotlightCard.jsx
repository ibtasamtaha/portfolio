"use client";

import { useCallback } from "react";

export default function SpotlightCard({ children, className = "", as: Tag = "div", ...props }) {
  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <Tag
      onMouseMove={handleMouseMove}
      className={`spotlight-card rounded-2xl ${className}`}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
