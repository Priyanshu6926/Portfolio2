'use client';

import { motion, useInView, animate } from 'framer-motion';
import { useRef, useEffect } from 'react';
import IDCard3D from './IDCard3D';
import { Github, Linkedin, Mail, Sparkles, Building2 } from 'lucide-react';

function Counter({ from, to, text, suffix = "", decimals = 0 }: { from: number, to: number, text: string, suffix?: string, decimals?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView && nodeRef.current) {
      const controls = animate(from, to, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = value.toFixed(decimals) + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [from, to, inView, suffix, decimals]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center p-5 bg-white/[0.03] rounded-2xl border border-white/10 backdrop-blur-sm shadow-xl"
    >
      <span ref={nodeRef} className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">
        {from.toFixed(decimals)}{suffix}
      </span>
      <span className="mt-2 text-xs text-gray-400 uppercase tracking-widest font-semibold text-center">{text}</span>
    </motion.div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full py-24 px-6 md:px-12 lg:px-24 bg-[#02050b] overflow-hidden border-t border-white/5">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(167,139,250,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:100%_72px] opacity-70 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Column: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs font-mono text-indigo-300 uppercase tracking-widest mb-4 w-max">
              <Sparkles className="w-3.5 h-3.5" />
              Software Engineer Candidate
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">
              Engineering web apps with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">precision & speed</span>
            </h2>

            {/* Current Position Tag */}
            <div className="mb-6 p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-300 shrink-0">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-cyan-400">Current Role</p>
                <p className="text-sm font-bold text-white">Web Developer Intern @ Bluestock Fintech</p>
              </div>
            </div>

            <div className="space-y-4 text-base md:text-lg text-gray-300 leading-relaxed mb-8">
              <p>
                I am a pre-final year <strong className="text-white">B.Tech IT student at KJ Somaiya College of Engineering</strong>, focused on full-stack web architecture, reactive user interfaces, and generative AI integrations.
              </p>
              <p>
                I prioritize writing clean, maintainable TypeScript code, building resilient server-side endpoints, and creating high-impact user experiences that convert.
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href="https://github.com/Priyanshu6926"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-200 hover:text-white transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/priyanshu-shingole-32a82a296"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-400/20 text-xs font-semibold text-blue-300 transition-all"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="mailto:priyanshushingole@gmail.com"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-400/20 text-xs font-semibold text-indigo-300 transition-all"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
              <Counter from={0} to={8} text="Shipped Apps" suffix="+" />
              <Counter from={0} to={8.8} text="CGPA" suffix="/10" decimals={1} />
              <Counter from={0} to={1} text="Active Internship" suffix="+" />
              <Counter from={0} to={12} text="Core Stacks" suffix="+" />
            </div>
          </motion.div>

          {/* Right Column: 3D ID Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full h-full flex items-center justify-center"
          >
            <IDCard3D />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
