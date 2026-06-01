'use client';

import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb, SiFirebase,
  SiVercel, SiNetlify, SiGit, SiGithub,
  SiFramer, SiJavascript, SiHtml5, SiCss, SiGooglegemini,
} from 'react-icons/si';
import { Code2, Database, Server, Wrench } from 'lucide-react';

/* ─── Skill data with icons ─────────────────────────── */
const skillGroups = [
  {
    title: 'Frontend',
    icon: Code2,
    color: 'cyan',
    glowColor: 'rgba(34,211,238,0.18)',
    borderHover: 'hover:border-cyan-400/40',
    items: [
      { name: 'React',          Icon: SiReact,        color: '#61DAFB' },
      { name: 'Next.js',        Icon: SiNextdotjs,    color: '#ffffff' },
      { name: 'TypeScript',     Icon: SiTypescript,   color: '#3178C6' },
      { name: 'Tailwind CSS',   Icon: SiTailwindcss,  color: '#38BDF8' },
      { name: 'Framer Motion',  Icon: SiFramer,       color: '#BB4CFF' },
      { name: 'JavaScript',     Icon: SiJavascript,   color: '#F7DF1E' },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    color: 'indigo',
    glowColor: 'rgba(99,102,241,0.18)',
    borderHover: 'hover:border-indigo-400/40',
    items: [
      { name: 'Node.js',   Icon: SiNodedotjs, color: '#8CC84B' },
      { name: 'Express',   Icon: SiExpress,   color: '#ffffff' },
      { name: 'HTML5',     Icon: SiHtml5,     color: '#E34F26' },
      { name: 'CSS3',      Icon: SiCss,       color: '#1572B6' },
      { name: 'REST APIs', Icon: Server,      color: '#94a3b8' },
    ],
  },
  {
    title: 'Data & Cloud',
    icon: Database,
    color: 'emerald',
    glowColor: 'rgba(52,211,153,0.18)',
    borderHover: 'hover:border-emerald-400/40',
    items: [
      { name: 'MongoDB',  Icon: SiMongodb,  color: '#47A248' },
      { name: 'Firebase', Icon: SiFirebase, color: '#FFCA28' },
      { name: 'Vercel',   Icon: SiVercel,   color: '#ffffff' },
      { name: 'Netlify',  Icon: SiNetlify,  color: '#00C7B7' },
    ],
  },
  {
    title: 'Tools & AI',
    icon: Wrench,
    color: 'violet',
    glowColor: 'rgba(167,139,250,0.18)',
    borderHover: 'hover:border-violet-400/40',
    items: [
      { name: 'Git',          Icon: SiGit,          color: '#F05032' },
      { name: 'GitHub',       Icon: SiGithub,       color: '#ffffff' },
      { name: 'Gemini API',   Icon: SiGooglegemini, color: '#4285F4' },
      { name: 'Responsive',   Icon: Code2,          color: '#94a3b8' },
    ],
  },
];

/* ─── All skills flattened for marquee ──────────────── */
const allSkills = skillGroups.flatMap(g => g.items);

/* ─── Infinite Marquee ──────────────────────────────── */
function SkillMarquee() {
  // Duplicate for seamless loop
  const doubled = [...allSkills, ...allSkills];

  return (
    <div className="relative w-full overflow-hidden py-4 mb-16">
      {/* Left fade */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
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
      whileHover={{ scale: 1.06, y: -2 }}
      transition={{ duration: 0.18 }}
      className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3.5 py-2 text-sm text-gray-300 hover:text-white hover:border-white/25 hover:bg-white/[0.06] transition-colors duration-200 cursor-default"
    >
      <IconComp size={14} style={{ color, flexShrink: 0 }} />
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
      <div className="absolute top-0 left-0 w-[1000px] h-[1000px] bg-indigo-600/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
            Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Skills
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Tools I have used across projects, internships, and self-learning. I keep this section practical instead of rating myself with arbitrary percentages.
          </p>
        </motion.div>

        {/* ── Marquee ticker ── */}
        <SkillMarquee />

        {/* ── Skill group cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                className={`rounded-2xl border border-white/10 bg-white/[0.04] p-6 ${group.borderHover} transition-all duration-300 cursor-default`}
              >
                {/* Card header */}
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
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

      </div>
    </section>
  );
}
