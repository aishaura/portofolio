"use client";

import { motion, useMotionValue, useSpring, useTransform, MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { Home, Briefcase, Code2, Mail } from "lucide-react";

const Github = ({ className, size = 20 }: { className?: string; size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className, size = 20 }: { className?: string; size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface DockItem {
  title: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  href: string;
}

export default function FloatingDock() {
  const mouseX = useMotionValue(Infinity);

  const items: DockItem[] = [
    { title: "Home", icon: Home, href: "#home" },
    { title: "Projects", icon: Briefcase, href: "#projects" },
    { title: "Skills", icon: Code2, href: "#skills" },
    { title: "GitHub", icon: Github, href: "https://github.com/aishaura" },
    { title: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/aisha-utwa-haura-karimah-020900281/" },
    { title: "Contact", icon: Mail, href: "#contact" },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none print:hidden">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="mx-auto flex h-16 items-end gap-4 rounded-2xl border border-white/60 bg-white/45 px-4 pb-3 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-md pointer-events-auto"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.5 }}
      >
        {items.map((item) => (
          <DockIcon mouseX={mouseX} key={item.title} {...item} />
        ))}
      </motion.div>
    </div>
  );
}

function DockIcon({
  mouseX,
  title,
  icon: Icon,
  href,
}: DockItem & { mouseX: MotionValue }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Calculate distance between mouse X and icon center X
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Calculate dynamic width and height based on mouse distance
  const widthTransform = useTransform(distance, [-150, 0, 150], [44, 72, 44]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [44, 72, 44]);

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  // Calculate dynamic icon size
  const iconSizeTransform = useTransform(distance, [-150, 0, 150], [18, 32, 18]);
  const iconSize = useSpring(iconSizeTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      target={href.startsWith("#") ? undefined : "_blank"}
      rel={href.startsWith("#") ? undefined : "noopener noreferrer"}
      className="relative"
    >
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 10, x: "-50%" }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? -10 : 10, x: "-50%" }}
        className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-md border border-white/20 bg-slate-900/90 px-2 py-0.5 text-xs text-white shadow-md backdrop-blur-sm whitespace-nowrap pointer-events-none"
      >
        {title}
      </motion.div>

      <motion.div
        ref={ref}
        style={{ width, height }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex items-center justify-center rounded-xl bg-white/30 text-slate-700 hover:bg-sky-500/10 hover:text-sky-600 transition-colors border border-white/50 hover:border-sky-300/40 shadow-sm"
      >
        <motion.div style={{ fontSize: iconSize }} className="flex items-center justify-center">
          <Icon className="w-full h-full" size={20} />
        </motion.div>
      </motion.div>
    </a>
  );
}
