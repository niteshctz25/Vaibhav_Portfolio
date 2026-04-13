import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, FlaskConical, Bug, Droplets, Mountain, Microscope } from 'lucide-react';

const FadeInView = ({ children, delay = 0, className = '' }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>{children}</motion.div>
);

const skills = [
  { name: 'Crop Management', icon: Sprout, level: 92, description: 'Seasonal crop planning, rotation techniques, and yield optimization' },
  { name: 'Soil Science', icon: Mountain, level: 88, description: 'Soil health analysis, nutrient management, and conservation practices' },
  { name: 'Plant Pathology', icon: Bug, level: 85, description: 'Disease identification, prevention strategies, and organic remedies' },
  { name: 'Irrigation Systems', icon: Droplets, level: 80, description: 'Modern irrigation methods, water conservation, and drip systems' },
  { name: 'Agricultural Chemistry', icon: FlaskConical, level: 83, description: 'Fertilizer application, soil pH management, and organic amendments' },
  { name: 'Research Methods', icon: Microscope, level: 78, description: 'Field trials, data collection, statistical analysis, and reporting' },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 lg:py-32 relative overflow-hidden" style={{ backgroundColor: '#FAF8FF' }}>
      {/* Background decorations */}
      <div className="absolute top-20 -right-20 w-96 h-96 rounded-full opacity-[0.07] blur-3xl" style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />
      <div className="absolute bottom-20 -left-20 w-80 h-80 rounded-full opacity-[0.05] blur-3xl" style={{ background: 'radial-gradient(circle, #06B6D4, transparent)' }} />
      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <FadeInView>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-body text-xs font-semibold tracking-widest uppercase" style={{ color: '#8B5CF6' }}>Skills & Expertise</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mt-3" style={{ color: '#1E1033' }}>
              Agricultural <span className="gradient-text">Knowledge</span>
            </h2>
            <p className="font-body text-base mt-4" style={{ color: '#6B5F7B' }}>Four years of rigorous study and hands-on experience have equipped me with a diverse skill set in modern agriculture.</p>
            <div className="w-12 h-1 rounded-full mt-6 mx-auto" style={{ background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }} />
          </div>
        </FadeInView>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <FadeInView key={index} delay={index * 0.08}>
                <motion.div
                  whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(139,92,246,0.1)' }}
                  transition={{ duration: 0.3 }}
                  className="group p-6 rounded-2xl relative overflow-hidden cursor-default"
                  style={{ backgroundColor: '#FFFFFF', border: '1px solid #E9E4F0', boxShadow: '0 4px 20px rgba(139,92,246,0.04)' }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-[0.06] blur-2xl transition-opacity duration-500" style={{ background: '#8B5CF6' }} />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #F5F3FF, #EDE9FE)' }}>
                        <Icon size={24} style={{ color: '#8B5CF6' }} />
                      </div>
                      <span className="font-mono text-2xl font-bold gradient-text">{skill.level}%</span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold mb-2" style={{ color: '#1E1033' }}>{skill.name}</h3>
                    <p className="font-body text-sm leading-relaxed mb-4" style={{ color: '#8B7FA0' }}>{skill.description}</p>
                    <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#F3EEFF' }}>
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: index * 0.1, ease: 'easeOut' }}
                        style={{ background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }}
                      />
                    </div>
                  </div>
                </motion.div>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
