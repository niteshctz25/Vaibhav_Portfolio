import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, ArrowRight } from 'lucide-react';

const FadeInView = ({ children, delay = 0, className = '' }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>{children}</motion.div>
);

const ResumeSection = () => {
  const handleDownload = () => {
    alert('Resume download will be available soon. Please contact Vaibhav directly for his resume.');
  };
  return (
    <section id="resume" className="py-24 lg:py-32" style={{ backgroundColor: '#FAF8FF' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInView>
          <div className="rounded-3xl p-10 lg:p-16 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1E1033 0%, #2D1B4E 50%, #1A1145 100%)' }}>
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: '#A78BFA' }} />
            <div className="relative z-10 grid lg:grid-cols-5 gap-8 items-center">
              <div className="lg:col-span-1 flex justify-center lg:justify-start">
                <motion.div whileHover={{ rotate: 5 }} transition={{ duration: 0.3 }} className="w-24 h-24 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.2)' }}>
                  <FileText size={40} style={{ color: '#C4B5FD' }} />
                </motion.div>
              </div>
              <div className="lg:col-span-3 text-center lg:text-left">
                <h2 className="font-heading text-2xl lg:text-3xl font-bold text-white mb-3">Want to Know More?</h2>
                <p className="font-body text-base leading-relaxed" style={{ color: '#B4A7CE' }}>Download my resume to know more about my journey, achievements, and experience in agriculture and community leadership.</p>
              </div>
              <div className="lg:col-span-1 flex justify-center lg:justify-end">
                <motion.button whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,92,246,0.3)' }} whileTap={{ scale: 0.98 }} onClick={handleDownload} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-body text-sm font-semibold transition-all duration-300 group text-white" style={{ background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)' }}>
                  <Download size={18} /> Resume <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>
              </div>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
};

export default ResumeSection;
