'use client';

import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#010308] text-white border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.06)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-black text-sm shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                PS
              </span>
              <span className="font-bold text-lg text-white">
                Priyanshu Shingole<span className="text-cyan-400">.</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-md leading-relaxed">
              Full-Stack Developer & B.Tech IT Student building performant web products with React, Next.js, Node.js, and GenAI integrations. Open for software development internships.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Internship Roles (2026)
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold mb-4">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Featured Projects</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Background</a></li>
              <li><a href="#skills" className="hover:text-white transition-colors">Technical Skills</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Experience</a></li>
              <li><a href="#education" className="hover:text-white transition-colors">Education & Credentials</a></li>
            </ul>
          </div>

          {/* Col 3: Connect & Socials */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-indigo-300 font-bold mb-4">Connect & Profiles</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://github.com/Priyanshu6926"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                  GitHub: @Priyanshu6926
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/priyanshu-shingole-32a82a296"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  LinkedIn: Priyanshu Shingole
                </a>
              </li>
              <li>
                <a
                  href="mailto:priyanshushingole@gmail.com"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-indigo-400" />
                  priyanshushingole@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Priyanshu Shingole. Built with Next.js, Tailwind CSS & Framer Motion.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Scroll back to top"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
