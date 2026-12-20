import React from 'react';
import { Leaf, BookOpen, Home, Users, Quote } from 'lucide-react';
import { visionPoints } from '../data/mock';
import { FadeInView } from './Animations';

const iconMap = { Leaf, BookOpen, Home, Users };

const VisionSection = () => {
  return (
    <section
      id="vision"
      className="py-16 sm:py-20 lg:py-24 bg-ivory-soft border-b border-[#E5DDD0] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="max-w-2xl mb-12">
            <p className="eyebrow mb-2">05 &mdash; My Vision</p>
            <h2
              className="font-heading font-semibold tracking-tight text-[#283E4D] leading-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.55rem)' }}
            >
              Building a Sustainable Future in Agriculture
            </h2>
            <p className="font-body text-sm sm:text-base mt-3.5 leading-relaxed text-[#4A5560]">
              I envision a future where modern agricultural knowledge and sound business models
              empower every farmer, where communities thrive through collaboration, and where
              sustainable practices ensure food security for generations to come.
            </p>
            <div className="teal-rule mt-5" />
          </div>
        </FadeInView>

        <div className="grid md:grid-cols-2 gap-5">
          {visionPoints.map((point, index) => {
            const Icon = iconMap[point.icon] || Leaf;
            const isAlt = index % 2 === 1;
            return (
              <FadeInView key={point.title} delay={index * 0.06}>
                <div className="academic-card p-6 sm:p-7 h-full">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={
                        isAlt
                          ? { backgroundColor: '#FBF0E4', color: '#D9822B' }
                          : { backgroundColor: '#EBF3F4', color: '#3F808B' }
                      }
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <span className="meta-label">Pillar 0{index + 1}</span>
                      <h3 className="font-heading text-lg sm:text-xl font-semibold mt-0.5 mb-2 text-[#283E4D]">
                        {point.title}
                      </h3>
                      <p className="font-body text-sm leading-relaxed text-[#4A5560]">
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
          <div className="mt-10 tint-teal rounded-[22px] p-8 sm:p-11 text-center shadow-sm">
            <Quote size={26} className="mx-auto mb-4 text-[#3F808B] opacity-70" />
            <blockquote
              className="font-heading italic font-medium text-[#283E4D] leading-snug max-w-3xl mx-auto"
              style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.7rem)' }}
            >
              &ldquo;The ultimate goal of farming is not the growing of crops, but the cultivation
              and perfection of human beings.&rdquo;
            </blockquote>
            <p className="meta-label mt-5 text-[#3F808B]">Masanobu Fukuoka</p>
          </div>
        </FadeInView>
      </div>
    </section>
  );
};

export default VisionSection;
