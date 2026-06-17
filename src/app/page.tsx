import BackgroundGlow from "@/components/BackgroundGlow";
import MinimalistFeed from "@/components/MinimalistFeed";
import FloatingDock from "@/components/FloatingDock";
import MouseTrail from "@/components/MouseTrail";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-[#f0f9ff] text-slate-800 overflow-x-hidden selection:bg-sky-200">
      {/* 1. Canvas-based glowing cursor tail animation */}
      <MouseTrail />

      {/* 2. Interactive mesh gradients backdrop */}
      <BackgroundGlow />

      {/* 3. Centered responsive website container */}
      <main className="relative w-full max-w-4xl mx-auto px-6 sm:px-8 py-12 pb-32 z-10">
        <MinimalistFeed />
      </main>

      {/* 4. Pinned page-bottom floating dock */}
      <FloatingDock />
    </div>
  );
}
