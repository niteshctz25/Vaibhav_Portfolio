import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, BookOpen, Home, Users } from 'lucide-react';
import { visionPoints } from '../data/mock';

const FadeInView = ({ children, delay = 0, className = '' }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>{children}</motion.div>
);

const iconMap = { Leaf, BookOpen, Home, Users };

const VisionSection = () => {
  return (
    <section id="vision" className="py-24 lg:py-32 relative overflow-hidden" style={{ backgroundColor: '#FAF8FF' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <FadeInView>
          <div className="max-w-2xl mb-16">
            <span className="font-body text-xs font-semibold tracking-widest uppercase" style={{ color: '#8B5CF6' }}>My Vision</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mt-3 leading-tight" style={{ color: '#1E1033' }}>
              Building a Sustainable <span className="gradient-text">Future</span> in Agriculture
            </h2>
            <p className="font-body text-base lg:text-lg mt-4 leading-relaxed" style={{ color: '#6B5F7B' }}>
              I envision a future where modern agricultural knowledge empowers every farmer, where communities thrive through collaboration, and where sustainable practices ensure food security for generations to come.
            </p>
            <div className="w-12 h-1 rounded-full mt-6" style={{ background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }} />
          </div>
        </FadeInView>
        <div className="grid md:grid-cols-2 gap-6">
          {visionPoints.map((point, index) => {
            const Icon = iconMap[point.icon];
            return (
              <FadeInView key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="group p-8 rounded-2xl cursor-default relative overflow-hidden shadow-sm hover:shadow-md"
                  style={{ backgroundColor: '#FEFCFF', border: '1px solid #E9E4F0', transition: 'box-shadow 0.3s ease' }}
                >
                  <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full rounded-r transition-all duration-500" style={{ background: 'linear-gradient(180deg, #8B5CF6, #06B6D4)' }} />
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#F5F3FF' }}>
                      <Icon size={26} style={{ color: '#8B5CF6' }} />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-bold mb-2" style={{ color: '#1E1033' }}>{point.title}</h3>
                      <p className="font-body text-sm leading-relaxed" style={{ color: '#6B5F7B' }}>{point.description}</p>
                    </div>
                  </div>
                </motion.div>
              </FadeInView>
            );
          })}
        </div>
        <FadeInView delay={0.3}>
          <div className="mt-16 rounded-3xl overflow-hidden relative shadow-md">
            <img src="https://images.unsplash.com/photo-1775762951322-d382fcb43fef?w=1200&h=400&fit=crop" alt="Aerial view of lush green agricultural fields" className="w-full h-48 lg:h-64 object-cover" loading="lazy" />
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(30,16,51,0.9) 0%, rgba(45,27,78,0.85) 100%)' }}>
              <p className="font-heading text-xl lg:text-2xl text-center font-semibold px-6 text-white">"The ultimate goal of farming is not the growing of crops, but the cultivation and perfection of human beings."</p>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
};

export default VisionSection;
