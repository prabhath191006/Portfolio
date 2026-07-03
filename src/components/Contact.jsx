import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <footer id="contact" className="relative border-t border-white/10 mt-24 bg-background/50 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="py-20 px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's build something <br/><span className="text-gradient">extraordinary.</span></h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-10">
            Currently seeking a software engineering internship. My inbox is always open for opportunities, collaborations, or just to say hi!
          </p>
          
          <a href="mailto:sivaprabhath06@gmail.com" className="px-8 py-4 bg-primary hover:bg-blue-600 text-white rounded-full font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1">
            Say Hello
          </a>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8 mb-16 max-w-3xl mx-auto">
          <a href="mailto:sivaprabhath06@gmail.com" className="flex flex-col items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:border-primary/50 transition-all">
              <Mail size={20} />
            </div>
            <span className="text-sm text-slate-400 group-hover:text-slate-200">sivaprabhath06@gmail.com</span>
          </a>
          
          <a href="tel:+916304522128" className="flex flex-col items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:border-primary/50 transition-all">
              <Phone size={20} />
            </div>
            <span className="text-sm text-slate-400 group-hover:text-slate-200">+91 6304522128</span>
          </a>

          <a href="https://www.linkedin.com/in/siva-prabhath-369848373" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:border-primary/50 transition-all">
              <FaLinkedin size={20} />
            </div>
            <span className="text-sm text-slate-400 group-hover:text-slate-200">Siva Prabhath</span>
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 pt-8 border-t border-white/5">
          <p>© 2026 A. Hanuma Siva Prabhath. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={14} className="text-red-500 fill-red-500" /> React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
