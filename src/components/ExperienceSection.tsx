'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, ExternalLink, Building2, Laptop } from 'lucide-react';

interface ExperienceItem {
  company: string;
  role: string;
  type: 'Internship' | 'Project Engineering' | 'Leadership';
  duration: string;
  location: string;
  description: string;
  highlights: string[];
  techStack: string[];
  link?: string;
}

const experiences: ExperienceItem[] = [
  {
    company: 'Bluestock Fintech',
    role: 'Web Developer Intern',
    type: 'Internship',
    duration: 'Feb 2026 – Present',
    location: 'Remote / Hybrid, India',
    description: 'Developing high-performance user interfaces and integrating financial data endpoints for modern web fintech solutions.',
    highlights: [
      'Engineered interactive dashboard views and modular UI components using React and Next.js',
      'Integrated RESTful APIs and ensured robust client-side state handling',
      'Participated in code reviews, UI responsiveness audits, and production performance optimizations'
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Git'],
    link: 'https://bluestock.in'
  },
  {
    company: 'RailRadar24 — Geospatial Platform',
    role: 'Lead Full-Stack Engineer',
    type: 'Project Engineering',
    duration: '2026',
    location: 'Open Source / Production',
    description: 'Engineered a real-time Indian Railways telemetry tracking and spatial intelligence platform.',
    highlights: [
      'Implemented real-time train interpolation along route polylines using WGS84 bearing calculations',
      'Integrated OpenTopoData SRTM 30m batch elevation profiling with 24-hour route corridor caching',
      'Developed section speed analytics and live coach rake visualization in Next.js 16 & MapLibre GL'
    ],
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'MapLibre GL', 'Tailwind CSS', 'Vitest'],
    link: 'https://railradar24.onrender.com'
  },
  {
    company: 'AI Interview Prep System',
    role: 'Full-Stack Lead Engineer',
    type: 'Project Engineering',
    duration: 'Jan 2026 – Feb 2026',
    location: 'Open Source / Self-Directed',
    description: 'Designed and deployed an end-to-end AI mock interview preparation platform featuring automated feedback analysis.',
    highlights: [
      'Implemented full MERN architecture with Google Gemini API integrations for intelligent answer evaluation',
      'Built a dashboard for performance tracking, mock questionnaires, and instant interview analytics',
      'Secured backend routes with JWT authentication and configured MongoDB data pipelines'
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'Tailwind CSS'],
    link: 'https://ai-neural-systems-client.vercel.app'
  },
  {
    company: 'Smart Attendance Automation',
    role: 'Full-Stack Developer',
    type: 'Project Engineering',
    duration: '2025',
    location: 'Academic Project',
    description: 'Architected a realtime student attendance portal with instant record updates and administrative monitoring.',
    highlights: [
      'Integrated Firebase realtime database and authentication for multi-role user workflows',
      'Crafted an intuitive administrative panel with dynamic record queries and report exports',
      'Deployed on Netlify with automated CI/CD pipeline'
    ],
    techStack: ['JavaScript', 'Firebase', 'HTML5', 'CSS3', 'Netlify'],
    link: 'https://student-attendance001.netlify.app/'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 90, damping: 14 }
  }
};

export default function ExperienceSection() {
  return (
    <section id="work" className="w-full py-24 px-6 md:px-12 lg:px-24 bg-[#02050b] relative border-t border-white/5 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.04)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0,rgba(255,255,255,0.025)_50%,transparent_100%)] opacity-40 pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs font-mono text-indigo-300 uppercase tracking-widest mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            Career & Development
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
            Work Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Engineering</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Practical experience gained through industry internships and production-grade software initiatives.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          {experiences.map((exp, index) => {
            const isInternship = exp.type === 'Internship';
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative rounded-2xl border p-6 md:p-8 backdrop-blur-xl transition-all duration-300 ${
                  isInternship 
                    ? 'bg-gradient-to-r from-indigo-950/30 via-white/[0.04] to-cyan-950/20 border-indigo-500/30 hover:border-indigo-400/50 shadow-[0_0_30px_rgba(99,102,241,0.12)]' 
                    : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h3 className="text-2xl font-bold text-white tracking-tight">{exp.role}</h3>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                        isInternship
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                      }`}>
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-300">
                      <span className="font-semibold text-indigo-300 flex items-center gap-1.5">
                        {isInternship ? <Building2 className="w-4 h-4 text-indigo-400" /> : <Laptop className="w-4 h-4 text-cyan-400" />}
                        {exp.company}
                      </span>
                      <span className="text-white/20">•</span>
                      <span className="text-gray-400">{exp.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.duration}
                    </span>
                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors"
                        aria-label={`Visit ${exp.company}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-5">
                  {exp.description}
                </p>

                <div className="space-y-2 mb-6">
                  {exp.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Tech stack tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white/5 text-gray-300 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
