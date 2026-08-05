import { motion } from 'framer-motion';
import { GraduationCap, Target, Compass, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4 mb-3">
            <span className="w-12 h-1 bg-primary rounded-full"></span>
            About & Academic Background
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-xl">
            My background, career objectives, and engineering mindset focused on building scalable, production-grade applications.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Summary & Objective */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              whileHover={{ y: -4 }}
              className="glass-card p-8 rounded-3xl border border-white/10 shadow-xl transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-4 text-primary font-bold text-lg">
                <Compass size={22} />
                <h3>Professional Summary</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                I am a Computer Science and Engineering student at SIMATS University with a strong foundation in full-stack web development, relational & NoSQL databases, and algorithmic problem solving. I specialize in building responsive web platforms, REST APIs, data visualization dashboards, and IoT systems using modern JavaScript (React.js, Node.js, Express.js) and Python ecosystems.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="glass-card p-8 rounded-3xl border border-white/10 shadow-xl transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center gap-3 mb-4 text-secondary font-bold text-lg">
                <Target size={22} />
                <h3>Career Objective</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                To secure a challenging Software Engineering Internship or Full-Stack Developer position where I can leverage my expertise in React.js, Node.js, PostgreSQL, and Python to engineer efficient, user-centric software solutions while continuously growing alongside industry leaders.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Education Timeline */}
          <div className="lg:col-span-5">
            <motion.div
              whileHover={{ y: -4 }}
              className="glass-card p-8 rounded-3xl border border-white/10 shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6 text-emerald-400 font-bold text-lg">
                <GraduationCap size={24} />
                <h3>Education Timeline</h3>
              </div>
              
              <div className="relative pl-6 border-l-2 border-primary/30 space-y-6">
                <div className="relative">
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-slate-950" />
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full inline-block mb-2">
                    2024 - 2028 (Present)
                  </span>
                  <h4 className="font-bold text-white text-base">B.Tech in Computer Science & Engineering</h4>
                  <p className="text-sm text-slate-400 mt-1">SIMATS University, Chennai</p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Specializing in Software Development, Database Management Systems, Data Structures & Algorithms, and Cloud Architectures.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default About;
