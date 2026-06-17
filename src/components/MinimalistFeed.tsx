"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import { useState, useEffect } from "react";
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
  GraduationCap,
  Briefcase,
  ShieldAlert,
  Award,
  BookOpen,
  Mail,
} from "lucide-react";
import Image from "next/image";

// Custom brand icons
const Github = ({ className, size = 18 }: { className?: string; size?: number }) => (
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

const Linkedin = ({ className, size = 18 }: { className?: string; size?: number }) => (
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

const Twitter = ({ className, size = 18 }: { className?: string; size?: number }) => (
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

// High-fidelity custom SVG logos for tools (Refactored for perfect scaling & centering)
const FigmaLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M8 5.5A3.5 3.5 0 0 1 11.5 2h1a3.5 3.5 0 0 1 3.5 3.5v1A3.5 3.5 0 0 1 12.5 10h-1A3.5 3.5 0 0 1 8 6.5v-1z" fill="#F24E1E" />
    <path d="M8 11.5A3.5 3.5 0 0 1 11.5 8h1A3.5 3.5 0 0 1 16 11.5v1A3.5 3.5 0 0 1 12.5 16h-1A3.5 3.5 0 0 1 8 12.5v-1z" fill="#A259FF" />
    <path d="M8 18.5A3.5 3.5 0 0 1 11.5 15h1a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1-3.5 3.5h-1a3.5 3.5 0 0 1-3.5-3.5v-1z" fill="#1ABCFE" />
    <path d="M12 15a3.5 3.5 0 1 1 3.5 3.5H12V15z" fill="#0ACF83" />
    <path d="M12 2v7H8.5A3.5 3.5 0 0 1 12 5.5V2z" fill="#FF7262" />
  </svg>
);

const ReactLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="12" cy="12" r="2" fill="#00d8ff" />
    <g stroke="#00d8ff" strokeWidth="1.2">
      <ellipse rx="9" ry="3.5" cx="12" cy="12" />
      <ellipse rx="9" ry="3.5" cx="12" cy="12" transform="rotate(60 12 12)" />
      <ellipse rx="9" ry="3.5" cx="12" cy="12" transform="rotate(120 12 12)" />
    </g>
  </svg>
);

const NextjsLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="12" cy="12" r="11" fill="#0f172a" />
    <path d="M16 16.5L9.5 8h-1v8h1v-6.2l5.8 7.7c.3-.3.5-.7.7-1z" fill="white" />
    <rect x="14.5" y="8" width="1" height="8" fill="white" />
  </svg>
);

const TypescriptLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="2" y="2" width="20" height="20" fill="#3178C6" rx="4" />
    <path d="M16 16.5v-8h-2v8h2zM12 10H8v1.5h1.5v5h1.5v-5H12V10z" fill="white" />
  </svg>
);

const FlutterLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M14 2L7 9l7 7h6l-7-7 7-7h-6zm-7 14l3.5 3.5L14 23h6l-7-7-3.5 3.5H7z" fill="#02569B" />
    <path d="M10.5 19.5L7 16l7-7h6l-7 7 3.5 3.5z" fill="#0175C2" />
    <path d="M10.5 19.5L14 16l6 6h-6l-3.5-2.5z" fill="#13B9FD" />
  </svg>
);

const MysqlLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M4 6c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3zm0 4v3c0 1.66 3.58 3 8 3s8-1.34 8-3v-3c0 1.66-3.58 3-8 3s-8-1.34-8-3zm0 5v3c0 1.66 3.58 3 8 3s8-1.34 8-3v-3c0 1.66-3.58 3-8 3s-8-1.34-8-3z" fill="#00758F" />
    <ellipse cx="12" cy="6" rx="8" ry="3" fill="#F29111" />
  </svg>
);

const SupabaseLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M16.5 2h-6.2c-.8 0-1.5.6-1.6 1.4l-.8 5.6h5.2L9.5 22h6.2c.8 0 1.5-.6 1.6-1.4l.8-5.6h-5.2l3.6-13z" fill="#3ECF8E" />
  </svg>
);

const DockerLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M3 10h2v2H3v-2zm3 0h2v2H6v-2zm3 0h2v2H9v-2zm3 0h2v2h-2v-2zm-9-3h2v2H3V7zm3 0h2v2H6V7zm3 0h2v2H9V7zm6 3h2v2h-2v-2zm3 0h2v2h-2v-2zm-3-3h2v2h-2V7zm-3-3h2v2h-2V4zm9 8.5c0 3-2.5 5.5-5.5 5.5H5.5C3.6 18 2 16.4 2 14.5c0-1.8 1.4-3.3 3.2-3.5C5.8 8.6 8 7 10.5 7c1.8 0 3.5.8 4.6 2.2 1.3-.2 2.6.2 3.5 1.1.9 1 1.4 2.3 1.4 3.7v-.5z" fill="#0db7ed" />
  </svg>
);

const GitLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M22.5 11l-9.5-9.5c-.6-.6-1.5-.6-2.1 0L2 10.4c-.6.6-.6 1.5 0 2.1l9.5 9.5c.6.6 1.5.6 2.1 0l8.9-8.9c.6-.6.6-1.5 0-2.1zM11.5 17.5c-.8 0-1.5-.7-1.5-1.5 0-.6.4-1.2.9-1.4v-4.2c-.5-.2-.9-.8-.9-1.4 0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5c0 .6-.4 1.2-.9 1.4v4.2c.5.2.9.8.9 1.4 0 .8-.7 1.5-1.5 1.5zm3.5-3.5c-.8 0-1.5-.7-1.5-1.5 0-.5.3-.9.7-1.2l-2.2-2.2c-.3.4-.7.7-1.2.7-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5c0 .5-.3.9-.7 1.2l2.2 2.2c.3-.4.7-.7 1.2-.7.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5z" fill="#F05032" />
  </svg>
);

const PythonLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 2c-3.1 0-2.9 1.3-2.9 1.3v2.2h5.8V7.8H9.1S6 7.5 6 12c0 4.5 2.7 4.2 2.7 4.2h1.6v-2.2s0-2.7 2.7-2.7h5.8V9.1S19 6 14.5 6h-1.3V3.3S13.1 2 12 2z" fill="#3776AB" />
    <path d="M12 22c3.1 0 2.9-1.3 2.9-1.3v-2.2H9.1V16.2h5.8s3.1.3 3.1-4.2c0-4.5-2.7-4.2-2.7-4.2h-1.6v2.2s0 2.7-2.7 2.7H5.1v2.2S5 18 9.5 18H10.8v2.7S10.9 22 12 22z" fill="#FFE873" />
  </svg>
);

const JavascriptLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="2" y="2" width="20" height="20" fill="#F7DF1E" rx="4" />
    <path d="M13 13.5c.8 0 1.2-.4 1.2-1.2V10h1.6v2.3c0 1.7-1 2.7-2.8 2.7-1.6 0-2.6-.8-2.6-2.2h1.6c0 .7.4 1 .8 1zM7.5 13.7c.6 0 1-.3 1-.8s-.4-.7-1-.7-1-.4-1-.9c0-.8.7-1.3 1.7-1.3.9 0 1.5.4 1.5 1.1H8.1c0-.4-.3-.5-.6-.5s-.6.2-.6.4c0 .3.2.4.6.5s1 .4 1 1c0 .9-.7 1.4-1.7 1.4-.9 0-1.7-.4-1.7-1.2h1.6c0 .5.3.7.8.7z" fill="black" />
  </svg>
);

const DeepLearningLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="5" r="2.5" fill="#EC4899" stroke="none" />
    <circle cx="5" cy="12" r="2.5" fill="#3B82F6" stroke="none" />
    <circle cx="19" cy="12" r="2.5" fill="#10B981" stroke="none" />
    <circle cx="12" cy="19" r="2.5" fill="#8B5CF6" stroke="none" />
    <line x1="12" y1="7.5" x2="5" y2="9.5" stroke="#EC4899" strokeWidth="1.5" />
    <line x1="12" y1="7.5" x2="19" y2="9.5" stroke="#EC4899" strokeWidth="1.5" />
    <line x1="5" y1="14.5" x2="12" y2="16.5" stroke="#3B82F6" strokeWidth="1.5" />
    <line x1="19" y1="14.5" x2="12" y2="16.5" stroke="#10B981" strokeWidth="1.5" />
    <line x1="12" y1="7.5" x2="12" y2="16.5" stroke="#8B5CF6" strokeWidth="1.5" />
  </svg>
);

const FramerMotionLogo = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M0 0h12l12 12H12L0 24V12h12L0 0z" fill="url(#paint0_linear_motion_final_refined)"/>
    <defs>
      <linearGradient id="paint0_linear_motion_final_refined" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FF007A"/>
        <stop offset="1" stopColor="#7B00FF"/>
      </linearGradient>
    </defs>
  </svg>
);

interface TechTagProps {
  name: string;
}

function TechTag({ name }: TechTagProps) {
  return (
    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/10 border border-sky-500/20 text-sky-900">
      {name}
    </span>
  );
}

// Typing title subtitle component
function TypingTitle() {
  const words = ["Software Engineer", "AI Enthusiast"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer: any;
    const word = words[currentWordIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(word.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === word) {
          timer = setTimeout(() => {
            setIsDeleting(true);
          }, 1500);
          return;
        }
      } else {
        setCurrentText(word.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(200);
          return;
        }
      }

      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <span className="text-sky-600 font-bold border-r-2 border-sky-500 pr-1 animate-pulse inline-block min-w-[170px] sm:min-w-[210px] text-left print:border-none print:pr-0">
      {currentText}
    </span>
  );
}

// 1. Voice Waveform Widget
function WaveformWidget() {
  const heights = [12, 35, 48, 15, 25, 48, 12, 30, 48, 15, 20];
  return (
    <div className="flex items-center gap-[3px] h-14 px-3 rounded-lg bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm w-fit justify-center">
      {heights.map((h, i) => (
        <motion.div
          key={i}
          className="w-[2.5px] rounded-full bg-purple-600"
          animate={{ height: [10, h, 10] }}
          transition={{
            duration: 1.2 + (i % 3) * 0.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// 2. MLOps Observability Radar Widget
function RadarWidget() {
  return (
    <div className="relative flex items-center justify-center h-14 w-14">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border border-dashed border-cyan-500/35"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-1 rounded-full border border-dotted border-cyan-500/45"
      />
      <div className="absolute inset-2.5 rounded-full bg-cyan-500/10 border border-cyan-500/35 flex items-center justify-center text-cyan-700 shadow-[0_0_15px_rgba(6,182,212,0.12)]">
        <ShieldAlert size={14} className="animate-pulse" />
      </div>
    </div>
  );
}

// 3. YOLOv8 Scanning Box
function CameraScanWidget() {
  return (
    <div className="relative flex items-center justify-center h-14 w-20 bg-slate-900/90 rounded-lg border border-slate-700/20 overflow-hidden shrink-0">
      <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-emerald-500" />
      <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-emerald-500" />
      <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-emerald-500" />
      <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-emerald-500" />
      <motion.div
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[0.8px] bg-emerald-500/60 shadow-[0_0_5px_rgba(16,185,129,0.3)]"
      />
      <span className="border border-emerald-500/40 bg-emerald-500/10 px-1 py-0.5 rounded text-[6px] font-mono text-emerald-700 font-bold z-10">
        Car: 98%
      </span>
    </div>
  );
}

// 3.5. BookShelf Widget for BookSaw Project
function BookShelfWidget() {
  return (
    <div className="relative flex items-end justify-center h-14 w-24 bg-amber-500/10 border border-amber-500/20 rounded-lg p-2 gap-1.5 overflow-hidden">
      {/* Shelf Line */}
      <div className="absolute bottom-1 left-2 right-2 h-[2px] bg-amber-800/40 rounded-full" />
      
      {/* Book 1 */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        className="w-3.5 h-10 rounded bg-red-400 border border-red-500 flex flex-col justify-between p-0.5 items-center shadow-sm"
      >
        <div className="w-1.5 h-[1px] bg-white/60" />
        <div className="w-1.5 h-[1px] bg-white/60" />
      </motion.div>
      
      {/* Book 2 (Tilted) */}
      <motion.div
        animate={{ rotate: [-8, -4, -8] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-3.5 h-11 rounded bg-sky-400 border border-sky-500 flex flex-col justify-between p-0.5 items-center origin-bottom shadow-sm"
      >
        <div className="w-1.5 h-[1px] bg-white/60" />
        <div className="w-1.5 h-[1px] bg-white/60" />
        <div className="w-1.5 h-[1px] bg-white/60" />
      </motion.div>
      
      {/* Book 3 */}
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="w-3.5 h-9 rounded bg-emerald-400 border border-emerald-500 flex flex-col justify-between p-0.5 items-center shadow-sm"
      >
        <div className="w-1.5 h-[1px] bg-white/60" />
      </motion.div>
    </div>
  );
}

// 3.6. Emotion Detection Widget with Facial Expression State Machine
function EmotionDetectionWidget() {
  const emotions = [
    { emoji: "😊", label: "HAPPY", color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20" },
    { emoji: "😐", label: "NEUTRAL", color: "text-slate-600 bg-slate-500/10 border-slate-500/20" },
    { emoji: "😮", label: "SURPRISED", color: "text-amber-600 bg-amber-500/10 border-amber-500/20" },
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % emotions.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [emotions.length]);

  const current = emotions[index];

  return (
    <div className="relative flex flex-col items-center justify-center h-14 w-20 bg-slate-900/90 rounded-lg border border-slate-700/20 overflow-hidden shrink-0">
      {/* Scanning Box Corners */}
      <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-sky-400" />
      <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-sky-400" />
      <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-sky-400" />
      <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-sky-400" />
      
      {/* Scanning laser line */}
      <motion.div
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[0.8px] bg-sky-400/60 shadow-[0_0_5px_rgba(56,189,248,0.3)]"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center justify-center z-10"
        >
          <span className="text-lg leading-none mb-0.5">{current.emoji}</span>
          <span className={`px-1 py-[1px] rounded text-[5px] font-mono font-bold border ${current.color}`}>
            {current.label}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// 4. Refined 3D Tech Tree & Orbit Widget (With Fixed Centering Alignment)
function TechTreeWidget() {
  // Center is now aligned at x=170 within a fixed w-[340px] container
  const floatingTools = [
    // Top Row (y = 35) - x shifted by +10 to align exactly around 170 center
    { logo: FigmaLogo, x: 65, y: 35, color: "border-purple-500/20 hover:bg-purple-500/10 hover:border-purple-400/50" },
    { logo: ReactLogo, x: 100, y: 35, color: "border-cyan-500/20 hover:bg-cyan-500/10 hover:border-cyan-400/50" },
    { logo: NextjsLogo, x: 135, y: 35, color: "border-slate-800/20 hover:bg-slate-800/10 hover:border-slate-800/50" },
    { logo: TypescriptLogo, x: 170, y: 35, color: "border-blue-500/20 hover:bg-blue-500/10 hover:border-blue-400/50" },
    { logo: FlutterLogo, x: 205, y: 35, color: "border-emerald-500/20 hover:bg-emerald-500/10 hover:border-emerald-400/50" },
    { logo: MysqlLogo, x: 240, y: 35, color: "border-blue-600/20 hover:bg-blue-600/10 hover:border-blue-500/50" },
    { logo: SupabaseLogo, x: 275, y: 35, color: "border-emerald-500/20 hover:bg-emerald-500/10 hover:border-emerald-400/50" },
    // Bottom Row (y = 65)
    { logo: DockerLogo, x: 82.5, y: 65, color: "border-blue-500/20 hover:bg-blue-500/10 hover:border-blue-400/50" },
    { logo: GitLogo, x: 117.5, y: 65, color: "border-orange-500/20 hover:bg-orange-500/10 hover:border-orange-400/50" },
    { logo: PythonLogo, x: 152.5, y: 65, color: "border-yellow-500/20 hover:bg-yellow-500/10 hover:border-yellow-400/50" },
    { logo: JavascriptLogo, x: 187.5, y: 65, color: "border-yellow-500/20 hover:bg-yellow-500/10 hover:border-yellow-400/50" },
    { logo: DeepLearningLogo, x: 222.5, y: 65, color: "border-pink-500/20 hover:bg-pink-500/10 hover:border-pink-400/50" },
    { logo: FramerMotionLogo, x: 257.5, y: 65, color: "border-pink-500/20 hover:bg-pink-500/10 hover:border-pink-400/50" },
  ];

  // Orbit configurations
  const outerOrbit = [
    { component: Github, angle: 0, color: "text-slate-600 hover:text-slate-900" },
    { component: Linkedin, angle: 180, color: "text-sky-600 hover:text-sky-800" },
  ];

  const middleOrbit = [
    { component: Twitter, angle: 90, color: "text-sky-500 hover:text-sky-700" },
    { component: ({ className, size }: { className?: string; size?: number }) => <Mail className={className} size={size} />, angle: 270, color: "text-indigo-500 hover:text-indigo-700" },
  ];

  return (
    <div className="relative w-[340px] h-[280px] mx-auto flex flex-col items-center justify-start overflow-hidden my-2 select-none">
      {/* SVG for Curved Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {floatingTools.map((t, idx) => {
          const targetX = 170; // Center point of 340px container
          const targetY = 145;
          const ctrlX = (t.x + targetX) / 2;
          const ctrlY = (t.y + targetY) / 2 + 15;
          return (
            <motion.path
              key={idx}
              d={`M ${t.x} ${t.y} Q ${ctrlX} ${ctrlY} ${targetX} ${targetY}`}
              stroke="rgba(14, 165, 233, 0.22)"
              strokeWidth="1.2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: idx * 0.08 }}
            />
          );
        })}
      </svg>

      {/* Floating Tools (Centered above central orb) */}
      {floatingTools.map((t, idx) => (
        <motion.div
          key={idx}
          style={{ left: t.x, top: t.y }}
          animate={{ y: [0, -2.5, 0] }}
          transition={{
            duration: 3 + (idx % 3) * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: idx * 0.15,
          }}
          className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/70 border flex items-center justify-center backdrop-blur-md shadow-sm cursor-pointer transition-all duration-300 z-10 ${t.color}`}
        >
          <t.logo size={16} />
        </motion.div>
      ))}

      {/* Central Glowing Orb (Centered perfectly at 170px/50%) */}
      <div className="absolute left-1/2 top-[145px] -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-sky-400/30 to-blue-500/30 border border-sky-400/50 shadow-[0_0_25px_rgba(56,189,248,0.3)] flex items-center justify-center text-sky-700 backdrop-blur-md z-20">
        <svg
          width="16"
          height="16"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-slate-800"
        >
          <line x1="8" y1="8" x2="24" y2="8" />
          <line x1="8" y1="24" x2="24" y2="24" />
          <path d="M24 8L14 16L24 24" />
        </svg>
      </div>

      {/* 3D Tilted Perspective Concentric Orbits (Centered perfectly at 170px/50%) */}
      <div 
        style={{ transform: "perspective(600px) rotateX(76deg)", transformStyle: "preserve-3d" }}
        className="absolute left-1/2 top-[180px] -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] flex items-center justify-center z-10 pointer-events-none"
      >
        {/* Outer Ring Orbit */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
          className="absolute w-[240px] h-[240px] rounded-full border-2 border-dashed border-sky-400/40 shadow-[0_0_15px_rgba(56,189,248,0.12)]"
        >
          {outerOrbit.map((item, idx) => {
            const rad = (item.angle * Math.PI) / 180;
            const radius = 120;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Counter spin & tilt correction */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                  style={{ rotateX: -76 }}
                  className={`flex items-center justify-center ${item.color} pointer-events-auto transition-transform hover:scale-110`}
                >
                  <item.component size={18} />
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* Middle Ring Orbit */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
          className="absolute w-[180px] h-[180px] rounded-full border-2 border-dotted border-slate-400/30 shadow-[0_0_12px_rgba(0,0,0,0.02)]"
        >
          {middleOrbit.map((item, idx) => {
            const rad = (item.angle * Math.PI) / 180;
            const radius = 90;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Counter spin & tilt correction */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  style={{ rotateX: -76 }}
                  className={`flex items-center justify-center ${item.color} pointer-events-auto transition-transform hover:scale-110`}
                >
                  <item.component size={18} />
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* Inner Ring Orbit */}
        <div className="absolute w-[120px] h-[120px] rounded-full border-2 border-solid border-sky-400/20" />
      </div>
    </div>
  );
}

export default function MinimalistFeed() {
  // --- CONFIG: DEMO PROJECT FILES ---
  // Taruh file demo kamu (video .mp4 atau foto .jpg/.png) di folder "public/".
  // Masukkan path-nya di bawah ini (contoh: "/demo-booksaw.mp4" atau "/booksaw.png").
  // Jika dikosongkan "", maka web akan otomatis memakai animasi widget default.
  const DEMOS = {
    vibelingo: "/vibelingo-demo.mp4",
    dermascan: "/dermascanAI-demo.mp4",
    cardetector: "",
    booksaw: "",
    emotion: "",
  };

  const listVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <div className="w-full flex flex-col space-y-8">
      {/* Main Feed Container */}
      <motion.div
        variants={listVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8 flex-1"
      >
        {/* Section: Profile Hero (High Contrast Light Glassmorphism) */}
        <motion.section variants={itemVariants} id="home" className="space-y-5 bg-white/90 border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.04)] backdrop-blur-md rounded-2xl p-6">
          <div className="flex items-center gap-5">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md transition-transform duration-300 hover:scale-105">
              <Image
                src="/avatar.jpg"
                alt="Aisha's Cartoon Avatar"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div>
              <Magnetic range={50} strength={0.4}>
                <h2 className="text-2xl font-black text-slate-950 cursor-pointer select-none">
                  Aisha Utwa
                </h2>
              </Magnetic>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-950 leading-tight">
            Hi, I'm Aisha <br />
            <span className="text-slate-600 font-normal text-xl sm:text-2xl">
              I'm a <TypingTitle />
            </span>
          </h1>

          <p className="text-sm text-slate-700 font-medium leading-relaxed max-w-2xl">
            Undergraduate student of Informatics Engineering at Universitas Darussalam Gontor. Passionate about building practical, intelligent systems and scalable web applications.
          </p>

          <div className="pt-2 print:hidden">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:text-sky-700 transition-all hover:bg-sky-500/5 hover:border-sky-300/40 active:scale-95 shadow-sm"
            >
              View Projects <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.section>

        {/* Section: Orbiting Skills Centerpiece (Centered Layout) */}
        <motion.section variants={itemVariants} className="bg-white/90 border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.04)] backdrop-blur-md rounded-2xl p-6 flex flex-col items-center print:hidden">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block text-center mb-1">
            Technology Map
          </span>
          <TechTreeWidget />
        </motion.section>

        {/* Section: Academic Timelines */}
        <motion.section variants={itemVariants} id="experience" className="bg-white/90 border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.04)] backdrop-blur-md rounded-2xl p-6 space-y-4">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Briefcase size={12} className="text-sky-600" /> Experiences
          </h2>

          <div className="space-y-4">
            {/* Exp 1 */}
            <div className="relative pl-5 border-l border-slate-200 last:border-0 pb-1">
              <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-sky-500 ring-4 ring-white" />
              <p className="text-sm font-bold text-slate-900 leading-none">HMP Association Head</p>
              <p className="text-xs text-slate-400 mt-1">UNIDA Gontor • Jul 2024 - Jul 2025</p>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                Led 60 members across divisions, structured strategic goals, and hosted workshops for 100+ students.
              </p>
            </div>
            {/* Exp 2 */}
            <div className="relative pl-5 border-l border-slate-200 last:border-0 pb-1">
              <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-indigo-500 ring-4 ring-white" />
              <p className="text-sm font-bold text-slate-900 leading-none">Laboratory Assistant</p>
              <p className="text-xs text-slate-400 mt-1">Informatics Eng. • Oct 2023 - Present</p>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                Managed lab infrastructure and assets, coordinating usage for informatics courses.
              </p>
            </div>
            {/* Exp 3 */}
            <div className="relative pl-5 border-l border-slate-200 last:border-0 pb-1">
              <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-teal-500 ring-4 ring-white" />
              <p className="text-sm font-bold text-slate-900 leading-none">Teaching Assistant</p>
              <p className="text-xs text-slate-400 mt-1">UNIDA Gontor • May 2024 - Apr 2025</p>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                Mentored first-year informatics students in programming fundamentals, architecture, and coding debugging.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Section: Selected Projects (Magnification Pop-Out Hover Animations) */}
        <motion.section variants={itemVariants} id="projects" className="space-y-4">
          <div className="flex flex-col">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Terminal size={12} className="text-sky-600" /> Projects
            </h2>
            <span className="text-[10px] text-slate-400 mt-0.5">Swipe horizontally to explore selected works</span>
          </div>

          <div className="projects-list-container flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6 pt-2 hide-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6">
            {/* Project 1: VibeLingo */}
            <TiltCard className="w-[290px] sm:w-[320px] shrink-0 snap-start flex flex-col border border-slate-200 bg-white/90 hover:border-sky-400/50 hover:shadow-sky-100/50 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              {/* Demo Top Section */}
              <div className="relative w-full h-[140px] bg-slate-900/5 flex items-center justify-center overflow-hidden border-b border-slate-100">
                <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 to-indigo-500/5 opacity-40" />
                {DEMOS.vibelingo ? (
                  DEMOS.vibelingo.endsWith(".mp4") ? (
                    <video
                      src={DEMOS.vibelingo}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={DEMOS.vibelingo}
                      alt="VibeLingo Demo"
                      fill
                      className="object-cover"
                    />
                  )
                ) : (
                  <div className="scale-110">
                    <WaveformWidget />
                  </div>
                )}
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-white/80 border border-slate-200 text-[8px] font-mono text-purple-700 font-bold z-10">
                  LIVE VISUALIZER
                </div>
              </div>

              {/* Info Bottom Section */}
              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold text-purple-700 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
                      AI LANGUAGE
                    </span>
                    <a
                      href="https://github.com/aishaura/VibeLingo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800"
                    >
                      <Github size={12} />
                    </a>
                  </div>

                  <a
                    href="https://vibelingo-five.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-1 mt-2 w-fit hover:underline"
                  >
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1 group-hover/link:text-sky-600 transition-colors">
                      VibeLingo <ExternalLink size={10} className="opacity-45" />
                    </h3>
                  </a>
                  <p className="text-[10px] text-slate-700 mt-1 leading-relaxed">
                    Language learning platform over 22 languages utilizing Gemini 1.5 Multimodal API and Speech scoring algorithms.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <TechTag name="Next.js" />
                  <TechTag name="Gemini API" />
                  <TechTag name="Web Speech" />
                  <TechTag name="Supabase" />
                </div>
              </div>
            </TiltCard>

            {/* Project 2: DermaScan AI */}
            <TiltCard className="w-[290px] sm:w-[320px] shrink-0 snap-start flex flex-col border border-slate-200 bg-white/90 hover:border-sky-400/50 hover:shadow-sky-100/50 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              {/* Demo Top Section */}
              <div className="relative w-full h-[140px] bg-slate-900/5 flex items-center justify-center overflow-hidden border-b border-slate-100">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-blue-500/5 opacity-40" />
                {DEMOS.dermascan ? (
                  DEMOS.dermascan.endsWith(".mp4") ? (
                    <video
                      src={DEMOS.dermascan}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={DEMOS.dermascan}
                      alt="DermaScan AI Demo"
                      fill
                      className="object-cover"
                    />
                  )
                ) : (
                  <div className="scale-110">
                    <RadarWidget />
                  </div>
                )}
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-white/80 border border-slate-200 text-[8px] font-mono text-cyan-700 font-bold z-10">
                  DIAGNOSTIC RADAR
                </div>
              </div>

              {/* Info Bottom Section */}
              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold text-cyan-700 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
                      MLOPS SCANNER
                    </span>
                    <a
                      href="https://github.com/aishaura"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800"
                    >
                      <Github size={12} />
                    </a>
                  </div>

                  <a
                    href="https://astrogurldev-skin-disease-k8s.hf.space/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-1 mt-2 w-fit hover:underline"
                  >
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1 group-hover/link:text-sky-600 transition-colors">
                      DermaScan AI <ExternalLink size={10} className="opacity-45" />
                    </h3>
                  </a>
                  <p className="text-[10px] text-slate-700 mt-1 leading-relaxed">
                    Containerized DINOv2 skin detection engine featuring Flask, auto-scaling Kubernetes cluster, and Grafana system graphs.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <TechTag name="Python" />
                  <TechTag name="Kubernetes" />
                  <TechTag name="Docker" />
                  <TechTag name="Grafana" />
                </div>
              </div>
            </TiltCard>

            {/* Project 3: YOLOv8 Car Detection */}
            <TiltCard className="w-[290px] sm:w-[320px] shrink-0 snap-start flex flex-col border border-slate-200 bg-white/90 hover:border-sky-400/50 hover:shadow-sky-100/50 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              {/* Demo Top Section */}
              <div className="relative w-full h-[140px] bg-slate-900/5 flex items-center justify-center overflow-hidden border-b border-slate-100">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-teal-500/5 opacity-40" />
                {DEMOS.cardetector ? (
                  DEMOS.cardetector.endsWith(".mp4") ? (
                    <video
                      src={DEMOS.cardetector}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={DEMOS.cardetector}
                      alt="Car Detection Demo"
                      fill
                      className="object-cover"
                    />
                  )
                ) : (
                  <div className="scale-100">
                    <CameraScanWidget />
                  </div>
                )}
                <div className="absolute bottom-3 left-3.5 px-2 py-0.5 rounded bg-white/80 border border-slate-200 text-[8px] font-mono text-emerald-700 font-bold z-10">
                  COMPUTER VISION FEED
                </div>
              </div>

              {/* Info Bottom Section */}
              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      COMPUTER VISION
                    </span>
                    <a
                      href="https://github.com/aishaura/YOLOv8-car-tracking"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800"
                    >
                      <Github size={12} />
                    </a>
                  </div>

                  <a
                    href="https://github.com/aishaura/YOLOv8-car-tracking"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-1 mt-2 w-fit hover:underline"
                  >
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1 group-hover/link:text-sky-600 transition-colors">
                      Car Detection <ExternalLink size={10} className="opacity-45" />
                    </h3>
                  </a>
                  <p className="text-[10px] text-slate-700 mt-1 leading-relaxed">
                    Vehicle tracking pipelines utilizing YOLOv8 COCO models. Outputs bounding boxes and tracker logs over videos.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <TechTag name="YOLOv8" />
                  <TechTag name="OpenCV" />
                  <TechTag name="Python" />
                </div>
              </div>
            </TiltCard>

            {/* Project 4: BookSaw Bookstore Website */}
            <TiltCard className="w-[290px] sm:w-[320px] shrink-0 snap-start flex flex-col border border-slate-200 bg-white/90 hover:border-sky-400/50 hover:shadow-sky-100/50 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              {/* Demo Top Section */}
              <div className="relative w-full h-[140px] bg-slate-900/5 flex items-center justify-center overflow-hidden border-b border-slate-100">
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 to-yellow-500/5 opacity-40" />
                {DEMOS.booksaw ? (
                  DEMOS.booksaw.endsWith(".mp4") ? (
                    <video
                      src={DEMOS.booksaw}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={DEMOS.booksaw}
                      alt="BookSaw Website Demo"
                      fill
                      className="object-cover"
                    />
                  )
                ) : (
                  <div className="scale-100">
                    <BookShelfWidget />
                  </div>
                )}
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-white/80 border border-slate-200 text-[8px] font-mono text-amber-700 font-bold z-10">
                  CATALOG LANDING PAGE
                </div>
              </div>

              {/* Info Bottom Section */}
              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                      WEB DEVELOPMENT
                    </span>
                    <a
                      href="https://github.com/aishaura/BookSaw-Project-Website"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800"
                    >
                      <Github size={12} />
                    </a>
                  </div>

                  <a
                    href="https://github.com/aishaura/BookSaw-Project-Website"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-1 mt-2 w-fit hover:underline"
                  >
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1 group-hover/link:text-sky-600 transition-colors">
                      BookSaw Website <ExternalLink size={10} className="opacity-45" />
                    </h3>
                  </a>
                  <p className="text-[10px] text-slate-700 mt-1 leading-relaxed">
                    Custom-built bookstore catalog layout featuring responsive slideshows, category filters, and an optimized mobile shopping UI.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <TechTag name="HTML5" />
                  <TechTag name="CSS3" />
                  <TechTag name="Bootstrap 5" />
                  <TechTag name="JavaScript" />
                </div>
              </div>
            </TiltCard>

            {/* Project 5: Mini Project Emotion Detection */}
            <TiltCard className="w-[290px] sm:w-[320px] shrink-0 snap-start flex flex-col border border-slate-200 bg-white/90 hover:border-sky-400/50 hover:shadow-sky-100/50 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              {/* Demo Top Section */}
              <div className="relative w-full h-[140px] bg-slate-900/5 flex items-center justify-center overflow-hidden border-b border-slate-100">
                <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 to-cyan-500/5 opacity-40" />
                {DEMOS.emotion ? (
                  DEMOS.emotion.endsWith(".mp4") ? (
                    <video
                      src={DEMOS.emotion}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={DEMOS.emotion}
                      alt="Emotion Detection Demo"
                      fill
                      className="object-cover"
                    />
                  )
                ) : (
                  <div className="scale-100">
                    <EmotionDetectionWidget />
                  </div>
                )}
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-white/80 border border-slate-200 text-[8px] font-mono text-sky-700 font-bold z-10">
                  FACIAL EXPRESSION SCAN
                </div>
              </div>

              {/* Info Bottom Section */}
              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold text-sky-700 bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">
                      DEEP LEARNING
                    </span>
                    <a
                      href="https://github.com/aishaura/MiniProjectEmotionDetection"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800"
                    >
                      <Github size={12} />
                    </a>
                  </div>

                  <a
                    href="https://github.com/aishaura/MiniProjectEmotionDetection"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-1 mt-2 w-fit hover:underline"
                  >
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1 group-hover/link:text-sky-600 transition-colors">
                      Emotion Detection <ExternalLink size={10} className="opacity-45" />
                    </h3>
                  </a>
                  <p className="text-[10px] text-slate-700 mt-1 leading-relaxed">
                    Facial emotion detection pipeline that processes images and camera inputs using OpenCV and trained Convolutional Neural Networks (CNNs).
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  <TechTag name="Python" />
                  <TechTag name="OpenCV" />
                  <TechTag name="CNN" />
                  <TechTag name="TensorFlow" />
                </div>
              </div>
            </TiltCard>
          </div>
        </motion.section>

        {/* Section: Academic Credentials */}
        <motion.section variants={itemVariants} id="skills" className="bg-white/90 border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.04)] backdrop-blur-md rounded-2xl p-6 space-y-4">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <GraduationCap size={12} className="text-sky-600" /> Academic & Credentials
          </h2>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
              <div>
                <p className="font-bold text-slate-900">Universitas Darussalam Gontor</p>
                <p className="text-xs text-slate-600">Bachelor of Informatics Engineering</p>
              </div>
              <span className="text-[10px] font-bold text-sky-800 bg-sky-500/10 px-2 py-0.5 rounded-full">
                GPA: 3.89
              </span>
            </div>

            <div className="flex justify-between items-center text-sm pt-1">
              <div>
                <p className="font-bold text-slate-900">Belajar Dasar Data Science</p>
                <p className="text-xs text-slate-600">Dicoding Certificate</p>
              </div>
              <span className="text-xs text-slate-500">2024</span>
            </div>
          </div>
        </motion.section>

        {/* Section: Skills Tag Cloud (With Hover scale + active bounce) */}
        <motion.section variants={itemVariants} className="space-y-3">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Code2 size={12} className="text-sky-600" /> Technical Skills
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {[
              "JavaScript",
              "TypeScript",
              "Python",
              "Flask",
              "React.js",
              "Next.js",
              "Tailwind",
              "MySQL",
              "Firebase",
              "Supabase",
              "Docker",
              "Git",
              "GitHub",
              "Figma",
              "Deep Learning",
            ].map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.08, y: -2, borderColor: "#0284c7", backgroundColor: "rgba(14,165,233,0.06)", color: "#0369a1" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200/90 text-slate-700 cursor-pointer shadow-sm select-none"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.section>

        {/* Section: Contact & Social Collaborate (CV Auto-download fixed) */}
        <motion.section variants={itemVariants} id="contact" className="bg-gradient-to-br from-sky-50 to-white border border-sky-100 shadow-[0_10px_35px_rgba(14,165,233,0.05)] rounded-2xl p-6 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BookOpen size={13} className="text-sky-600" /> Let's Collaborate
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Currently located in East Java, Indonesia. Open to software engineering & AI opportunities.
            </p>
          </div>

          <CopyEmailButton email="aishautwa17@gmail.com" />

          {/* Inline links */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            <a
              href="https://github.com/aishaura"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:shadow-sm text-xs font-bold transition-all duration-300"
            >
              <Github size={14} />
              <span>Github</span>
            </a>
            <a
              href="https://www.linkedin.com/in/aisha-utwa-haura-karimah-020900281/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:shadow-sm text-xs font-bold transition-all duration-300"
            >
              <Linkedin size={14} className="text-sky-600" />
              <span>LinkedIn</span>
            </a>
            <a
              href="/resume.pdf"
              download="CV_Aisha_Utwa.pdf"
              className="flex items-center justify-center gap-1.5 p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:shadow-sm text-xs font-bold transition-all duration-300 print:hidden"
            >
              <Download size={14} className="text-sky-600" />
              <span>Download CV</span>
            </a>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}
