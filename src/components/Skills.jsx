import { motion } from 'framer-motion';

const skillsData = [
  { category: "Languages", items: ["Python", "C Programming", "JavaScript", "HTML5", "CSS3"] },
  { category: "Frontend", items: ["React.js", "React Native", "Tailwind CSS", "Vite"] },
  { category: "Backend & DB", items: ["Node.js", "Flask", "Firebase", "MongoDB"] },
  { category: "Tools & Tech", items: ["Docker", "Machine Learning", "OpenAI API", "Gemini API", "Chart.js", "Git"] },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
          <span className="w-12 h-1 bg-secondary rounded-full"></span>
          Technical Arsenal
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {skillsData.map((group, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="glass-card p-8 rounded-3xl hover:border-primary/50 transition-colors duration-300"
            >
              <h3 className="text-xl font-semibold mb-6 text-white">{group.category}</h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-4 py-2 bg-slate-800/50 hover:bg-primary/20 hover:text-primary text-slate-300 rounded-lg text-sm font-medium transition-all cursor-default shadow-sm border border-slate-700 hover:border-primary/50"
                  >
                    {skill}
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

export default Skills;
