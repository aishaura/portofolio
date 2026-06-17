"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useRef, useState, useEffect } from "react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltLimit?: number; // Maximum angle of tilt in degrees
}

export default function TiltCard({
  children,
  className = "",
  tiltLimit = 10,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Update card dimensions on mount/resize
  useEffect(() => {
    if (!cardRef.current) return;
    const handleResize = () => {
      if (cardRef.current) {
        setDimensions({
          width: cardRef.current.clientWidth,
          height: cardRef.current.clientHeight,
        });
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse coordinate relative to card center to rotation angles
  const rotateX = useTransform(
    y,
    [-dimensions.height / 2, dimensions.height / 2],
    [tiltLimit, -tiltLimit]
  );
  const rotateY = useTransform(
    x,
    [-dimensions.width / 2, dimensions.width / 2],
    [-tiltLimit, tiltLimit]
  );

  // Create smooth springs for rotations
  const springRotateX = useSpring(rotateX, { stiffness: 120, damping: 15 });
  const springRotateY = useSpring(rotateY, { stiffness: 120, damping: 15 });

  // Shine overlay position transformations
  const shineX = useTransform(
    x,
    [-dimensions.width / 2, dimensions.width / 2],
    ["-20%", "120%"]
  );
  const shineY = useTransform(
    y,
    [-dimensions.height / 2, dimensions.height / 2],
    ["-20%", "120%"]
  );
  const shineOpacity = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - dimensions.width / 2;
    const mouseY = e.clientY - rect.top - dimensions.height / 2;

    x.set(mouseX);
    y.set(mouseY);
    shineOpacity.set(1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    shineOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.05, y: -8, zIndex: 30 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative overflow-hidden rounded-2xl p-6 shadow-md backdrop-blur-md transition-shadow duration-300 border border-slate-200/80 bg-white/90 hover:border-sky-400/50 hover:shadow-sky-100/50 hover:shadow-lg ${className}`}
    >
      {/* Dynamic Shine Glow Overlay */}
      <motion.div
        className="pointer-events-none absolute h-[150%] w-[150%] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1)_0%,rgba(56,189,248,0)_60%)] filter blur-md"
        style={{
          x: shineX,
          y: shineY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: shineOpacity,
        }}
      />

      {/* Grid pattern highlight inside the card on hover */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Content wrapper with preserve-3d to allow nested elements to pop out if desired */}
      <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
}
