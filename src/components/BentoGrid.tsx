"use client";

import { motion, Variants } from "framer-motion";
import TiltCard from "./TiltCard";
import Magnetic from "./Magnetic";
import CopyEmailButton from "./CopyEmailButton";
import {
  ArrowUpRight,
  ExternalLink,
  Code2,
  Terminal,
  Cpu,
  Database,
  Sparkles,
  Download,
  Server,
  Layers,
  CheckSquare,
  Square,
  ShieldAlert,
  GraduationCap,
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

// Brand icon helpers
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

const Twitter = ({ className, size = 20 }: { className?: string; size?: number }) => (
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
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

interface TechTagProps {
  name: string;
  glowColor: string;
}

function TechTag({ name, glowColor }: TechTagProps) {
  return (
    <span
      className={`px-2.5 py-0.5 text-[10px] md:text-xs font-semibold rounded-lg border border-white/5 bg-white/5 text-white/70 transition-all duration-300 hover:text-white hover:scale-105 cursor-default ${glowColor}`}
    >
      {name}
    </span>
  );
}

// 1. Waveform Visualizer Mockup (For VibeLingo - voice pronunciation scoring)
function WaveformMockup() {
  const heights = [
    [20, 48, 12, 35, 20],
    [10, 30, 48, 15, 10],
    [35, 15, 25, 48, 35],
    [48, 20, 35, 10, 48],
  ];

  return (
    <div className="flex items-center gap-[4px] h-20 px-5 py-3 rounded-xl bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm w-fit min-w-[160px] justify-center">
      {[...Array(14)].map((_, i) => {
        const pulse = heights[i % 4];
        return (
          <motion.div
            key={i}
            className="w-[3px] rounded-full bg-purple-400"
            animate={{ height: pulse }}
            transition={{
              duration: 1.6 + (i % 3) * 0.25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}

// 2. Rotating Dotted Concentric Rings (For DermaScan AI - system scanner & monitoring)
function ShieldMockup() {
  return (
    <div className="relative flex items-center justify-center h-20 w-20 shrink-0">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border border-dashed border-cyan-500/30"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 rounded-full border border-dotted border-cyan-400/40"
      />
      <div className="absolute inset-4 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
        <ShieldAlert size={22} className="animate-pulse" />
      </div>
    </div>
  );
}

// 3. YOLOv8 Bounding Box Video Frame Mockup (For Car Detection)
function CameraMockup() {
  return (
    <div className="relative flex items-center justify-center h-20 w-28 bg-slate-900/60 rounded-xl border border-white/10 overflow-hidden shrink-0 backdrop-blur-sm shadow-inner">
      <div className="absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-emerald-400" />
      <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t border-r border-emerald-400" />
      <div className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b border-l border-emerald-400" />
      <div className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-emerald-400" />
      <motion.div
        animate={{ y: [-30, 30, -30] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[1px] bg-emerald-400/50 shadow-[0_0_6px_rgba(52,211,153,0.4)]"
      />
      <motion.div
        animate={{ scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="border border-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded text-[8px] font-mono text-emerald-300 font-bold z-10 flex flex-col gap-0.5"
      >
        <span>Car: 98%</span>
        <span className="text-[6px] text-white/40">ID: #08</span>
      </motion.div>
    </div>
  );
}

// 4. Leadership & Experience Progress Mockup (For HMP / Assistant roles)
function LeadershipMockup() {
  return (
    <div className="flex flex-col gap-2 rounded-xl bg-purple-500/5 border border-purple-500/20 p-4 w-full text-xs max-w-[260px] backdrop-blur-sm shrink-0">
      <span className="text-[10px] text-purple-400 uppercase tracking-widest font-bold mb-1 block">Activity Stats</span>
      <div className="flex justify-between items-center text-white/70">
        <span>HMP Members Led</span>
        <span className="font-mono text-purple-300 font-bold">60</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
        />
      </div>
      <div className="flex justify-between items-center text-white/70 mt-1">
        <span>Workshop Attendees</span>
        <span className="font-mono text-pink-300 font-bold">100+</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "85%" }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          className="h-full bg-gradient-to-r from-pink-500 to-cyan-400"
        />
      </div>
    </div>
  );
}

export default function BentoGrid() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 15,
      },
    },
  };

  // Staggered ambient floating transition config mapping
  const floatProps = (index: number) => ({
    animate: { y: [0, -6, 0] },
    transition: {
      duration: 5.5 + (index % 3) * 0.7,
      repeat: Infinity,
      ease: "easeInOut" as const,
      delay: index * 0.3,
    },
  });

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-12 gap-5 max-w-6xl mx-auto p-4 md:p-6 pb-28"
    >
      {/* 1. Hero Block */}
      <motion.div
        variants={itemVariants}
        {...floatProps(0)}
        className="col-span-12 lg:col-span-8 group"
      >
        <TiltCard className="h-full flex flex-col justify-between min-h-[350px]">
          <div>
            <div
              style={{ transform: "translateZ(50px)" }}
              className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 w-fit mb-6 transition-all duration-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              Actively Coding & Learning
            </div>

            <span
              style={{ transform: "translateZ(45px)" }}
              className="text-xs font-semibold uppercase tracking-widest text-purple-400 block mb-1"
            >
              Aisha Utwa Haura Karimah
            </span>

            <div className="mt-2 block" style={{ transform: "translateZ(60px)" }}>
              <Magnetic range={90} strength={0.45}>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white cursor-pointer select-none">
                  Aisha Utwa
                </h1>
              </Magnetic>
            </div>

            <p
              style={{ transform: "translateZ(40px)" }}
              className="mt-4 text-base md:text-lg text-white/60 leading-relaxed max-w-xl"
            >
              Undergraduate student of Informatics Engineering with a strong interest in Software Engineering
              and AI/ML. Passionate about building practical, intelligent systems and scalable web applications.
            </p>
          </div>

          <div
            style={{ transform: "translateZ(55px)" }}
            className="mt-8 flex flex-wrap gap-4 items-center"
          >
            <a
              href="#projects"
              className="flex items-center gap-1.5 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 px-4 py-2.5 rounded-xl transition-all border border-purple-500/20 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)] active:scale-95"
            >
              View Projects <ArrowUpRight size={14} />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl transition-all border border-white/5 hover:border-white/10 active:scale-95"
            >
              Get in touch
            </a>
          </div>
        </TiltCard>
      </motion.div>

      {/* 2. Avatar / Abstract Graphic Block */}
      <motion.div
        variants={itemVariants}
        {...floatProps(1)}
        className="col-span-12 md:col-span-6 lg:col-span-4"
      >
        <TiltCard className="h-full p-0 flex flex-col overflow-hidden min-h-[350px] relative justify-end group">
          <div className="absolute inset-0 z-0">
            <Image
              src="/avatar.png"
              alt="Aisha's Avatar"
              fill
              priority
              className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a21] via-transparent to-transparent opacity-95" />
            <div className="absolute inset-0 bg-purple-900/10 mix-blend-overlay" />
          </div>

          <div
            style={{ transform: "translateZ(45px)" }}
            className="relative z-10 p-6 text-white bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          >
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-pink-400 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
                Visual Art
              </span>
            </div>
            <h3 className="mt-1.5 text-lg font-bold">Generative Aesthetics</h3>
            <p className="text-xs text-white/60 mt-1">
              Custom-crafted 3D art encapsulating the fusion of code, light, and geometry.
            </p>
          </div>
        </TiltCard>
      </motion.div>

      {/* Bento Section Title */}
      <div id="projects" className="col-span-12 mt-8 mb-2 scroll-mt-24">
        <h2 className="text-sm font-black text-white/35 uppercase tracking-[0.2em] flex items-center gap-2 px-2">
          <Terminal size={14} className="text-purple-400" /> Selected Projects
        </h2>
      </div>

      {/* 3. Project 1: VibeLingo (Spans 7 Cols - Large Asymmetric) */}
      <motion.div
        variants={itemVariants}
        {...floatProps(2)}
        className="col-span-12 lg:col-span-7 group"
      >
        <TiltCard className="h-full flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="flex justify-between items-start">
              <div className="flex gap-2">
                <span
                  style={{ transform: "translateZ(40px)" }}
                  className="text-[10px] font-bold text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20"
                >
                  FULL STACK
                </span>
                <span
                  style={{ transform: "translateZ(40px)" }}
                  className="text-[10px] font-bold text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20"
                >
                  AI LLM
                </span>
              </div>
              <div className="flex gap-2" style={{ transform: "translateZ(50px)" }}>
                <a
                  href="https://github.com/aishautwa17/VibeLingo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 border border-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Github size={15} />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center mt-5">
              <div className="md:col-span-7">
                <h3
                  style={{ transform: "translateZ(60px)" }}
                  className="text-2xl font-black text-white group-hover:text-purple-300 transition-colors"
                >
                  VibeLingo
                </h3>
                <p
                  style={{ transform: "translateZ(40px)" }}
                  className="text-sm text-white/60 mt-2 leading-relaxed"
                >
                  Foreign language learning platform across 22 languages. Integrates Gemini 1.5 Flash Lite API for multimodal object detection and Web Speech API for pronunciation scoring.
                </p>
              </div>

              {/* Waveform graphic widget */}
              <div
                style={{ transform: "translateZ(55px)" }}
                className="md:col-span-5 flex justify-center md:justify-end"
              >
                <WaveformMockup />
              </div>
            </div>
          </div>

          <div
            style={{ transform: "translateZ(45px)" }}
            className="mt-6 flex flex-wrap gap-2"
          >
            <TechTag
              name="Next.js"
              glowColor="hover:border-blue-500/50 hover:shadow-[0_0_10px_rgba(59,130,246,0.3)] hover:text-blue-300"
            />
            <TechTag
              name="Gemini API"
              glowColor="hover:border-purple-500/50 hover:shadow-[0_0_10px_rgba(168,85,247,0.3)] hover:text-purple-300"
            />
            <TechTag
              name="Web Speech API"
              glowColor="hover:border-pink-500/50 hover:shadow-[0_0_10px_rgba(244,114,182,0.3)] hover:text-pink-300"
            />
            <TechTag
              name="Supabase"
              glowColor="hover:border-emerald-500/50 hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] hover:text-emerald-300"
            />
            <TechTag
              name="Vercel"
              glowColor="hover:border-white/30"
            />
          </div>
        </TiltCard>
      </motion.div>

      {/* 4. Project 2: DermaScan AI (Spans 5 Cols - Vertical Asymmetric) */}
      <motion.div
        variants={itemVariants}
        {...floatProps(3)}
        className="col-span-12 lg:col-span-5 group"
      >
        <TiltCard className="h-full flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="flex justify-between items-start">
              <span
                style={{ transform: "translateZ(40px)" }}
                className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20"
              >
                MLOPS & OBSERVABILITY
              </span>
              <div className="flex gap-2" style={{ transform: "translateZ(50px)" }}>
                <a
                  href="#"
                  className="p-2 rounded-lg bg-white/5 border border-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Github size={15} />
                </a>
              </div>
            </div>

            <div className="flex items-start justify-between gap-4 mt-5">
              <div>
                <h3
                  style={{ transform: "translateZ(60px)" }}
                  className="text-2xl font-black text-white group-hover:text-cyan-300 transition-colors"
                >
                  DermaScan AI
                </h3>

                <p
                  style={{ transform: "translateZ(40px)" }}
                  className="text-sm text-white/60 mt-2 leading-relaxed"
                >
                  Containerized DINOv2 skin disease detection system with 95.6% accuracy, built with Flask, Kubernetes autoscaling, and Prometheus & Grafana monitoring.
                </p>
              </div>

              {/* Custom shield / scanner visual mockup */}
              <div style={{ transform: "translateZ(55px)" }} className="mt-2">
                <ShieldMockup />
              </div>
            </div>
          </div>

          <div
            style={{ transform: "translateZ(45px)" }}
            className="mt-6 flex flex-wrap gap-2"
          >
            <TechTag
              name="Python"
              glowColor="hover:border-yellow-400/50 hover:shadow-[0_0_10px_rgba(250,204,21,0.3)] hover:text-yellow-300"
            />
            <TechTag
              name="Kubernetes"
              glowColor="hover:border-blue-400/50 hover:shadow-[0_0_10px_rgba(96,165,250,0.3)] hover:text-blue-300"
            />
            <TechTag
              name="Docker"
              glowColor="hover:border-cyan-400/50 hover:shadow-[0_0_10px_rgba(34,211,238,0.3)] hover:text-cyan-300"
            />
            <TechTag
              name="Grafana"
              glowColor="hover:border-orange-500/50 hover:shadow-[0_0_10px_rgba(249,115,22,0.3)] hover:text-orange-300"
            />
          </div>
        </TiltCard>
      </motion.div>

      {/* 5. Project 3: YOLOv8 Car Detection (Spans 5 Cols - Asymmetric) */}
      <motion.div
        variants={itemVariants}
        {...floatProps(4)}
        className="col-span-12 lg:col-span-5 group"
      >
        <TiltCard className="h-full flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="flex justify-between items-start">
              <span
                style={{ transform: "translateZ(40px)" }}
                className="text-[10px] font-bold text-pink-400 bg-pink-500/10 px-2.5 py-0.5 rounded-full border border-pink-500/20"
              >
                COMPUTER VISION
              </span>
              <div className="flex gap-2" style={{ transform: "translateZ(50px)" }}>
                <a
                  href="#"
                  className="p-2 rounded-lg bg-white/5 border border-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Github size={15} />
                </a>
              </div>
            </div>

            <div className="flex items-start justify-between gap-4 mt-5">
              <div>
                <h3
                  style={{ transform: "translateZ(60px)" }}
                  className="text-2xl font-black text-white group-hover:text-pink-300 transition-colors"
                >
                  Car Detection
                </h3>
                <p
                  style={{ transform: "translateZ(40px)" }}
                  className="text-sm text-white/60 mt-2 leading-relaxed"
                >
                  Vehicle detection and tracking pipeline using YOLOv8n pretrained on COCO. Processes uploaded videos to output annotated bounding boxes and track IDs.
                </p>
              </div>

              {/* Bounding box camera graphic widget */}
              <div style={{ transform: "translateZ(55px)" }} className="mt-2">
                <CameraMockup />
              </div>
            </div>
          </div>

          <div
            style={{ transform: "translateZ(45px)" }}
            className="mt-6 flex flex-wrap gap-2"
          >
            <TechTag
              name="YOLOv8"
              glowColor="hover:border-pink-500/50 hover:shadow-[0_0_10px_rgba(244,114,182,0.3)] hover:text-pink-300"
            />
            <TechTag
              name="OpenCV"
              glowColor="hover:border-blue-400/50 hover:shadow-[0_0_10px_rgba(96,165,250,0.3)] hover:text-blue-300"
            />
            <TechTag
              name="Python"
              glowColor="hover:border-yellow-400/50 hover:shadow-[0_0_10px_rgba(250,204,21,0.3)] hover:text-yellow-300"
            />
          </div>
        </TiltCard>
      </motion.div>

      {/* 6. Experience & Leadership: HMP & Assistant Roles (Spans 7 Cols - Asymmetric Layout) */}
      <motion.div
        variants={itemVariants}
        {...floatProps(5)}
        className="col-span-12 lg:col-span-7 group"
      >
        <TiltCard className="h-full flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="flex justify-between items-start">
              <span
                style={{ transform: "translateZ(40px)" }}
                className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20"
              >
                LEADERSHIP & WORK
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center mt-5">
              <div className="md:col-span-7">
                <h3
                  style={{ transform: "translateZ(60px)" }}
                  className="text-2xl font-black text-white group-hover:text-indigo-300 transition-colors"
                >
                  Roles & Leadership
                </h3>
                <ul
                  style={{ transform: "translateZ(40px)" }}
                  className="text-xs text-white/60 mt-3 list-disc pl-4 space-y-2 leading-relaxed"
                >
                  <li>
                    <strong className="text-white font-semibold">HMP Student Association Head:</strong> Led 60 members across divisions, making strategic decisions and hosting workshops for 100+ attendees.
                  </li>
                  <li>
                    <strong className="text-white font-semibold">Laboratory & Teaching Assistant:</strong> Mentored first-year students in programming, architecture, and network infrastructure maintenance at UNIDA.
                  </li>
                </ul>
              </div>

              {/* Leadership statistics progress widget */}
              <div
                style={{ transform: "translateZ(55px)" }}
                className="md:col-span-5 flex justify-center md:justify-end"
              >
                <LeadershipMockup />
              </div>
            </div>
          </div>

          <div
            style={{ transform: "translateZ(45px)" }}
            className="mt-6 flex flex-wrap gap-2"
          >
            <TechTag
              name="Leadership"
              glowColor="hover:border-purple-500/50"
            />
            <TechTag
              name="Mentoring"
              glowColor="hover:border-pink-500/50"
            />
            <TechTag
              name="Lab Coordination"
              glowColor="hover:border-cyan-500/50"
            />
          </div>
        </TiltCard>
      </motion.div>

      {/* Bento Section Title */}
      <div id="skills" className="col-span-12 mt-8 mb-2 scroll-mt-24">
        <h2 className="text-sm font-black text-white/35 uppercase tracking-[0.2em] flex items-center gap-2 px-2">
          <Code2 size={14} className="text-pink-400" /> Stack & Metrics
        </h2>
      </div>

      {/* 7. Skills Bento Block */}
      <motion.div
        variants={itemVariants}
        {...floatProps(6)}
        className="col-span-12 md:col-span-6 lg:col-span-4"
      >
        <TiltCard className="h-full flex flex-col justify-between min-h-[300px]">
          <div>
            <h3
              style={{ transform: "translateZ(50px)" }}
              className="text-lg font-bold text-white flex items-center gap-2"
            >
              <Cpu size={16} className="text-purple-400" /> Technologies
            </h3>
            <p className="text-xs text-white/60 mt-1 mb-4">Core skills parsed from my CV.</p>

            <div className="space-y-4" style={{ transform: "translateZ(40px)" }}>
              <div>
                <span className="text-[10px] text-white/40 font-semibold uppercase tracking-wider block mb-2">
                  Frontend & Languages
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <TechTag name="JavaScript" glowColor="hover:border-yellow-400/30" />
                  <TechTag name="TypeScript" glowColor="hover:border-blue-500/30" />
                  <TechTag name="React.js" glowColor="hover:border-cyan-500/30" />
                  <TechTag name="Next.js" glowColor="hover:border-zinc-400/30" />
                  <TechTag name="Tailwind" glowColor="hover:border-teal-400/30" />
                  <TechTag name="Figma" glowColor="hover:border-pink-500/30" />
                </div>
              </div>

              <div>
                <span className="text-[10px] text-white/40 font-semibold uppercase tracking-wider block mb-2">
                  Backend, AI & MLOps
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <TechTag name="Python" glowColor="hover:border-yellow-500/30" />
                  <TechTag name="Flask" glowColor="hover:border-emerald-500/30" />
                  <TechTag name="MySQL" glowColor="hover:border-blue-600/30" />
                  <TechTag name="Supabase" glowColor="hover:border-emerald-400/30" />
                  <TechTag name="Docker" glowColor="hover:border-blue-500/30" />
                  <TechTag name="Git" glowColor="hover:border-orange-500/30" />
                  <TechTag name="Deep Learning" glowColor="hover:border-purple-500/30" />
                </div>
              </div>
            </div>
          </div>

          <div
            style={{ transform: "translateZ(45px)" }}
            className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-white/50"
          >
            <span className="flex items-center gap-1">
              <Server size={12} className="text-emerald-400" /> API Integration
            </span>
            <span className="flex items-center gap-1">
              <Layers size={12} className="text-pink-400" /> MLOps Pipelines
            </span>
          </div>
        </TiltCard>
      </motion.div>

      {/* 8. Stats Bento Block */}
      <motion.div
        variants={itemVariants}
        {...floatProps(7)}
        className="col-span-12 md:col-span-6 lg:col-span-4"
      >
        <TiltCard className="h-full flex flex-col justify-between min-h-[300px]">
          <div>
            <h3
              style={{ transform: "translateZ(50px)" }}
              className="text-lg font-bold text-white flex items-center gap-2"
            >
              <GraduationCap size={16} className="text-cyan-400" /> Education & Stats
            </h3>
            <p className="text-xs text-white/60 mt-1 mb-6">Academic track record and metrics.</p>

            <div
              style={{ transform: "translateZ(45px)" }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors col-span-2">
                <span className="text-xs text-white/40 block font-semibold uppercase tracking-wider">Education</span>
                <span className="text-sm font-black text-white block mt-1">UNIDA Gontor</span>
                <span className="text-[10px] text-cyan-400">Informatics Eng. (2023 - Pres.)</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <span className="text-3xl font-black text-white block">3.89</span>
                <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider">
                  GPA / 4.00
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <span className="text-3xl font-black text-white block">3</span>
                <span className="text-[10px] uppercase font-bold text-pink-400 tracking-wider">
                  Core Projects
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 text-[10px] text-white/40 italic text-center">
            Updated based on latest CV credentials
          </div>
        </TiltCard>
      </motion.div>

      {/* 9. Contact / Socials Block */}
      <motion.div
        id="contact"
        variants={itemVariants}
        {...floatProps(8)}
        className="col-span-12 lg:col-span-4 flex flex-col gap-4 scroll-mt-24"
      >
        <TiltCard className="flex-1 flex flex-col justify-between min-h-[180px]">
          <div>
            <h3
              style={{ transform: "translateZ(50px)" }}
              className="text-lg font-bold text-white flex items-center gap-2"
            >
              <Database size={16} className="text-pink-400" /> Connection
            </h3>
            <p className="text-xs text-white/60 mt-1">Let's build something epic together.</p>
          </div>

          <div className="mt-4" style={{ transform: "translateZ(55px)" }}>
            <CopyEmailButton email="aishautwa17@gmail.com" />
          </div>
        </TiltCard>

        {/* Social link buttons nested beautifully */}
        <div className="grid grid-cols-3 gap-3" style={{ transform: "translateZ(45px)" }}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_10px_rgba(255,255,255,0.05)] transition-all duration-300 active:scale-95 group"
          >
            <Github size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-semibold">Github</span>
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_10px_rgba(59,130,246,0.1)] transition-all duration-300 active:scale-95 group"
          >
            <Linkedin
              size={20}
              className="group-hover:scale-110 transition-transform text-cyan-400 group-hover:text-cyan-300"
            />
            <span className="text-[10px] font-semibold">LinkedIn</span>
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_10px_rgba(244,114,182,0.1)] transition-all duration-300 active:scale-95 group"
          >
            <Twitter
              size={20}
              className="group-hover:scale-110 transition-transform text-pink-400 group-hover:text-pink-300"
            />
            <span className="text-[10px] font-semibold">Twitter</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
