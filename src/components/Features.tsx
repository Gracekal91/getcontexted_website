"use client";
import {
  BookOpen,
  TrendingUp,
  Brain,
  FileCheck,
  Layers,
  Users,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    id: "01",
    icon: BookOpen,
    title: "Textbook-Grounded AI",
    desc: "Our AI is trained exclusively on your school's curriculum — delivering answers that are 100% aligned with what you're studying, with zero made-up content.",
  },
  {
    id: "02",
    icon: TrendingUp,
    title: "Real-Time Progress Tracking",
    desc: "Teachers, parents, and school officers get live dashboards showing each student's strengths, weaknesses, time spent, and concept mastery.",
  },
  {
    id: "03",
    icon: Brain,
    title: "Adaptive AI Tutoring",
    desc: "GetContexted detects where a student struggles and adjusts explanations — simplifying, rephrasing, and using analogies without overwhelming them.",
  },
  {
    id: "04",
    icon: FileCheck,
    title: "Past Exam Practice",
    desc: "Practice with actual past exam papers from your school or board. The AI walks you through answers step-by-step, building exam confidence.",
  },
  {
    id: "05",
    icon: Layers,
    title: "Multiple Learning Modes",
    desc: "Choose between Teach Me, Quiz Me, Revise, or Exam Mode. Each mode adapts the AI's communication style to match the learning objective.",
  },
  {
    id: "06",
    icon: Users,
    title: "Multi-Stakeholder Platform",
    desc: "Separate dashboards for students, teachers, parents, and administrators — everyone gets the right view of the learning journey.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-28 section-glow overflow-hidden">
      {/* Glow left */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full bg-[#065ac7]/8 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-5">
            <div className="pill-badge">Features</div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            Everything Your Students Need
            <br />
            <span className="gradient-text">to Truly Understand</span>
          </h2>
          <p className="text-[#8892a4] max-w-2xl mx-auto text-base leading-relaxed">
            From curriculum-locked AI to real-time teacher insights — GetContexted delivers
            the tools that make the difference between memorizing and truly learning.
          </p>
        </div>

        {/* 3×2 grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.id}
              id={`feature-card-${service.id}`}
              className="glass-card rounded-2xl p-7 group cursor-default relative overflow-hidden"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Background number */}
              <span className="absolute top-4 right-5 text-5xl font-black text-white/3 select-none">
                {service.id}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#065ac7]/25 to-[#1d70e0]/15 border border-[#065ac7]/25 flex items-center justify-center mb-5 group-hover:border-[#065ac7]/60 group-hover:shadow-lg group-hover:shadow-blue-500/10 transition-all duration-300">
                <service.icon size={20} className="text-[#6cb0ff]" />
              </div>

              <h3 className="text-white font-bold text-base mb-2 group-hover:text-[#6cb0ff] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#5a6478] text-sm leading-relaxed mb-5">{service.desc}</p>

              <button
                id={`feature-read-more-${service.id}`}
                className="flex items-center gap-2 text-sm font-medium text-[#6cb0ff] hover:text-white transition-colors group/btn"
              >
                Read More
                <div className="icon-circle-btn w-6 h-6">
                  <ArrowRight size={10} className="text-white" />
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
