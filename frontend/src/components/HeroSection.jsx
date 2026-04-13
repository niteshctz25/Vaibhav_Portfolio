import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileText, Mail, Compass, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/mock';
import { TypewriterText } from './Animations';

const FloatingOrb = ({ className, delay = 0, size = 'w-72 h-72' }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl ${size} ${className}`}
    animate={{
      y: [0, -30, 0],
      x: [0, 15, 0],
      scale: [1, 1.1, 1],
    }}
    transition={{ duration: 8, delay, repeat: Infinity, ease: 'easeInOut' }}
  />
);

const HeroSection = () => {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0F0B1E 0%, #1A1145 30%, #1E1033 60%, #0F172A 100%)' }}
    >
      {/* Animated background orbs */}
      <FloatingOrb className="top-10 right-10 opacity-[0.15]" size="w-96 h-96" style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />
      <FloatingOrb className="bottom-20 left-0 opacity-[0.1]" size="w-80 h-80" delay={2} style={{ background: 'radial-gradient(circle, #06B6D4, transparent)' }} />
      <FloatingOrb className="top-1/2 left-1/3 opacity-[0.08]" size="w-64 h-64" delay={4} style={{ background: 'radial-gradient(circle, #F472B6, transparent)' }} />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full pt-28 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Avatar/Logo side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex justify-center lg:justify-start order-1"
          >
            <div className="relative">
              {/* Rotating gradient ring */}
              <motion.div
                className="absolute -inset-6 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #8B5CF6, #06B6D4, #F472B6, #8B5CF6)',
                  padding: '2px',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-full h-full rounded-full" style={{ background: '#1E1033' }} />
              </motion.div>

              <div
                className="w-72 h-72 lg:w-80 lg:h-80 rounded-full flex items-center justify-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.1) 50%, rgba(244,114,182,0.1) 100%)',
                  boxShadow: '0 0 80px rgba(139,92,246,0.2), inset 0 0 60px rgba(139,92,246,0.05)',
                }}
              >
                <span className="font-heading text-7xl lg:text-8xl font-bold select-none gradient-text">
                  VS
                </span>
                <div
                  className="absolute bottom-6 right-8 w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)' }}
                >
                  <span className="text-white text-sm font-body font-bold">Ag</span>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -bottom-4 -right-4 px-4 py-2 rounded-full shadow-lg glass-dark"
              >
                <span className="font-body text-xs font-semibold" style={{ color: '#C4B5FD' }}>
                  <Sparkles size={12} className="inline mr-1" style={{ color: '#F472B6' }} />
                  Final Year Student
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 glass-dark"
            >
              <motion.div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: '#06B6D4' }}
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="font-body text-xs font-medium tracking-wider uppercase" style={{ color: '#C4B5FD' }}>
                Welcome to my world
              </span>
            </motion.div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              <span className="text-white">{personalInfo.name.split(' ')[0]} </span>
              <span className="gradient-text">{personalInfo.name.split(' ').slice(1).join(' ')}</span>
            </h1>

            <p className="font-body text-lg lg:text-xl font-medium mb-4" style={{ color: '#A78BFA' }}>
              <TypewriterText
                texts={['B.Sc. Agriculture Student', 'Youth Leader & Changemaker', 'Sustainable Farming Advocate', 'Community Development Champion']}
                speed={70} deleteSpeed={35} pauseDuration={2500}
              />
            </p>

            <p className="font-body text-base lg:text-lg leading-relaxed mb-8 max-w-lg" style={{ color: 'rgba(196,181,253,0.6)' }}>
              {personalInfo.intro}. Dedicated to empowering farming communities and building a greener, more equitable future through knowledge and collaboration.
            </p>

            <div className="flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,92,246,0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#vision')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-body text-sm font-medium transition-all duration-300 text-white"
                style={{ background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)' }}
              >
                <Compass size={16} /> My Vision
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#resume')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-body text-sm font-medium transition-all duration-300 gradient-border"
                style={{ color: '#C4B5FD', background: 'transparent' }}
              >
                <FileText size={16} /> Resume
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-body text-sm font-medium transition-all duration-300"
                style={{ color: 'rgba(196,181,253,0.5)', border: '1px solid rgba(139,92,246,0.2)' }}
              >
                <Mail size={16} /> Contact
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }} className="flex justify-center mt-16 lg:mt-20">
          <motion.button onClick={() => scrollTo('#about')} animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="flex flex-col items-center gap-2 opacity-40 hover:opacity-70 transition-opacity duration-300">
            <span className="font-body text-xs tracking-wider" style={{ color: 'rgba(196,181,253,0.5)' }}>Scroll</span>
            <ArrowDown size={16} style={{ color: 'rgba(196,181,253,0.5)' }} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
