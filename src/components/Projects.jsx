import { motion } from 'framer-motion';
import { ExternalLink, Code2, Cpu, BarChart3, LineChart, Radio, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: "Smart Inventory & Supply Chain Management System",
    desc: "A full-stack inventory management application built using React.js, Node.js, Express.js, and PostgreSQL. It includes inventory management, supplier management, purchase orders, demand forecasting, reports, and analytics dashboards.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Chart.js"],
    github: "https://github.com/prabhath191006/CodeC-Technologies-Smart-Inventory-Supply-Chain",
    image: "/projects/smart-inventory.png",
    featured: true,
    badgeIcon: <Cpu size={18} className="text-secondary" />,
    previewTag: "Supply Chain & Demand Forecasting"
  },
  {
    title: "Data Analytics & Business Intelligence Dashboard",
    desc: "A full-stack business intelligence platform built using React.js, Node.js, PostgreSQL, and Chart.js. It provides KPI monitoring, analytics dashboards, interactive reports, and business insights through modern visualizations.",
    tech: ["React.js", "Node.js", "PostgreSQL", "Chart.js", "Express.js"],
    github: "https://github.com/prabhath191006/CodeC-Technologies-data-analytics-bi-dashboard",
    image: "/projects/bi-dashboard.png",
    featured: true,
    badgeIcon: <BarChart3 size={18} className="text-primary" />,
    previewTag: "Business Intelligence & KPI Dashboard"
  },
  {
    title: "Intelligent Puzzle Solver & Analytics",
    desc: "A full-stack application to solve, visualize, and analyze complex puzzles. Implemented Backtracking and Brute Force algorithms with Chart.js real-time analytics.",
    tech: ["React", "Flask", "MongoDB", "Docker", "Python"],
    github: "https://github.com/prabhath191006/Intelligent-Puzzle-Solver-Analytics",
    featured: false,
    badgeIcon: <LineChart size={18} className="text-emerald-400" />,
    previewTag: "Algorithm & Real-time Chart.js Analytics"
  },
  {
    title: "Crime Pattern Analyzer Research",
    desc: "A comprehensive data analytics system to identify crime trends from extensive historical datasets, generating actionable visual insights and predictive model inputs.",
    tech: ["Python", "Pandas", "Matplotlib", "Data Analytics"],
    github: "https://github.com/prabhath191006/Crime-Pattern-Analyzer-Research-master",
    featured: false,
    badgeIcon: <BarChart3 size={18} className="text-amber-400" />,
    previewTag: "Predictive Modeling & Statistical Heatmaps"
  },
  {
    title: "Smart Waste Management System",
    desc: "An intelligent system utilizing IoT devices and a web application to optimize waste collection routes, monitor bin levels in real-time, and reduce urban carbon footprints.",
    tech: ["IoT", "React", "Node.js", "Firebase"],
    github: "https://github.com/prabhath191006/Smart-Waste-Management-System",
    featured: false,
    badgeIcon: <Radio size={18} className="text-cyan-400" />,
    previewTag: "IoT Sensor Nodes & Route Optimization"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles size={14} />
              <span>Portfolio Highlight</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold flex items-center gap-4">
              Featured Projects
            </h2>
          </div>
          <p className="text-slate-400 text-sm md:text-base max-w-md mt-4 md:mt-0">
            A curated showcase of production-ready full-stack engineering platforms, business intelligence tools, and data analytics systems.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className={`glass-card rounded-3xl overflow-hidden flex flex-col h-full group relative transition-all duration-300 border border-white/10 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 ${proj.featured ? 'border-primary/30 bg-gradient-to-b from-primary/10 via-slate-950/90 to-slate-950' : 'bg-slate-950/70'}`}
            >
              {/* Simulated IDE Header Banner */}
              <div className="w-full bg-slate-900/90 border-b border-white/10 p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  {proj.badgeIcon}
                  <span className="truncate max-w-[170px]">{proj.previewTag}</span>
                </div>
              </div>

              {/* Project Screenshot Image Preview */}
              {proj.image && (
                <div className="w-full h-48 sm:h-52 overflow-hidden bg-slate-900 border-b border-white/10 relative group">
                  <img 
                    src={proj.image} 
                    alt={proj.title} 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
                </div>
              )}

              {/* Card Body Content */}
              <div className="p-8 flex flex-col flex-grow">
                {proj.featured && (
                  <div className="self-start mb-4 bg-primary/20 text-primary text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border border-primary/30">
                    ★ Featured Flagship
                  </div>
                )}

                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-slate-900 border border-white/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                    <Code2 size={20} />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300 leading-snug">
                  {proj.title}
                </h3>
                
                <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                  {proj.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {proj.tech.map((t, i) => (
                    <span 
                      key={i} 
                      className="text-[11px] font-medium text-slate-300 bg-slate-900/80 border border-white/10 px-2.5 py-1 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-auto">
                  {proj.github && (
                    <a 
                      href={proj.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-slate-200 bg-slate-900/90 hover:bg-primary hover:text-white border border-white/10 hover:border-primary/50 rounded-xl transition-all duration-300 w-full text-center shadow-md group-hover:shadow-primary/20"
                    >
                      <FaGithub size={15} />
                      <span>View Repository</span>
                      <ExternalLink size={13} className="opacity-70" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
