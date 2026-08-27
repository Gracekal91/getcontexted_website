"use client";
import Image from "next/image";
import { Calendar, Tag, ArrowRight } from "lucide-react";

const posts = [
  {
    id: "b1",
    image: "/blog_student_v2.png",
    category: "AI Learning",
    date: "Aug 14, 2026",
    title: "How AI Tutors Are Replacing Rote Learning in African Schools",
    excerpt:
      "Students across Sub-Saharan Africa are ditching memorization for understanding, thanks to AI tutors built on their own textbooks.",
  },
  {
    id: "b2",
    image: "/blog_teacher_v2.png",
    category: "Educator Insights",
    date: "Aug 8, 2026",
    title: "Teachers Are Now Using Real-Time Data to Intervene Before Students Fail",
    excerpt:
      "Progress tracking isn't just for report cards anymore. See how classroom teachers are using live dashboards to catch struggles early.",
  },
  {
    id: "b3",
    image: "/blog_exam_v2.png",
    category: "Exam Prep",
    date: "Jul 30, 2026",
    title: "Past Exam Practice With AI: The Strategy That's Raising Grades by 30%",
    excerpt:
      "A new study shows that students who practice past exams with step-by-step AI explanations outperform peers by nearly 30 percentage points.",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="relative py-28 section-glow overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#065ac7]/6 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-5">
            <div className="pill-badge">Our Blog</div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Real World Strategies
            <br />
            <span className="gradient-text">That Deliver Results</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <article
              key={post.id}
              id={`blog-post-${post.id}`}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Cover image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141a] via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1.5 text-xs text-[#6cb0ff]">
                    <Tag size={11} />
                    {post.category}
                  </div>
                  <span className="text-white/10">|</span>
                  <div className="flex items-center gap-1.5 text-xs text-[#5a6478]">
                    <Calendar size={11} />
                    {post.date}
                  </div>
                </div>

                <h3 className="text-white font-bold text-base leading-snug mb-2 group-hover:text-[#6cb0ff] transition-colors">
                  {post.title}
                </h3>
                <p className="text-[#5a6478] text-xs leading-relaxed mb-5">{post.excerpt}</p>

                <div className="flex justify-end">
                  <div className="icon-circle-btn">
                    <ArrowRight size={14} className="text-white" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
