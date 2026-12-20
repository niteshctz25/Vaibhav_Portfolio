import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sprout,
  FlaskConical,
  Bug,
  Droplets,
  Mountain,
  Microscope,
  Truck,
  TrendingUp,
  Landmark,
  Briefcase,
  Handshake,
  Leaf
} from 'lucide-react';
import { skillTracks } from '../data/mock';
import { FadeInView } from './Animations';

const iconMap = {
  Sprout,
  FlaskConical,
  Bug,
  Droplets,
  Mountain,
  Microscope,
  Truck,
  TrendingUp,
  Landmark,
  Briefcase,
  Handshake,
  Leaf
};

const tabs = [
  {
    id: 'agriculture',
    label: 'Agricultural Science',
    subtitle: 'Field expertise from B.Sc. Agriculture'
  },
  {
    id: 'agribusiness',
    label: 'Agribusiness & Management',
    subtitle: 'Strategic perspective from MBA in Agribusiness'
  }
];

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState('agriculture');
  const activeSkills = skillTracks[activeTab];

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 lg:py-24 surface-paper border-b border-[#DCE1E8] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-2">Skills &amp; Expertise</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#111827] leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}
              >
                Science &amp; Management Capabilities
              </h2>
            </div>

            <div
              className="inline-flex flex-col sm:flex-row p-1 rounded-xl gap-1 border border-[#DCE1E8] bg-[#F1F3F6] w-full sm:w-auto"
              role="tablist"
              aria-label="Skill categories"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    id={`skills-tab-${tab.id}`}
                    className="relative px-4 py-2 rounded-lg font-body text-sm font-medium transition-colors whitespace-nowrap"
                    style={{ color: isActive ? '#FFFFFF' : '#374151' }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-active-tab"
                        className="absolute inset-0 rounded-lg"
                        style={{ backgroundColor: '#1E3A5F' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </FadeInView>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.1em] mb-6 text-[#64748B]">
              {tabs.find((t) => t.id === activeTab)?.subtitle}
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeSkills.map((skill, index) => {
                const Icon = iconMap[skill.icon] || Sprout;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    className="editorial-card rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{
                            backgroundColor: activeTab === 'agriculture' ? '#EEF3F9' : '#FAF4EA',
                            color: activeTab === 'agriculture' ? '#1E3A5F' : '#8A5A18'
                          }}
                        >
                          <Icon size={20} />
                        </div>
                        <span
                          className="font-mono text-lg font-semibold"
                          style={{ color: activeTab === 'agriculture' ? '#1E3A5F' : '#8A5A18' }}
                        >
                          {skill.level}%
                        </span>
                      </div>

                      <h3 className="font-heading text-lg font-semibold mb-1.5 text-[#111827]">
                        {skill.name}
                      </h3>
                      <p className="font-body text-sm leading-relaxed mb-5 text-[#4B5563]">
                        {skill.description}
                      </p>
                    </div>

                    <div className="w-full h-1.5 rounded-full overflow-hidden bg-[#E9EDF2]">
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.7, delay: index * 0.05, ease: 'easeOut' }}
                        style={{
                          backgroundColor: activeTab === 'agriculture' ? '#1E3A5F' : '#8A5A18'
                        }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SkillsSection;
