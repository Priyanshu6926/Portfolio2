'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const education = [
  { 
    degree: 'B.Tech in Information Technology', 
    institution: 'KJ Somaiya College of Engineering, Vidyavihar', 
    year: '2023 - 2027 (Expected)',  
    cgpa: '8.8 / 10',
    type: 'Undergraduate',
    description: 'Specializing in software engineering, distributed systems, web architectures, and algorithms.'
  },
  { 
    degree: 'Higher Secondary Certificate (HSC)', 
    institution: 'Royal Junior College, Dombivli', 
    year: '2021 - 2023', 
    grade: 'Science Stream (B+)',
    type: 'Higher Secondary',
    description: 'Foundation in Physics, Chemistry, and Advanced Mathematics.'
  },
  { 
    degree: 'Secondary School Certificate (SSC)', 
    institution: 'New Ideal School, Vasind', 
    year: '2021', 
    grade: 'Distinction (Grade A)',
    type: 'Secondary',
    description: 'Active participation in science exhibitions and academic competitions.'
  }
];

const coursework = [
  'Data Structures & Algorithms',
  'Database Management Systems (DBMS)',
  'Object-Oriented Programming (OOP)',
  'Web Development & Architectures',
  'Operating Systems',
  'Computer Networks'
];

const certifications = [
  { name: 'Google Gemini API & GenAI Development', issuer: 'Google Developers' },
  { name: 'Full-Stack MERN Architecture', issuer: 'Self-Paced / Project-Based' },
  { name: 'Firebase & Cloud Web Applications', issuer: 'Google Cloud / Firebase' },
  { name: 'Responsive UI/UX & Motion Design', issuer: 'Frontend Community' }
];

export default function EducationSection() {
  return (
    <section id="education" className="relative w-full py-24 px-6 md:px-12 lg:px-24 bg-[#030712] border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.05),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(129,140,248,0.06),transparent_40%)] pointer-events-none" />
      <div className="relative z-10 max-w-5xl mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-xs font-mono text-cyan-300 uppercase tracking-widest mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Foundations
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Credentials</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My formal engineering education, computer science coursework, and continuous technical certifications.
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-6 md:p-7 bg-gradient-to-br from-white/[0.04] to-white/[0.01] rounded-2xl border border-white/10 backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 bg-cyan-400/10 px-2.5 py-1 rounded-md border border-cyan-400/20">
                    {edu.type}
                  </span>
                  <span className="text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded-md">
                    {edu.year}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 leading-snug">{edu.degree}</h3>
                <h4 className="text-indigo-400 text-sm font-semibold mb-3">{edu.institution}</h4>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">{edu.description}</p>
              </div>

              <div className="border-t border-white/10 pt-3.5 mt-auto flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Performance</span>
                <span className="text-sm font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-400/20">
                  {edu.cgpa ? `CGPA ${edu.cgpa}` : edu.grade}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Relevant Coursework */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 p-6 rounded-2xl bg-white/[0.02] border border-white/10"
        >
          <div className="flex items-center gap-2 mb-4 text-white font-semibold text-sm uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            Key Computer Science Coursework
          </div>
          <div className="flex flex-wrap gap-2.5">
            {coursework.map((course) => (
              <span
                key={course}
                className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs md:text-sm text-gray-300 font-medium hover:border-cyan-400/30 hover:text-white transition-colors"
              >
                {course}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Certifications Row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-white flex items-center justify-center gap-2">
              <Award className="w-5 h-5 text-indigo-400" />
              Technical Certifications & Training
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02, y: -3 }}
                className="p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm shadow-md hover:shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:border-indigo-400/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] shrink-0" />
                    <span className="text-xs font-mono text-cyan-300">{cert.issuer}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-200">{cert.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
