"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function BackgroundGlow() {
  const [mounted, setMounted] = useState(false);

  // Mouse tracking values for the interactive background spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs to ensure lag-free, butter-smooth 60fps tracking
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-gradient-to-br from-[#f0f9ff] via-[#e6f4fe] to-[#d0ecfc] pointer-events-none print:hidden">
      {/* 1. Interactive Mouse-Following Spotlight */}
      <motion.div
        className="absolute h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,rgba(14,165,233,0.06)_45%,transparent_70%)] filter blur-3xl"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* 2. Floating Aurora / Mesh Gradient Circles (Faster and more dynamic) */}
      <motion.div
        className="absolute left-[5%] top-[10%] h-[400px] w-[400px] rounded-full bg-sky-300/35 blur-[120px] md:h-[600px] md:w-[600px]"
        animate={{
          x: [0, 150, -100, 0],
          y: [0, -180, 100, 0],
          scale: [1, 1.25, 0.85, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute right-[10%] bottom-[5%] h-[450px] w-[450px] rounded-full bg-cyan-300/35 blur-[130px] md:h-[700px] md:w-[700px]"
        animate={{
          x: [0, -150, 120, 0],
          y: [0, 120, -150, 0],
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute left-[30%] top-[35%] h-[300px] w-[300px] rounded-full bg-teal-300/25 blur-[100px] md:h-[500px] md:w-[500px]"
        animate={{
          x: [0, 100, -120, 0],
          y: [0, 150, -120, 0],
          scale: [1, 1.15, 0.75, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 3. Drifting ambient particles */}
      {[...Array(10)].map((_, i) => {
        const size = Math.random() * 3 + 2;
        const top = Math.random() * 100;
        const left = Math.random() * 100;
        const driftX = Math.random() * 40 - 20;
        const duration = Math.random() * 8 + 8;
        const delay = Math.random() * 4;

        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-sky-400/20 blur-[0.5px]"
            style={{
              width: size,
              height: size,
              top: `${top}%`,
              left: `${left}%`,
            }}
            animate={{
              y: [0, -50 - Math.random() * 50, 0],
              x: [0, driftX, 0],
              opacity: [0.15, 0.5, 0.15],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay,
            }}
          />
        );
      })}

      {/* 4. Tech grid layout overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e908_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e908_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
    </div>
  );
}
