import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://priyanshu-shingole.vercel.app"),
  title: "Priyanshu Shingole | Full-Stack Developer & Software Engineer",
  description: "Portfolio of Priyanshu Shingole — B.Tech IT student at KJ Somaiya & Web Developer Intern at Bluestock Fintech building full-stack web applications with React, Next.js, Node.js, MongoDB, and Gemini AI.",
  keywords: [
    "Priyanshu Shingole",
    "Full Stack Developer",
    "Software Development Intern",
    "React Developer",
    "Next.js Portfolio",
    "MERN Stack",
    "Web Developer Intern",
    "KJ Somaiya College of Engineering",
    "Frontend Developer India"
  ],
  authors: [{ name: "Priyanshu Shingole", url: "https://priyanshu-shingole.vercel.app" }],
  creator: "Priyanshu Shingole",
  openGraph: {
    title: "Priyanshu Shingole | Full-Stack Developer & Software Engineer",
    description: "Full-Stack Developer & B.Tech IT student building web applications with React, Next.js, Node.js, and GenAI. Open for software development internships.",
    url: "https://priyanshu-shingole.vercel.app/",
    siteName: "Priyanshu Shingole Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/projects/creative_portfolio.png",
        width: 1200,
        height: 630,
        alt: "Priyanshu Shingole - Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyanshu Shingole | Full-Stack Developer & Software Engineer",
    description: "Full-Stack Developer & B.Tech IT student building web applications with React, Next.js, Node.js, and GenAI. Open for software development internships.",
    images: ["/projects/creative_portfolio.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Priyanshu Shingole",
  "url": "https://priyanshu-shingole.vercel.app",
  "jobTitle": "Web Developer Intern & Full-Stack Engineer",
  "worksFor": {
    "@type": "Organization",
    "name": "Bluestock Fintech"
  },
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "KJ Somaiya College of Engineering"
  },
  "sameAs": [
    "https://github.com/Priyanshu6926",
    "https://www.linkedin.com/in/priyanshu-shingole-32a82a296"
  ],
  "knowsAbout": [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase",
    "Google Gemini API",
    "Tailwind CSS"
  ]
};

import SmoothScrolling from "@/components/SmoothScrolling";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white selection:bg-cyan-400 selection:text-black`}
      >
        <CustomCursor />
        <Navbar />
        <SmoothScrolling>
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}
