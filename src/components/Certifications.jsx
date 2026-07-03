import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const certs = [
  { title: "IBM SkillsBuild", path: "/certs/ibm.pdf", isPdf: true },
  { title: "AWS Certification", path: "/certs/aws.pdf", isPdf: true },
  { title: "KodeKloud", path: "/certs/kodekloud.pdf", isPdf: true },
  { title: "JPMorgan Chase & Co.", path: "/certs/jpmorgan.pdf", isPdf: true },
  { title: "Intro to AI Ethics", path: "/certs/ai_ethics.png", isPdf: false },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
          <span className="w-12 h-1 bg-secondary rounded-full"></span>
          Licenses & Certifications
        </h2>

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
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="glass-card p-6 rounded-2xl hover:-translate-y-2 hover:border-secondary/50 transition-all duration-300 group flex flex-col items-center text-center gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-slate-800/80 flex items-center justify-center text-secondary group-hover:bg-secondary/20 transition-colors">
                <Award size={28} />
              </div>
              <h3 className="font-semibold text-slate-200 group-hover:text-white">{cert.title}</h3>
              <div className="flex items-center gap-2 text-xs text-slate-400 group-hover:text-secondary mt-auto">
                <span>View Credential</span>
                <ExternalLink size={12} />
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;
