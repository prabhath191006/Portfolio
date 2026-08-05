import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    role: "AI Data Analytics Intern",
    company: "InAmigos Foundation",
    period: "June 2026 - July 2026",
    location: "Remote",
    description: "Successfully completed an intensive AI Data Analytics Internship focused on data preprocessing, exploratory data analysis (EDA), statistical modeling, and visual insights.",
    highlights: [
      "Conducted exploratory data analysis (EDA) and sentiment analysis across extensive datasets.",
      "Engineered automated data pipelines and visual dashboards using Python data science libraries (Pandas, NumPy, Matplotlib, Seaborn).",
      "Delivered 5 comprehensive data analytics project reports detailing key metrics, trend distributions, and predictive modeling inputs.",
      "Awarded official Certificate of Completion for AI Data Analytics Internship."
    ],
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "AI Analytics", "EDA", "Data Science"]
  },
  {
    role: "Full-Stack Developer Intern",
    company: "CodeC Technologies",
    period: "2026",
    location: "Remote / Hybrid",
    description: "Engineered full-stack enterprise software platforms and data visualization dashboards specializing in React.js, Node.js, Express.js, and PostgreSQL.",
    highlights: [
      "Architected and deployed the 'Data Analytics & Business Intelligence Dashboard' providing KPI monitoring and custom Chart.js visualizations.",
      "Developed the 'Smart Inventory & Supply Chain Management System' featuring purchase order tracking, demand forecasting algorithms, and supplier analytics.",
      "Engineered robust RESTful APIs in Express.js with PostgreSQL relational schema optimizations and role-based access control.",
      "Collaborated on modern UI/UX glassmorphic design systems and responsive component architectures."
    ],
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Chart.js", "Git"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4 mb-3">
            <span className="w-12 h-1 bg-primary rounded-full"></span>
            Professional Experience & Internships
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-xl">
            Practical software engineering and AI data analytics internships building real-world enterprise applications.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="glass-card p-8 rounded-3xl border border-white/10 shadow-xl transition-all duration-300 relative overflow-hidden bg-slate-950/80"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-6">
                <div>
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-1">
                    <Briefcase size={16} />
                    <span>{exp.role}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Building2 size={20} className="text-slate-400" />
                    <span>{exp.company}</span>
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900 border border-white/10 px-3 py-1.5 rounded-full self-start md:self-auto">
                  <Calendar size={14} className="text-secondary" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <p className="text-slate-300 text-sm md:text-base mb-6 leading-relaxed">
                {exp.description}
              </p>

              <div className="space-y-3 mb-6">
                {exp.highlights.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {exp.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs font-medium text-slate-300 bg-slate-900 border border-white/10 px-3 py-1 rounded-lg"
                  >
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

export default Experience;
