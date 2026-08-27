"use client";
import { ArrowRight, Users, GraduationCap, Shield, BarChart2 } from "lucide-react";
import Link from "next/link";

const featureChips = [
  { icon: BarChart2, label: "Progress Tracking", desc: "Real-time visibility into every student's learning journey" },
  { icon: GraduationCap, label: "Textbook-Grounded", desc: "AI trained only on your curriculum — zero hallucinations" },
  { icon: Shield, label: "Safe & Controlled", desc: "Age-appropriate, moderated AI interactions for all learners" },
  { icon: Users, label: "Multi-Role Access", desc: "Dashboards for students, teachers, parents & school officers" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 section-glow overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#065ac7]/8 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="pill-badge">About Us</div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text block */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
              <span className="text-white">Driven by Intelligence.</span>
              <br />
              <span className="gradient-text">Designed for Real Learning.</span>
            </h2>
            <p className="text-[#8892a4] text-base leading-relaxed mb-4">
              GetContexted bridges the gap between students and understanding. Unlike generic AI
              assistants, our platform is built <strong className="text-white">directly from
              your school&apos;s textbooks</strong> — meaning every answer is grounded in your
              curriculum, your syllabus, and your past exams.
            </p>
            <p className="text-[#8892a4] text-base leading-relaxed mb-8">
              Teachers can monitor each student&apos;s struggles in real time. Parents stay informed.
              School officers get holistic reporting — all from a single, beautifully designed
              dashboard.
            </p>
            <a href="https://app.getcontexted.com/" target="_blank" rel="noopener noreferrer" id="about-learn-more" className="btn-primary">
              Get Early Access
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Right: staggered feature chips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featureChips.map((chip, i) => (
              <div
                key={chip.label}
                className="glass-card rounded-2xl p-6 cursor-default"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#065ac7]/30 to-[#1d70e0]/20 border border-[#065ac7]/30 flex items-center justify-center mb-4">
                  <chip.icon size={18} className="text-[#6cb0ff]" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{chip.label}</h3>
                <p className="text-[#5a6478] text-xs leading-relaxed">{chip.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 pt-12 border-t border-white/5">
          {[
            { value: "10K+", label: "Active Students" },
            { value: "500+", label: "Educators Onboard" },
            { value: "98%", label: "Accuracy Rate" },
            { value: "0", label: "Hallucinations" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl lg:text-4xl font-extrabold gradient-text-blue mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-[#5a6478]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
