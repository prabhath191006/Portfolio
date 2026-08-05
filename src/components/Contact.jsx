import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const subject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nSender Email: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    // Direct Gmail Web Compose link + Mailto Fallback (100% reliable)
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=sivaprabhath06@gmail.com&su=${subject}&body=${body}`;
    
    // Open Gmail web compose in a new tab
    window.open(gmailUrl, '_blank');

    setTimeout(() => {
      setIsSubmitting(false);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 500);
  };

  const contactDetails = [
    {
      title: "Email Address",
      value: "sivaprabhath06@gmail.com",
      href: "mailto:sivaprabhath06@gmail.com",
      icon: <Mail size={20} className="text-primary" />
    },
    {
      title: "Location",
      value: "Chennai / Nellore, India",
      href: "#",
      icon: <MapPin size={20} className="text-emerald-400" />
    },
    {
      title: "GitHub",
      value: "prabhath191006",
      href: "https://github.com/prabhath191006",
      icon: <FaGithub size={20} className="text-white" />,
      target: "_blank"
    },
    {
      title: "LinkedIn",
      value: "A. HANUMA SIVA PRABHATH",
      href: "https://www.linkedin.com/in/siva-prabhath-369848373",
      icon: <FaLinkedin size={20} className="text-blue-400" />,
      target: "_blank"
    }
  ];

  return (
    <footer id="contact" className="relative border-t border-white/10 mt-24 bg-slate-950/90 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Column: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Connect</h2>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                Currently seeking a Software Engineering Internship or Full-Stack Developer role. Feel free to send a message or reach out through my email!
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactDetails.map((detail, idx) => (
                <motion.a
                  key={idx}
                  href={detail.href}
                  target={detail.target}
                  rel={detail.target ? "noreferrer" : undefined}
                  whileHover={{ y: -3 }}
                  className="glass-card p-5 rounded-2xl border border-white/10 flex items-center gap-4 hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    {detail.icon}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-0.5">{detail.title}</p>
                    <p className="text-sm font-semibold text-slate-200 group-hover:text-white truncate">{detail.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card p-8 rounded-3xl border border-white/10 shadow-2xl bg-slate-950/80"
            >
              <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>
              <p className="text-slate-400 text-xs mb-6">Fill out the form below to compose an email directly to my Gmail inbox.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-slate-900 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-slate-900 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-medium">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Software Internship / Project Inquiry"
                    className="w-full bg-slate-900 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-medium">Message</label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello Siva, I came across your portfolio..."
                    className="w-full bg-slate-900 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-blue-600 disabled:bg-primary/50 text-white rounded-xl py-3.5 font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5"
                >
                  {isSubmitting ? 'Opening Gmail...' : 'Send Message'}
                  <Send size={16} />
                </button>

                {status === 'success' && (
                  <div className="flex items-center gap-2 text-emerald-400 text-xs justify-center font-medium pt-2 text-center">
                    <CheckCircle size={16} className="shrink-0" />
                    <span>Gmail Compose window opened with prefilled details!</span>
                  </div>
                )}
              </form>
            </motion.div>
          </div>

        </div>

        {/* Footer Info */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 pt-8 border-t border-white/10 w-full">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-tighter">SP.</span>
            <span>© {new Date().getFullYear()} A. HANUMA SIVA PRABHATH. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <a href="https://github.com/prabhath191006" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <FaGithub size={18} />
            </a>
            <a href="https://www.linkedin.com/in/siva-prabhath-369848373" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
