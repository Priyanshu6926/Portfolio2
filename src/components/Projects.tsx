'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Globe, Sparkles, FolderGit2 } from 'lucide-react';
import Image from 'next/image';

interface Project {
  id: number;
  title: string;
  category: string;
  filterTag: 'all' | 'ai' | 'fullstack' | 'frontend';
  image: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  liveLink?: string;
  repoLink?: string;
  status: 'Production Live' | 'Live Web App' | 'Featured Case Study' | 'Portfolio App';
}

const projects: Project[] = [
  {
    id: 1,
    title: 'AI Interview Prep Platform',
    category: 'MERN Stack / Gemini AI API',
    filterTag: 'ai',
    image: '/projects/ai_interview.png',
    summary: 'Intelligent interview readiness portal delivering automated mock interviews, answer evaluation, score analytics, and progress tracking.',
    highlights: [
      'Engineered structured prompt pipelines with Google Gemini API for accurate feedback',
      'Built a responsive dashboard with role-specific questions and domain mock tests',
      'Deployed frontend on Vercel with scalable backend API architecture'
    ],
    techStack: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Tailwind CSS'],
    liveLink: 'https://ai-neural-systems-client.vercel.app',
    repoLink: 'https://github.com/Priyanshu6926',
    status: 'Live Web App'
  },
  {
    id: 2,
    title: 'Smart Attendance Automation',
    category: 'Firebase / Realtime Cloud / JS',
    filterTag: 'fullstack',
    image: '/projects/smart_attendance.png',
    summary: 'Cloud-backed student attendance management system simplifying student verification, attendance records, and analytics.',
    highlights: [
      'Configured Firebase realtime database schema for low-latency queries',
      'Designed admin dashboards with multi-filter search and session record management',
      'Hosted on Netlify with custom domain routing and CI/CD'
    ],
    techStack: ['JavaScript', 'Firebase Realtime DB', 'HTML5', 'CSS3', 'Netlify'],
    liveLink: 'https://student-attendance001.netlify.app/',
    repoLink: 'https://github.com/Priyanshu6926',
    status: 'Production Live'
  },
  {
    id: 3,
    title: '3D Interactive Portfolio',
    category: 'Next.js 16 / Three.js / Framer Motion',
    filterTag: 'frontend',
    image: '/projects/creative_portfolio.png',
    summary: 'Modern software engineer portfolio featuring a 120-frame canvas sequence, interactive Three.js 3D viewport, and dark glassmorphic design.',
    highlights: [
      'Implemented high-performance canvas scrollytelling with requestAnimationFrame',
      'Built custom 3D card and orbital stack using Three.js / React Three Fiber',
      'Configured EmailJS contact integration with form verification'
    ],
    techStack: ['Next.js', 'TypeScript', 'Three.js', 'Framer Motion', 'Tailwind CSS v4'],
    liveLink: 'https://priyanshu-shingole.vercel.app',
    repoLink: 'https://github.com/Priyanshu6926/Portfolio2',
    status: 'Portfolio App'
  },
  {
    id: 4,
    title: 'Travel & Destination Explorer',
    category: 'Full-Stack Web Design / MongoDB',
    filterTag: 'fullstack',
    image: '/projects/travel_tourism.png',
    summary: 'Tourism portal focused on destination package discovery, itinerary booking UX, and structured MongoDB data models.',
    highlights: [
      'Designed responsive catalog views for popular domestic and global destinations',
      'Structured MongoDB schemas for travel packages, reviews, and bookings',
      'Created intuitive enquiry workflow with form input validation'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'MongoDB', 'Express'],
    liveLink: 'https://github.com/Priyanshu6926',
    repoLink: 'https://github.com/Priyanshu6926',
    status: 'Featured Case Study'
  },
];

const filterTabs = [
  { label: 'All Projects', value: 'all' },
  { label: 'AI & Machine Learning', value: 'ai' },
  { label: 'Full-Stack Apps', value: 'fullstack' },
  { label: 'Frontend & 3D', value: 'frontend' },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ai' | 'fullstack' | 'frontend'>('all');

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.filterTag === activeFilter);

  return (
    <section id="projects" className="relative min-h-screen bg-black text-white py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(17,24,39,0.8)_0%,rgba(0,0,0,1)_100%)]" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/20 text-xs font-mono text-purple-300 uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Featured Engineering
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white">
              Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">Projects</span>
            </h2>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value as Project['filterTag'])}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeFilter === tab.value
                    ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <AnimatePresence>
            {filteredProjects.map((project, i) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative min-h-[460px] rounded-3xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-indigo-400/40 transition-all duration-500 flex flex-col justify-between"
              >
                {/* Project Image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-40 group-hover:opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/30" />
                </div>

                {/* Status Badge */}
                <div className="relative z-10 p-6 flex justify-between items-start">
                  <span className="text-xs font-mono tracking-widest text-cyan-300 font-bold uppercase bg-black/50 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-bold tracking-wider uppercase text-gray-200">
                    <Globe className="w-3 h-3 text-cyan-400" />
                    <span>{project.status}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-6 md:p-8 mt-auto">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Highlights list */}
                  <ul className="space-y-1.5 mb-5">
                    {project.highlights.slice(0, 2).map((highlight) => (
                      <li key={highlight} className="text-xs md:text-sm text-gray-400 flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 text-xs rounded-md bg-white/10 text-gray-300 border border-white/10 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-xs font-bold hover:bg-cyan-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                      >
                        Live Demo
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 transition-all"
                      >
                        Source Code
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More on GitHub Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center p-8 rounded-3xl bg-gradient-to-r from-purple-950/20 via-white/[0.02] to-cyan-950/20 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="text-left">
            <h4 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-cyan-400" />
              Looking for more code samples & repositories?
            </h4>
            <p className="text-sm text-gray-400">Explore open source contributions, mini-tools, and experimental web apps on GitHub.</p>
          </div>
          <a
            href="https://github.com/Priyanshu6926"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-white text-black font-bold text-sm hover:bg-cyan-200 transition-colors shrink-0 flex items-center gap-2"
          >
            <Github className="w-4 h-4" />
            Visit GitHub Profile
          </a>
        </motion.div>

      </div>
    </section>
  );
}
