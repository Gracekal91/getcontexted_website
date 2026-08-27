"use client";
import { Star, Quote, ArrowRight } from "lucide-react";

const testimonials = [
  {
    id: "t1",
    name: "Mrs. Amara Diallo",
    title: "Secondary School Teacher, Dakar",
    text: "GetContexted has completely changed how I monitor my students. I can now see exactly where each child is struggling in real time and intervene before they fall behind. The progress dashboard is a game changer.",
    stars: 5,
  },
  {
    id: "t2",
    name: "David Mensah",
    title: "Parent of 2 Students, Accra",
    text: "As a parent, I always worried about whether my kids actually understood their lessons. Now I can check their progress every day. The AI never gives wrong answers and keeps explanations simple and clear.",
    stars: 5,
  },
  {
    id: "t3",
    name: "Naledi Khumalo",
    title: "Grade 11 Student, Johannesburg",
    text: "I used to dread exam season. With GetContexted, I practiced my actual past papers with step-by-step explanations. My maths grade went from 54% to 81% in one term. This app literally changed my life.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#065ac7]/6 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-5">
            <div className="pill-badge">Testimonials</div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            What Our Users Say
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              id={`testimonial-${t.id}`}
              className="glass-card rounded-2xl p-7 flex flex-col relative group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Quote icon badge */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#065ac7] to-[#1d70e0] flex items-center justify-center mb-5 shadow-lg shadow-blue-500/30">
                <Quote size={16} className="text-white" />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} size={14} className="star fill-current" />
                ))}
              </div>

              {/* Text */}
              <p className="text-[#8892a4] text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-[#5a6478] text-xs mt-0.5">{t.title}</div>
                </div>
                {/* decorative large quote */}
                <div className="text-4xl font-black text-white/4 select-none leading-none">&rdquo;</div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="flex justify-center mt-12">
          <button
            id="testimonials-view-all"
            className="btn-outline gap-3"
          >
            View All Reviews
            <div className="icon-circle-btn w-8 h-8">
              <ArrowRight size={14} className="text-white" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
