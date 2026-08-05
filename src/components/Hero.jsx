import { motion } from 'framer-motion';
import { FileText, ArrowUpRight, ChevronDown } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative px-6 pt-28 pb-16 overflow-hidden">
      
      {/* Background glowing orbs */}
      <motion.div 
        animate={{ 
          y: [0, -15, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10 pointer-events-none"
      />
      <motion.div 
        animate={{ 
          y: [0, 15, 0],
          scale: [1, 0.95, 1]
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] -z-10 pointer-events-none"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-4xl mx-auto flex flex-col items-center"
      >
        {/* Status Badge */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest mb-6">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>Software Engineering Intern Aspirant</span>
        </motion.div>
        
        {/* Main Name Heading */}
        <motion.h1 
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight"
        >
          Hi, I'm <span className="text-gradient">A. HANUMA SIVA PRABHATH</span>
        </motion.h1>

        {/* Intro Description */}
        <motion.p 
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          Computer Science and Engineering student at SIMATS, passionate about software development, problem solving, and building practical applications using modern technologies.
        </motion.p>

        {/* CTAs & Action Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#projects"
            className="px-8 py-3.5 bg-primary hover:bg-blue-600 text-white rounded-full font-semibold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/50 flex items-center gap-2"
          >
            <span>View Featured Projects</span>
            <ArrowUpRight size={18} />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3.5 glass-card hover:bg-white/10 text-white rounded-full font-semibold transition-all flex items-center gap-2 border border-white/10"
          >
            <FileText size={18} />
            <span>Download Resume</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="https://github.com/prabhath191006"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3.5 glass-card hover:bg-white/10 text-slate-200 hover:text-white rounded-full font-semibold transition-all flex items-center gap-2 border border-white/10"
            title="GitHub Profile"
          >
            <FaGithub size={18} />
            <span>GitHub</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="https://www.linkedin.com/in/siva-prabhath-369848373"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3.5 glass-card hover:bg-primary/20 text-slate-200 hover:text-primary rounded-full font-semibold transition-all flex items-center gap-2 border border-white/10"
            title="LinkedIn Profile"
          >
            <FaLinkedin size={18} />
            <span>LinkedIn</span>
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ opacity: { delay: 1, duration: 1 }, y: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
          className="text-slate-500 hover:text-primary transition-colors p-2"
        >
          <ChevronDown size={28} />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;
