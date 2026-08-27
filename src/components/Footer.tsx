"use client";
import { useState } from "react";
import { ArrowRight, BookOpen, Loader2, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="relative pt-20 pb-8 bg-[#0a0a0c] border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-[#065ac7]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Newsletter Banner */}
        <div className="glass-card rounded-3xl p-8 lg:p-12 mb-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 z-10">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#065ac7]/10 to-transparent pointer-events-none" />
          <div className="relative z-10 max-w-lg">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
              Get the latest learning insights
            </h3>
            <p className="text-[#8892a4] text-sm">
              Subscribe to our newsletter for tips on AI in education, new features, and study strategies.
            </p>
          </div>
          <div className="relative z-10 w-full md:w-[400px]">
            {status === "success" ? (
              <div className="flex items-center gap-3 bg-[#065ac7]/20 border border-[#065ac7]/50 p-4 rounded-xl text-white">
                <CheckCircle2 className="text-[#6cb0ff]" size={20} />
                <span className="text-sm">Thanks for subscribing!</span>
              </div>
            ) : (
              <form className="relative" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-full py-4 pl-6 pr-16 text-sm text-white focus:outline-none focus:border-[#065ac7] transition-colors"
                  required
                  disabled={status === "loading"}
                />
                <button 
                  type="submit" 
                  disabled={status === "loading"}
                  className="absolute right-2 top-2 icon-circle-btn w-10 h-10 disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <Loader2 size={16} className="text-white animate-spin" />
                  ) : (
                    <ArrowRight size={16} className="text-white" />
                  )}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="text-red-400 text-xs mt-2 ml-4">Something went wrong. Please try again.</p>
            )}
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          {/* Brand Col */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="#home" className="flex items-center gap-2.5 group mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#065ac7] to-[#1d70e0] flex items-center justify-center">
                <BookOpen size={16} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight">
                <span className="text-white">Get</span>
                <span className="gradient-text-blue">Contexted</span>
              </span>
            </Link>
            <p className="text-[#5a6478] text-sm leading-relaxed max-w-xs mb-8">
              Empowering students and educators across Africa with intelligent, textbook-grounded AI tutoring that drives real academic progress.
            </p>
            <div className="flex items-center gap-4">
              {[
                { name: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { name: "Twitter", path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" },
                { name: "Instagram", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M6.5 6.5h11a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-11a5 5 0 0 1-5-5v-11a5 5 0 0 1 5-5z" },
                { name: "LinkedIn", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" },
              ].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#8892a4] hover:text-white hover:bg-[#065ac7] hover:border-[#065ac7] transition-all"
                  aria-label={icon.name}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {icon.name === "LinkedIn" && <circle cx="4" cy="4" r="2" />}
                    <path d={icon.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links Cols */}
          <div>
            <h4 className="text-white font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "#home" },
                { name: "About Us", href: "#about" },
                { name: "Features", href: "#features" },
                { name: "Testimonials", href: "#testimonials" },
                { name: "Blog", href: "#blog" }
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-[#5a6478] text-sm hover:text-[#6cb0ff] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-5">Platform</h4>
            <ul className="space-y-3">
              {["For Students", "For Parents", "For Teachers", "School Admin", "Case Studies"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#5a6478] text-sm hover:text-[#6cb0ff] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-5">Legal</h4>
            <ul className="space-y-3">
              {["Terms & Conditions", "Privacy Policy", "Cookie Policy", "Accessibility"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#5a6478] text-sm hover:text-[#6cb0ff] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[#5a6478] text-xs">
            &copy; {new Date().getFullYear()} GetContexted. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-[#5a6478] text-xs">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
