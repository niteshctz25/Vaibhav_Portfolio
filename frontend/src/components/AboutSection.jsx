import React from 'react';
import { motion } from 'framer-motion';
import { aboutMe } from '../data/mock';
import { AnimatedCounter } from './Animations';

const FadeInView = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    className={className}
  >
    {children}
  </motion.div>
);

const AboutSection = () => {
  return (
    <section id="about" className="py-24 lg:py-32 relative" style={{ backgroundColor: '#FAF8FF' }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px" style={{ backgroundColor: '#E9E4F0' }} />
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <FadeInView>
              <div className="lg:sticky lg:top-28">
                <span className="font-body text-xs font-semibold tracking-widest uppercase" style={{ color: '#8B5CF6' }}>About Me</span>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold mt-3 leading-tight" style={{ color: '#1E1033' }}>
                  My Story &<br />Journey
                </h2>
                <div className="w-12 h-1 rounded-full mt-6" style={{ background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }} />
                <div className="mt-8 rounded-2xl overflow-hidden shadow-sm hidden lg:block" style={{ border: '1px solid #E9E4F0' }}>
                  <img src="https://images.unsplash.com/photo-1592079927431-3f8ced0dacc6?w=500&h=350&fit=crop" alt="Green seedlings" className="w-full h-48 object-cover" loading="lazy" />
                </div>
              </div>
            </FadeInView>
          </div>
          <div className="lg:col-span-8">
            <div className="space-y-6">
              {aboutMe.paragraphs.map((paragraph, index) => (
                <FadeInView key={index} delay={index * 0.1}>
                  <p className="font-body text-base lg:text-lg leading-relaxed" style={{ color: '#4A3F5C' }}>
                    {index === 0 && <span className="font-heading text-5xl font-bold float-left mr-3 mt-1 leading-none gradient-text">{paragraph.charAt(0)}</span>}
                    {index === 0 ? paragraph.slice(1) : paragraph}
                  </p>
                </FadeInView>
              ))}
            </div>
            <FadeInView delay={0.3}>
              <div className="grid grid-cols-3 gap-6 mt-12 p-8 rounded-2xl glass" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.05), rgba(6,182,212,0.03))' }}>
                {[
                  { value: '4', suffix: '+', label: 'Years of Study' },
                  { value: '10', suffix: '+', label: 'Projects & Initiatives' },
                  { value: '50', suffix: '+', label: 'Community Events' },
                ].map((stat, index) => (
                  <AnimatedCounter key={index} value={stat.value} suffix={stat.suffix} label={stat.label} />
                ))}
              </div>
            </FadeInView>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
