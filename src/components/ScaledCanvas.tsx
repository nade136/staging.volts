"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type ScaledCanvasProps = {
  designWidth?: number; // The width your desktop composition is designed for (px)
  minScale?: number; // Lower bound to prevent too small visuals
  children: React.ReactNode;
  className?: string; // Optional extra classes for outer wrapper
};

/**
 * ScaledCanvas keeps the desktop layout exactly the same and scales it uniformly
 * across viewports using a transform scale. It also adjusts the outer wrapper
 * height so content is never clipped.
 */
export default function ScaledCanvas({
  designWidth = 1070,
  minScale = 0.5,
  children,
  className = "",
}: ScaledCanvasProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [vw, setVw] = useState<number>(typeof window !== "undefined" ? window.innerWidth : designWidth);

  // Track viewport width
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scale = useMemo(() => {
    const s = Math.min(1, vw / designWidth);
    return Math.max(minScale, s);
  }, [vw, designWidth, minScale]);

  // Adjust the outer wrapper height to the scaled inner height to avoid clipping
  useEffect(() => {
    if (!outerRef.current || !innerRef.current) return;
    const ro = new ResizeObserver(() => {
      const h = innerRef.current?.getBoundingClientRect().height ?? 0;
      // When scaled, getBoundingClientRect includes the scale; but we want the
      // unscaled height to multiply by scale, so measure offsetHeight instead
      const unscaledH = innerRef.current?.offsetHeight ?? h;
      outerRef.current!.style.height = `${unscaledH * scale}px`;
    });
    ro.observe(innerRef.current);
    return () => ro.disconnect();
  }, [scale]);

  return (
    <div ref={outerRef} className={`w-full flex justify-center ${className}`}>
      <div
        ref={innerRef}
        style={{ transform: `scale(${scale})`, transformOrigin: "top center", width: designWidth }}
      >
        {children}
      </div>
    </div>
  );
}
