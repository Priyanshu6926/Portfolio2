'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Github, Linkedin, Mail, Send, Phone, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState<'success' | 'error' | ''>('');
  
  const [errors, setErrors] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: ''
  });
  const [messageLength, setMessageLength] = useState(0);

  const validateForm = () => {
    if (!formRef.current) return false;
    const formData = new FormData(formRef.current);
    const name = formData.get('user_name') as string;
    const email = formData.get('user_email') as string;
    const message = formData.get('message') as string;
    
    let isValid = true;
    const newErrors = { user_name: '', user_email: '', subject: '', message: '' };

    if (!name.trim()) {
      newErrors.user_name = 'Name is required';
      isValid = false;
    }
    if (!email.trim()) {
      newErrors.user_email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.user_email = 'Invalid email format';
      isValid = false;
    }
    if (!message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    } else if (message.trim().length < 10) {
      newErrors.message = 'Please write at least 10 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!formRef.current) return;

    setIsSending(true);
    setStatusMessage('');
    setStatusType('');

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

    if (!serviceId || !templateId || !publicKey) {
      setStatusMessage('Contact service is not configured. Please contact me directly via priyanshushingole@gmail.com.');
      setStatusType('error');
      setIsSending(false);
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setStatusMessage('Message sent successfully! I will get back to you within 24 hours.');
        setStatusType('success');
        formRef.current?.reset();
        setMessageLength(0);
        setErrors({ user_name: '', user_email: '', subject: '', message: '' });
      })
      .catch((error) => {
        setStatusMessage('Failed to send the message. Please reach out directly via email or phone.');
        setStatusType('error');
        console.error('EmailJS error:', error);
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section id="contact" className="w-full py-24 px-6 md:px-12 lg:px-24 bg-[#02050b] relative border-t border-white/5 overflow-hidden pb-32">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(99,102,241,0.06)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.026)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.026)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] pointer-events-none" />
      <div className="absolute bottom-0 right-[10%] w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none translate-y-1/2" />
      <div className="absolute top-[10%] left-[-5%] w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
            Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Connect</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I am open to software development internship opportunities, project collaborations, and technical conversations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start max-w-5xl mx-auto">

          {/* Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden group/card">
              {/* Internal decorative glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 blur-[60px] rounded-full group-hover/card:bg-indigo-500/20 transition-colors duration-500" />
              
              <h3 className="text-2xl font-bold text-white mb-3 relative z-10">Contact Information</h3>
              <p className="text-gray-400 mb-8 relative z-10">Best for internship queries, referrals, and project discussions.</p>
              
              <div className="space-y-4 relative z-10">
                <a href="mailto:priyanshushingole@gmail.com" className="flex items-center gap-5 p-4 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300 group/item">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-1 font-bold">Email</p>
                    <span className="text-lg font-medium text-white group-hover/item:text-indigo-400 transition-colors break-all">priyanshushingole@gmail.com</span>
                  </div>
                </a>

                <a href="tel:+917767818182" className="flex items-center gap-5 p-4 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300 group/item">
                  <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                    <Phone className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-1 font-bold">Phone</p>
                    <span className="text-lg font-medium text-white group-hover/item:text-green-400 transition-colors">+91 7767818182</span>
                  </div>
                </a>

                <a href="https://github.com/Priyanshu6926" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 p-4 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300 group/item">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                    <Github className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-1 font-bold">GitHub</p>
                    <span className="text-lg font-medium text-white group-hover/item:text-indigo-400 transition-colors">Priyanshu6926</span>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/priyanshu-shingole-32a82a296" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 p-4 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300 group/item">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                    <Linkedin className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-1 font-bold">LinkedIn</p>
                    <span className="text-lg font-medium text-white group-hover/item:text-blue-400 transition-colors">Priyanshu Shingole</span>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5" noValidate>
              <div>
                <label htmlFor="user_name" className="block text-sm font-medium text-gray-300 mb-2">Name *</label>
                <input
                  type="text"
                  name="user_name"
                  id="user_name"
                  placeholder="e.g. Alex Johnson"
                  className={`w-full bg-white/5 border ${errors.user_name ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all`}
                />
                {errors.user_name && <p className="mt-1 text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.user_name}</p>}
              </div>

              <div>
                <label htmlFor="user_email" className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="user_email"
                  id="user_email"
                  placeholder="alex@company.com"
                  className={`w-full bg-white/5 border ${errors.user_email ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all`}
                />
                {errors.user_email && <p className="mt-1 text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.user_email}</p>}
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Subject / Opportunity</label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  placeholder="Software Dev Internship / Freelance / Question"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message *</label>
                  <span className="text-xs text-gray-500 font-mono">{messageLength}/1000</span>
                </div>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  maxLength={1000}
                  onChange={(e) => setMessageLength(e.target.value.length)}
                  placeholder="Tell me about the role, project, tech requirements, or timing..."
                  className={`w-full bg-white/5 border ${errors.message ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none`}
                />
                {errors.message && <p className="mt-1 text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.message}</p>}
              </div>

              {statusMessage && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl text-sm flex items-center gap-3 ${statusType === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}
                >
                  {statusType === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                  {statusMessage}
                </motion.div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-4 px-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 rounded-xl text-white font-bold text-base flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none shadow-[0_0_20px_rgba(99,102,241,0.3)] cursor-pointer"
              >
                {isSending ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    Sending Message...
                  </span>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
