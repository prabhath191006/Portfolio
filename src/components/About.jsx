import { motion } from 'framer-motion';
import { GraduationCap, Trophy } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
          <span className="w-12 h-1 bg-primary rounded-full"></span>
          About & Education
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Education Timeline */}
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-900 text-slate-400 group-[.is-active]:text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <GraduationCap size={20} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-white text-lg">B.Tech in CSE</h3>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">2024 - 2028</span>
                </div>
                <p className="text-sm text-slate-400 mb-2">SIMATS University, Chennai</p>
                <p className="text-sm text-slate-300 font-medium">Current CGPA: 8.8</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-900 text-slate-400 group-[.is-active]:text-secondary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Trophy size={20} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-white text-lg">National Cricket Player</h3>
                  <span className="text-xs font-medium text-secondary bg-secondary/10 px-3 py-1 rounded-full">Sports</span>
                </div>
                <p className="text-sm text-slate-400">Represented Andhra Cricket Team in the National Cricket Championship across Agra, Nagpur, and Ananthapur.</p>
              </div>
            </div>

          </div>

          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-semibold mb-6">Driven to build impact.</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              I am a highly motivated engineering student bridging the gap between elegant code and real-world solutions. Whether it's building scalable cloud platforms, engineering smart issue-tracking systems, or developing data-driven analytics dashboards, I thrive on complex problem-solving.
            </p>
            <p className="text-slate-400 leading-relaxed">
              My background in high-pressure national sports has instilled a deep sense of discipline, teamwork, and resilience that I carry into every software engineering project I tackle.
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default About;
