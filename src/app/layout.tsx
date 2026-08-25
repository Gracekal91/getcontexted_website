import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GetContexted — AI Tutor Built on Your Textbooks",
  description:
    "GetContexted is an intelligent AI tutoring platform built for students, educators, and parents. Monitor progress, master concepts from your actual textbooks, and ace your past exams — without hallucinations or information overload.",
  keywords: "AI tutor, student learning, progress tracking, textbook AI, exam preparation, education technology",
  openGraph: {
    title: "GetContexted — AI Tutor Built on Your Textbooks",
    description:
      "Intelligent AI tutoring for students and educators. Progress tracking, exam prep, and hallucination-free learning.",
    type: "website",
    siteName: "GetContexted",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
