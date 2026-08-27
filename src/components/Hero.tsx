"use client";
import Image from "next/image";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_bg.png"
          alt="AI educational background"
          fill
          className="object-cover opacity-30"
          priority
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/60 via-[#0a0a0c]/40 to-[#0a0a0c]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/80 via-transparent to-[#0a0a0c]/80" />
      </div>

      {/* Ambient orbs */}
      <div className="hero-orb w-[600px] h-[600px] bg-[#065ac7]/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-glow-pulse" />
      <div className="hero-orb w-[300px] h-[300px] bg-[#1d70e0]/15 top-20 right-20" style={{ animationDelay: "1s" }} />
      <div className="hero-orb w-[200px] h-[200px] bg-[#065ac7]/10 bottom-40 left-20" style={{ animationDelay: "2s" }} />

      {/* Particle grid */}
      <div className="absolute inset-0 dots-bg opacity-40 z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Pill badge */}
        <div className="flex justify-center mb-8 animate-fade-up">
          <div className="pill-badge">
            <span className="w-2 h-2 rounded-full bg-[#1d70e0] animate-pulse" />
            For Students &amp; Educators - Powered by Real Textbooks
          </div>
        </div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-4xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.08] tracking-tight mb-6 animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          <span className="text-white">Learn Smarter,</span>
          <br />
          <span className="shimmer-text">Never Get Lost</span>
          <br />
          <span className="text-white">Again</span>
        </h1>

        {/* Subtext */}
        <p
          className="text-lg sm:text-xl text-[#8892a4] max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          GetContexted is an AI tutor built directly from your textbooks — it never
          hallucinates, never floods you with information, and adapts to your exact
          learning pace. Teachers, parents &amp; school officers can monitor every student&apos;s
          progress in real time.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: "0.45s" }}
        >
          <a href="https://app.getcontexted.com/" target="_blank" rel="noopener noreferrer" id="hero-get-started" className="btn-primary text-base px-8 py-4">
            Get Started Free
            <ArrowRight size={18} />
          </a>
          <Link href="#about" id="hero-learn-more" className="btn-outline text-base px-8 py-4">
            <div className="icon-circle-btn w-8 h-8">
              <Play size={12} className="text-white ml-0.5" />
            </div>
            See How It Works
          </Link>
        </div>

        {/* Trust badges */}
        <div
          className="flex flex-wrap items-center justify-center gap-6 mt-16 animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          {["Built on real textbooks", "Zero hallucinations", "Past exam practice", "5-star rated"].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-[#5a6478]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1d70e0]" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#5a6478] animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} />
      </div>
    </section>
  );
}
