import { motion } from 'framer-motion';
import { ExternalLink, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: "Intelligent Puzzle Solver & Analytics",
    desc: "A full-stack application to solve, visualize, and analyze complex puzzles. Implemented Backtracking and Brute Force algorithms with Chart.js real-time analytics.",
    tech: ["React", "Flask", "MongoDB", "Docker", "Python"],
    github: "https://github.com/prabhath191006/Intelligent-Puzzle-Solver-Analytics",
    featured: true
  },
  {
    title: "CityClean360",
    desc: "A smart city web application for reporting, tracking, and resolving cleanliness issues in real-time. Designed as a robust non-conformity tracking module.",
    tech: ["React", "Node.js", "Firebase", "IoT"],
  },
  {
    title: "Crime Pattern Analyzer",
    desc: "A comprehensive data analytics system to identify crime trends from extensive historical datasets, generating actionable visual insights.",
    tech: ["Python", "Pandas", "Matplotlib", "Data Analytics"],
  },
  {
    title: "AI Threat Intelligence System",
    desc: "An automated AI-driven security system utilizing data science techniques to analyze cyber threats and detect anomalous patterns for early-warning insights.",
    tech: ["Python", "Machine Learning", "APIs"],
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
          <span className="w-12 h-1 bg-primary rounded-full"></span>
          Featured Projects
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`glass-card rounded-3xl p-8 flex flex-col h-full group ${proj.featured ? 'border-primary/50 relative overflow-hidden' : ''}`}
            >
              {proj.featured && (
                <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                  STARRED
                </div>
              )}
              
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Code2 size={24} />
                </div>
                {proj.github && (
                  <a href={proj.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                    <FaGithub size={24} />
                  </a>
                )}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{proj.title}</h3>
              <p className="text-slate-400 mb-8 flex-grow leading-relaxed">
                {proj.desc}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {proj.tech.map((t, i) => (
                  <span key={i} className="text-xs font-medium text-slate-300 bg-slate-800/80 px-3 py-1 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
