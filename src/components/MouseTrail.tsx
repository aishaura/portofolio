"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  alpha: number;
  decay: number;
}

export default function MouseTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const particles: Particle[] = [];
    const colors = [
      "rgba(56, 189, 248, ",   // sky-400
      "rgba(14, 165, 233, ",   // sky-500
      "rgba(34, 211, 238, ",   // cyan-400
      "rgba(6, 182, 212, ",    // cyan-500
      "rgba(45, 212, 191, ",   // teal-400
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let mouse = { x: -100, y: -100 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Spawn particles on movement
      if (Math.random() < 0.6) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 8 + 3;
        particles.push({
          x: mouse.x,
          y: mouse.y,
          size: size,
          speedX: (Math.random() - 0.5) * 1.5,
          speedY: (Math.random() - 0.5) * 1.5,
          color: color,
          alpha: 0.65,
          decay: Math.random() * 0.015 + 0.01,
        });
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;

        if (Math.random() < 0.6) {
          const color = colors[Math.floor(Math.random() * colors.length)];
          const size = Math.random() * 8 + 3;
          particles.push({
            x: mouse.x,
            y: mouse.y,
            size: size,
            speedX: (Math.random() - 0.5) * 1.5,
            speedY: (Math.random() - 0.5) * 1.5,
            color: color,
            alpha: 0.65,
            decay: Math.random() * 0.015 + 0.01,
          });
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          i--;
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        
        // Add soft blur glow
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color + "0.3)";
        ctx.fillStyle = p.color + p.alpha + ")";
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-40 print:hidden"
      style={{ mixBlendMode: "multiply" }}
    />
  );
}
