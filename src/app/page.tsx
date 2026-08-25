import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0c]">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
