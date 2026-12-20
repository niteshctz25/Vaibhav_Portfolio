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
    subtitle: 'Field & laboratory foundation from B.Sc. Agriculture',
    badge: 'Science Track'
  },
  {
    id: 'agribusiness',
    label: 'Agribusiness & Management',
    subtitle: 'Strategic & commercial focus from MBA in Agribusiness',
    badge: 'Management Track'
  }
];

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState('agriculture');
  const activeSkills = skillTracks[activeTab];
  const currentTabMeta = tabs.find((t) => t.id === activeTab);

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 lg:py-24 bg-band-pearl border-b border-[#D0D5DD] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-2">03 &mdash; Capabilities</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#111215] leading-tight"
                style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)' }}
              >
                Science &amp; Management Capabilities
              </h2>
            </div>

            <div
              className="inline-flex flex-col sm:flex-row p-1 rounded-xl gap-1 border border-[#CFD4DC] bg-[#E7E9EE] w-full sm:w-auto"
              role="tablist"
              aria-label="Capability tracks"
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
                    style={{ color: isActive ? '#FFFFFF' : '#353942' }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-active-tab"
                        className="absolute inset-0 rounded-lg bg-[#16181C] shadow-sm"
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
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] mb-6 text-[#5D626E]">
              {currentTabMeta?.subtitle}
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
                    className="frame-card corner-frame rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E5E7EB]">
                        <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-[#16181C] text-white shadow-sm">
                          <Icon size={20} />
                        </div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#878D99]">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-semibold mb-2 text-[#111215]">
                        {skill.name}
                      </h3>
                      <p className="font-body text-sm leading-relaxed text-[#4B505C]">
                        {skill.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#ECEEF2] flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.12em]">
                      <span className="text-[#5D626E]">Core Competency</span>
                      <span className="px-2.5 py-1 rounded bg-[#F2F3F5] border border-[#D6DAE0] text-[#16181C]">
                        {currentTabMeta?.badge}
                      </span>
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
