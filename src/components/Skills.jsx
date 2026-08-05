import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Wrench, HeartHandshake } from 'lucide-react';

const skillsData = [
  { 
    category: "Programming Languages", 
    icon: <Code2 size={20} className="text-primary" />,
    items: ["Python", "C Programming", "JavaScript"] 
  },
  { 
    category: "Frontend Development", 
    icon: <Layout size={20} className="text-secondary" />,
    items: ["React.js", "React Native", "Tailwind CSS", "HTML5", "CSS3", "Vite"] 
  },
  { 
    category: "Backend Development", 
    icon: <Server size={20} className="text-blue-400" />,
    items: ["Node.js", "Express.js", "Flask", "REST APIs"] 
  },
  { 
    category: "Database Systems", 
    icon: <Database size={20} className="text-emerald-400" />,
    items: ["PostgreSQL", "MongoDB", "Firebase"] 
  },
  { 
    category: "Tools & Platforms", 
    icon: <Wrench size={20} className="text-amber-400" />,
    items: ["Docker", "Git & GitHub", "Chart.js", "OpenAI API", "Gemini API"] 
  },
  { 
    category: "Soft Skills & Mindset", 
    icon: <HeartHandshake size={20} className="text-pink-400" />,
    items: ["Problem Solving", "Team Collaboration", "Adaptability", "Technical Resilience"] 
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4 mb-3">
            <span className="w-12 h-1 bg-secondary rounded-full"></span>
            Technical Arsenal
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-xl">
            A comprehensive breakdown of my programming languages, frameworks, database systems, and core professional competencies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((group, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="glass-card p-6 rounded-3xl border border-white/10 hover:border-secondary/40 transition-all duration-300 relative group overflow-hidden bg-slate-950/70"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center">
                  {group.icon}
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight">{group.category}</h3>
              </div>

              <div className="flex flex-wrap gap-2.5 relative z-10">
                {group.items.map((skill, sIdx) => (
                  <motion.span 
                    key={sIdx}
                    whileHover={{ scale: 1.04 }}
                    className="px-3 py-1.5 bg-slate-900/80 hover:bg-secondary/20 text-slate-300 hover:text-white rounded-xl text-xs font-medium transition-all cursor-default border border-white/10 hover:border-secondary/40 shadow-sm"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
