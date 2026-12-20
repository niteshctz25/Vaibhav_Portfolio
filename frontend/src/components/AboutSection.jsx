import React from 'react';
import { aboutMe } from '../data/mock';
import { AnimatedCounter, FadeInView } from './Animations';

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-ivory-warm border-b border-[#E5DDD0] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <FadeInView>
              <div className="lg:sticky lg:top-24">
                <p className="eyebrow mb-2">02 &mdash; About Me</p>
                <h2
                  className="font-heading font-semibold tracking-tight text-[#283E4D] leading-tight"
                  style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.55rem)' }}
                >
                  Rooted in Soil,
                  <br />
                  Driven by Strategy
                </h2>
                <div className="teal-rule mt-5" />

                <div className="mt-7 academic-card p-3 overflow-hidden">
                  <div className="rounded-[14px] overflow-hidden border border-[#E6DFD3]">
                    <img
                      src={`${process.env.PUBLIC_URL}/images/about-seedlings.jpg`}
                      alt="Crop seedlings emerging from fertile soil"
                      className="w-full h-56 sm:h-60 object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-2 pt-3 pb-1 flex items-center justify-between meta-label">
                    <span>Field &middot; Strategy &middot; Community</span>
                    <span className="text-[#3F808B]">Lucknow</span>
                  </div>
                </div>
              </div>
            </FadeInView>
          </div>

          <div className="lg:col-span-7">
            <div className="academic-card p-7 sm:p-9 space-y-5">
              {aboutMe.paragraphs.map((paragraph, index) => (
                <FadeInView key={index} delay={index * 0.06}>
                  <p className="font-body text-sm sm:text-[15.5px] leading-[1.82] text-[#4A5560]">
                    {index === 0 && (
                      <span className="font-heading text-5xl font-semibold float-left mr-3.5 mt-1 leading-[0.82] text-[#3F808B]">
                        {paragraph.charAt(0)}
                      </span>
                    )}
                    {index === 0 ? paragraph.slice(1) : paragraph}
                  </p>
                </FadeInView>
              ))}
            </div>

            <FadeInView delay={0.18}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
                {[
                  { value: '4', suffix: '+', label: 'Years of Agricultural Study', tint: 'tint-slate' },
                  { value: '10', suffix: '+', label: 'Projects & Initiatives', tint: 'tint-sand' },
                  { value: '50', suffix: '+', label: 'Community Events', tint: 'tint-teal' }
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`stat-card p-5 text-center ${stat.tint}`}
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
