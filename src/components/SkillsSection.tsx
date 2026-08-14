'use client';

import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb, SiFirebase,
  SiVercel, SiNetlify, SiGit, SiGithub,
  SiFramer, SiJavascript, SiHtml5, SiCss, SiGooglegemini,
  SiPostman, SiDocker, SiPostgresql, SiGraphql,
} from 'react-icons/si';
import { Code2, Database, Server, Wrench, Sparkles, Compass } from 'lucide-react';

/* ─── Skill data with icons ─────────────────────────── */
const skillGroups = [
  {
    title: 'Frontend Engineering',
    icon: Code2,
    color: 'cyan',
    iconBg: 'bg-cyan-400/10 text-cyan-300',
    glowColor: 'rgba(34,211,238,0.18)',
    borderHover: 'hover:border-cyan-400/40',
    items: [
      { name: 'React',          Icon: SiReact,        color: '#61DAFB' },
      { name: 'Next.js',        Icon: SiNextdotjs,    color: '#ffffff' },
      { name: 'TypeScript',     Icon: SiTypescript,   color: '#3178C6' },
      { name: 'JavaScript (ES6+)', Icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Tailwind CSS',   Icon: SiTailwindcss,  color: '#38BDF8' },
      { name: 'HTML5',          Icon: SiHtml5,        color: '#E34F26' },
      { name: 'CSS3 / Modern',  Icon: SiCss,          color: '#1572B6' },
      { name: 'Framer Motion',  Icon: SiFramer,       color: '#BB4CFF' },
    ],
  },
  {
    title: 'Backend & APIs',
    icon: Server,
    color: 'indigo',
    iconBg: 'bg-indigo-400/10 text-indigo-300',
    glowColor: 'rgba(99,102,241,0.18)',
    borderHover: 'hover:border-indigo-400/40',
    items: [
      { name: 'Node.js',        Icon: SiNodedotjs,    color: '#8CC84B' },
      { name: 'Express.js',     Icon: SiExpress,      color: '#ffffff' },
      { name: 'RESTful APIs',   Icon: Server,         color: '#60a5fa' },
      { name: 'Authentication / JWT', Icon: Code2,     color: '#f43f5e' },
      { name: 'API Routing',    Icon: Server,         color: '#a78bfa' },
    ],
  },
  {
    title: 'Databases & Cloud',
    icon: Database,
    color: 'emerald',
    iconBg: 'bg-emerald-400/10 text-emerald-300',
    glowColor: 'rgba(52,211,153,0.18)',
    borderHover: 'hover:border-emerald-400/40',
    items: [
      { name: 'MongoDB & Mongoose', Icon: SiMongodb,  color: '#47A248' },
      { name: 'Firebase Realtime DB', Icon: SiFirebase, color: '#FFCA28' },
      { name: 'Firebase Auth',  Icon: SiFirebase,     color: '#FFA000' },
      { name: 'Vercel Deployment', Icon: SiVercel,    color: '#ffffff' },
      { name: 'Netlify Hosting', Icon: SiNetlify,     color: '#00C7B7' },
    ],
  },
  {
    title: 'Dev Tools & AI Stack',
    icon: Wrench,
    color: 'violet',
    iconBg: 'bg-violet-400/10 text-violet-300',
    glowColor: 'rgba(167,139,250,0.18)',
    borderHover: 'hover:border-violet-400/40',
    items: [
      { name: 'Git Version Control', Icon: SiGit,    color: '#F05032' },
      { name: 'GitHub Collaboration', Icon: SiGithub, color: '#ffffff' },
      { name: 'Google Gemini AI API', Icon: SiGooglegemini, color: '#4285F4' },
      { name: 'Postman API Testing', Icon: SiPostman, color: '#FF6C37' },
      { name: 'Responsive Web Design', Icon: Code2,   color: '#38bdf8' },
    ],
  },
];

/* ─── Currently Exploring Stack ─────────────────────── */
const currentlyExploring = [
  { name: 'Docker & Containers', Icon: SiDocker, color: '#2496ED' },
  { name: 'PostgreSQL & SQL', Icon: SiPostgresql, color: '#4169E1' },
  { name: 'GraphQL Basics', Icon: SiGraphql, color: '#E10098' },
  { name: 'Next.js App Router & Server Actions', Icon: SiNextdotjs, color: '#ffffff' },
];

/* ─── All skills flattened for marquee ──────────────── */
const allSkills = skillGroups.flatMap(g => g.items);

/* ─── Infinite Marquee ──────────────────────────────── */
function SkillMarquee() {
  const doubled = [...allSkills, ...allSkills];

  return (
    <div className="relative w-full overflow-hidden py-3 mb-14">
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#030712] to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 28,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {doubled.map((skill, i) => {
          const IconComponent = skill.Icon;
          return (
            <div
              key={i}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm whitespace-nowrap hover:border-white/25 hover:bg-white/[0.07] transition-all duration-300 group"
            >
              <IconComponent
                size={16}
                style={{ color: skill.color, flexShrink: 0 }}
                className="group-hover:scale-110 transition-transform duration-200"
              />
              <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-200">
                {skill.name}
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

/* ─── Skill pill with icon ──────────────────────────── */
function SkillPill({ name, Icon, color }: { name: string; Icon: IconType | React.ElementType; color: string }) {
  const IconComp = Icon as IconType;
  return (
    <motion.span
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ duration: 0.18 }}
      className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3.5 py-2 text-xs md:text-sm text-gray-300 hover:text-white hover:border-white/25 hover:bg-white/[0.06] transition-all duration-200 cursor-default"
    >
      <IconComp size={15} style={{ color, flexShrink: 0 }} />
      {name}
    </motion.span>
  );
}

/* ─── Main Section ──────────────────────────────────── */
export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative w-full py-24 px-6 md:px-12 lg:px-24 bg-[#030712] overflow-hidden border-t border-white/5"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(99,102,241,0.06)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(34,211,238,0.05),transparent_35%,rgba(52,211,153,0.04))] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-xs font-mono text-cyan-300 uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Capabilities & Stacks
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Proficiency</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Practical toolset applied across live web projects, full-stack applications, and industry internship tasks.
          </p>
        </motion.div>

        {/* ── Marquee ticker ── */}
        <SkillMarquee />

        {/* ── Skill group cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {skillGroups.map((group, index) => {
            const GroupIcon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{
                  boxShadow: `0 0 36px ${group.glowColor}, 0 0 0 1px rgba(255,255,255,0.08)`,
                  y: -4,
                }}
                className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 ${group.borderHover} transition-all duration-300 cursor-default`}
              >
                {/* Card header */}
                <div className="mb-5 flex items-center gap-3">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${group.iconBg}`}>
                    <GroupIcon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{group.title}</h3>
                </div>

                {/* Skill pills with icons */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <SkillPill
                      key={item.name}
                      name={item.name}
                      Icon={item.Icon}
                      color={item.color}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Currently Exploring Section ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-300">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-purple-300 font-semibold">Continuous Learning</p>
              <h4 className="text-base font-bold text-white">Currently Exploring & Expanding</h4>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {currentlyExploring.map((tech) => (
              <SkillPill
                key={tech.name}
                name={tech.name}
                Icon={tech.Icon}
                color={tech.color}
              />
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
