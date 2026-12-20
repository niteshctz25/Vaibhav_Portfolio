import React from 'react';
import { aboutMe } from '../data/mock';
import { AnimatedCounter, FadeInView } from './Animations';

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 surface-silver border-b border-[#DCE1E8] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <FadeInView>
              <div className="lg:sticky lg:top-24">
                <p className="eyebrow mb-2">About Me</p>
                <h2
                  className="font-heading font-semibold tracking-tight text-[#111827] leading-tight"
                  style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}
                >
                  Rooted in Soil,
                  <br />
                  Driven by Strategy
                </h2>
                <div className="rule-accent mt-5" />

                <div className="mt-7 rounded-2xl overflow-hidden border border-[#DCE1E8] bg-white shadow-sm">
                  <img
                    src={`${process.env.PUBLIC_URL}/images/about-seedlings.jpg`}
                    alt="Healthy green crop seedlings emerging from fertile soil"
                    className="w-full h-56 sm:h-64 lg:h-60 object-cover"
                    loading="lazy"
                  />
                  <div className="px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B] border-t border-[#DCE1E8]">
                    Agriculture &middot; Agribusiness &middot; Community
                  </div>
                </div>
              </div>
            </FadeInView>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DCE1E8] rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
              {aboutMe.paragraphs.map((paragraph, index) => (
                <FadeInView key={index} delay={index * 0.06}>
                  <p className="font-body text-sm sm:text-base leading-[1.78] text-[#374151]">
                    {index === 0 && (
                      <span className="font-heading text-5xl font-semibold float-left mr-3 mt-1 leading-[0.86] text-[#1E3A5F]">
                        {paragraph.charAt(0)}
                      </span>
                    )}
                    {index === 0 ? paragraph.slice(1) : paragraph}
                  </p>
                </FadeInView>
              ))}
            </div>

            <FadeInView delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 mt-5 p-6 sm:p-7 rounded-2xl bg-white border border-[#DCE1E8] divide-y sm:divide-y-0 sm:divide-x divide-[#DCE1E8] shadow-sm">
                {[
                  { value: '4', suffix: '+', label: 'Years of Agricultural Study' },
                  { value: '10', suffix: '+', label: 'Projects & Initiatives' },
                  { value: '50', suffix: '+', label: 'Community Events' }
                ].map((stat, index) => (
                  <div
                    key={stat.label}
                    className={index > 0 ? 'pt-5 sm:pt-0 sm:pl-4' : ''}
                  >
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      label={stat.label}
                    />
                  </div>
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
