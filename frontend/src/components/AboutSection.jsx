import React from 'react';
import { aboutMe } from '../data/mock';
import { AnimatedCounter, FadeInView } from './Animations';

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-band-silver border-b border-[#D0D5DD] relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <FadeInView>
              <div className="lg:sticky lg:top-24">
                <p className="eyebrow mb-2">02 &mdash; About Me</p>
                <h2
                  className="font-heading font-semibold tracking-tight text-[#111215] leading-tight"
                  style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)' }}
                >
                  Rooted in Soil,
                  <br />
                  Driven by Strategy
                </h2>
                <div className="section-rule mt-5" />

                <div className="mt-7 frame-card rounded-2xl p-2.5 overflow-hidden">
                  <div className="rounded-xl overflow-hidden border border-[#D6DAE0]">
                    <img
                      src={`${process.env.PUBLIC_URL}/images/about-seedlings.jpg`}
                      alt="Crop seedlings emerging from fertile soil"
                      className="w-full h-56 sm:h-60 object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-2.5 pt-3 pb-1 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.12em] text-[#5D626E]">
                    <span>Field &middot; Strategy &middot; Community</span>
                    <span>Lucknow</span>
                  </div>
                </div>
              </div>
            </FadeInView>
          </div>

          <div className="lg:col-span-7">
            <div className="frame-card corner-frame rounded-2xl p-7 sm:p-9 space-y-5">
              {aboutMe.paragraphs.map((paragraph, index) => (
                <FadeInView key={index} delay={index * 0.06}>
                  <p className="font-body text-sm sm:text-[15.5px] leading-[1.82] text-[#353942]">
                    {index === 0 && (
                      <span className="font-heading text-5xl font-semibold float-left mr-3.5 mt-1 leading-[0.82] text-[#111215]">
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
                  { value: '4', suffix: '+', label: 'Years of Agricultural Study' },
                  { value: '10', suffix: '+', label: 'Projects & Initiatives' },
                  { value: '50', suffix: '+', label: 'Community Events' }
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="frame-card rounded-xl p-5 text-center"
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
