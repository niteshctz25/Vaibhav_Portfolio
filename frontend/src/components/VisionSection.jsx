import React from 'react';
import { Leaf, BookOpen, Home, Users, Quote } from 'lucide-react';
import { visionPoints } from '../data/mock';
import { FadeInView } from './Animations';

const iconMap = { Leaf, BookOpen, Home, Users };

const VisionSection = () => {
  return (
    <section
      id="vision"
      className="py-16 sm:py-20 lg:py-24 surface-paper border-b border-[#DCE1E8] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="max-w-2xl mb-12">
            <p className="eyebrow mb-2">My Vision</p>
            <h2
              className="font-heading font-semibold tracking-tight text-[#111827] leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}
            >
              Building a Sustainable Future in Agriculture
            </h2>
            <p className="font-body text-sm sm:text-base mt-3.5 leading-relaxed text-[#4B5563]">
              I envision a future where modern agricultural knowledge and sound business models
              empower every farmer, where communities thrive through collaboration, and where
              sustainable practices ensure food security for generations to come.
            </p>
            <div className="rule-accent mt-5" />
          </div>
        </FadeInView>

        <div className="grid md:grid-cols-2 gap-5">
          {visionPoints.map((point, index) => {
            const Icon = iconMap[point.icon] || Leaf;
            return (
              <FadeInView key={point.title} delay={index * 0.06}>
                <div className="editorial-card rounded-xl p-6 sm:p-7 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#EEF3F9] text-[#1E3A5F]">
                      <Icon size={21} />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8A5A18]">
                        0{index + 1}
                      </span>
                      <h3 className="font-heading text-lg sm:text-xl font-semibold mt-0.5 mb-1.5 text-[#111827]">
                        {point.title}
                      </h3>
                      <p className="font-body text-sm leading-relaxed text-[#4B5563]">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInView>
            );
          })}
        </div>

        <FadeInView delay={0.18}>
          <div className="mt-10 rounded-2xl p-8 sm:p-10 silver-panel text-center">
            <Quote size={26} className="mx-auto mb-4 text-[#1E3A5F] opacity-60" />
            <blockquote
              className="font-heading font-medium text-[#111827] leading-snug max-w-3xl mx-auto"
              style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.6rem)' }}
            >
              &ldquo;The ultimate goal of farming is not the growing of crops, but the cultivation
              and perfection of human beings.&rdquo;
            </blockquote>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] mt-4 text-[#64748B]">
              Masanobu Fukuoka
            </p>
          </div>
        </FadeInView>
      </div>
    </section>
  );
};

export default VisionSection;
