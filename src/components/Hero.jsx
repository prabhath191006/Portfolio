import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative px-4 pt-20">
      
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] -z-10 animate-pulse delay-1000"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl"
      >
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-primary font-medium tracking-wider uppercase mb-4"
        >
          Welcome to my portfolio
        </motion.p>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Hi, I'm <br />
          <span className="text-gradient">Siva Prabhath</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          A passionate <span className="text-slate-200 font-medium">Computer Science & Engineering</span> student (8.8 CGPA) building scalable, cloud-based applications and dynamic reporting dashboards.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-full font-medium transition-colors shadow-lg shadow-primary/30 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            View Projects
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/prabhath191006"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3 glass-card hover:bg-white/10 text-white rounded-full font-medium transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <FaGithub size={20} />
            GitHub
          </motion.a>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 animate-bounce text-slate-500"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
