import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const certs = [
  { title: "InAmigos Foundation - AI Data Analytics", path: "/certs/inamigos.pdf", tag: "AI & Data Analytics", color: "hover:border-primary/50 hover:shadow-primary/10", iconColor: "text-primary bg-primary/10" },
  { title: "IBM SkillsBuild", path: "/certs/ibm.pdf", tag: "Enterprise IT", color: "hover:border-blue-500/50 hover:shadow-blue-500/10", iconColor: "text-blue-400 bg-blue-500/10" },
  { title: "AWS Certification", path: "/certs/aws.pdf", tag: "Cloud Infrastructure", color: "hover:border-amber-500/50 hover:shadow-amber-500/10", iconColor: "text-amber-400 bg-amber-500/10" },
  { title: "KodeKloud", path: "/certs/kodekloud.pdf", tag: "DevOps & Cloud", color: "hover:border-emerald-500/50 hover:shadow-emerald-500/10", iconColor: "text-emerald-400 bg-emerald-500/10" },
  { title: "JPMorgan Chase & Co.", path: "/certs/jpmorgan.pdf", tag: "Software Engineering", color: "hover:border-cyan-500/50 hover:shadow-cyan-500/10", iconColor: "text-cyan-400 bg-cyan-500/10" },
  { title: "Intro to AI Ethics", path: "/certs/ai_ethics.png", tag: "AI & Machine Learning", color: "hover:border-purple-500/50 hover:shadow-purple-500/10", iconColor: "text-purple-400 bg-purple-500/10" },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4 mb-3">
            <span className="w-12 h-1 bg-secondary rounded-full"></span>
            Licenses & Certifications
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-xl">
            Verified professional credentials in software engineering, AI data analytics, cloud computing, DevOps, and AI ethics.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <motion.a 
              key={idx}
              href={cert.path}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`glass-card p-7 rounded-3xl border border-white/10 ${cert.color} transition-all duration-300 group flex flex-col items-center text-center relative overflow-hidden bg-slate-950/70 hover:shadow-2xl`}
            >
              {/* Shine overlay animation effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${cert.iconColor}`}>
                <Award size={30} />
              </div>

              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-slate-900 border border-white/10 px-2.5 py-0.5 rounded-full mb-3">
                {cert.tag}
              </span>

              <h3 className="font-bold text-white group-hover:text-primary transition-colors text-base mb-4">
                {cert.title}
              </h3>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 group-hover:text-white mt-auto pt-2">
                <span>View Verified Credential</span>
                <ExternalLink size={13} className="text-slate-400 group-hover:text-primary transition-colors" />
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;
