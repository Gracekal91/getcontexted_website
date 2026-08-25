"use client";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 section-glow">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-5">
            <div className="pill-badge">Contact Us</div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Ready to <span className="gradient-text">Transform</span> Learning?
          </h2>
        </div>

        {/* 2-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: 3D Brain Visual */}
          <div className="relative h-[400px] lg:h-[500px] flex items-center justify-center animate-float">
            <div className="absolute w-[300px] h-[300px] bg-[#065ac7]/20 blur-[80px] rounded-full" />
            <Image
              src="/brain_visual.png"
              alt="AI Intelligence Brain"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain drop-shadow-[0_0_30px_rgba(6,90,199,0.5)] z-10"
            />
          </div>

          {/* Right: Form */}
          <div className="glass-card rounded-3xl p-8 lg:p-10">
            <h3 className="text-2xl font-bold text-white mb-6">Tell Us Your Goals</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input type="text" placeholder="Full Name" className="form-input" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="email" placeholder="Email Address" className="form-input" required />
                <input type="tel" placeholder="Phone Number" className="form-input" />
              </div>
              <div>
                <select className="form-input appearance-none text-[#8892a4]" defaultValue="">
                  <option value="" disabled>I am a...</option>
                  <option value="student">Student</option>
                  <option value="parent">Parent</option>
                  <option value="educator">Educator / Teacher</option>
                  <option value="school">School Administrator</option>
                </select>
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Tell us about your needs or challenges..."
                  className="form-input resize-none"
                />
              </div>
              <button className="btn-primary w-full justify-between mt-2 py-3.5">
                Submit Request
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center -mr-1">
                  <ArrowRight size={14} className="text-white" />
                </div>
              </button>
            </form>
          </div>
        </div>

        {/* Quick Contact Bar */}
        <div className="grid sm:grid-cols-3 gap-4 lg:gap-6">
          {[
            { icon: Phone, label: "Phone Support", value: "(27)840482861" },
            { icon: Mail, label: "Email Address", value: "grace.kalombo@getcontexted.com" },
            { icon: MapPin, label: "Headquarters", value: "Johannesburg, South Africa" },
          ].map((item, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-[#1d70e0]/10 flex items-center justify-center flex-shrink-0">
                <item.icon size={20} className="text-[#6cb0ff]" />
              </div>
              <div>
                <div className="text-[#5a6478] text-xs font-medium uppercase tracking-wider mb-1">
                  {item.label}
                </div>
                <div className="text-white font-semibold text-sm">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
