import React from 'react';
import { motion } from 'framer-motion';
import { Award, Target, Users, Handshake, Sparkles, Heart, Shield, Globe } from 'lucide-react';
import { leadership } from '../data/mock';
import { Card, CardContent } from './ui/card';

const FadeInView = ({ children, delay = 0, className = '' }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>{children}</motion.div>
);

const responsibilityIcons = [Target, Users, Handshake, Award];
const valueIcons = [Sparkles, Heart, Shield, Globe];

const LeadershipSection = () => {
  return (
    <section id="leadership" className="py-24 lg:py-32 relative" style={{ backgroundColor: '#FEFCFF' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInView>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-body text-xs font-semibold tracking-widest uppercase" style={{ color: '#8B5CF6' }}>Leadership & Experience</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mt-3" style={{ color: '#1E1033' }}>
              Making an Impact Through <span className="gradient-text">Leadership</span>
            </h2>
            <div className="w-12 h-1 rounded-full mt-6 mx-auto" style={{ background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }} />
          </div>
        </FadeInView>

        <FadeInView delay={0.1}>
          <div className="rounded-3xl p-8 lg:p-12 mb-16 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1E1033 0%, #2D1B4E 50%, #1A1145 100%)' }}>
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-[0.15] blur-3xl" style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />
            <div className="absolute bottom-0 left-10 w-48 h-48 rounded-full opacity-[0.1] blur-3xl" style={{ background: 'radial-gradient(circle, #06B6D4, transparent)' }} />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(139,92,246,0.2)' }}>
                  <Award size={20} style={{ color: '#C4B5FD' }} />
                </div>
                <span className="font-body text-sm font-medium tracking-wide uppercase" style={{ color: '#C4B5FD' }}>Current Role</span>
              </div>
              <h3 className="font-heading text-3xl lg:text-4xl font-bold text-white mb-2">{leadership.role}</h3>
              <p className="font-body text-xl" style={{ color: '#C4B5FD' }}>{leadership.organization}</p>
              <p className="font-body text-base mb-6" style={{ color: '#8B7FA0' }}>{leadership.chapter}</p>
              <p className="font-body text-base leading-relaxed max-w-2xl" style={{ color: '#B4A7CE' }}>{leadership.description}</p>
            </div>
          </div>
        </FadeInView>

        <div className="grid md:grid-cols-2 gap-5 mb-16">
          {leadership.responsibilities.map((item, index) => {
            const Icon = responsibilityIcons[index];
            return (
              <FadeInView key={index} delay={index * 0.1}>
                <Card className="border shadow-sm hover:shadow-md h-full" style={{ backgroundColor: '#FEFCFF', borderColor: '#E9E4F0', transition: 'box-shadow 0.3s ease' }}>
                  <CardContent className="p-6 lg:p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#F5F3FF' }}>
                        <Icon size={20} style={{ color: '#8B5CF6' }} />
                      </div>
                      <div>
                        <h4 className="font-heading text-lg font-semibold mb-2" style={{ color: '#1E1033' }}>{item.title}</h4>
                        <p className="font-body text-sm leading-relaxed" style={{ color: '#6B5F7B' }}>{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeInView>
            );
          })}
        </div>

        <FadeInView delay={0.2}>
          <div className="text-center mb-8">
            <h3 className="font-heading text-2xl font-bold" style={{ color: '#1E1033' }}>Lucknow Medhavi \u2014 Core Values</h3>
          </div>
        </FadeInView>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {leadership.values.map((value, index) => {
            const Icon = valueIcons[index];
            return (
              <FadeInView key={index} delay={index * 0.08}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }} className="text-center p-6 rounded-2xl shadow-sm" style={{ backgroundColor: '#FAF5FF' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: '#F5F3FF' }}>
                    <Icon size={22} style={{ color: '#8B5CF6' }} />
                  </div>
                  <h4 className="font-heading text-base font-semibold mb-1" style={{ color: '#1E1033' }}>{value.name}</h4>
                  <p className="font-body text-xs" style={{ color: '#8B7FA0' }}>{value.description}</p>
                </motion.div>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
