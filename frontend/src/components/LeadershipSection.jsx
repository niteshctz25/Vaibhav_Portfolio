import React from 'react';
import { Award, Target, Users, Handshake, Sparkles, Heart, Shield, Globe } from 'lucide-react';
import { leadership } from '../data/mock';
import { FadeInView } from './Animations';

const responsibilityIcons = [Target, Users, Handshake, Award];
const valueIcons = [Sparkles, Heart, Shield, Globe];

const LeadershipSection = () => {
  return (
    <section
      id="leadership"
      className="py-16 sm:py-20 lg:py-24 bg-band-silver border-b border-[#D0D5DD]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">04 &mdash; Leadership &amp; Experience</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#111215] leading-tight"
                style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)' }}
              >
                Community Leadership
              </h2>
            </div>
            <p className="font-body text-sm text-[#5D626E] max-w-md leading-relaxed">
              Leading youth empowerment and community outreach initiatives across Lucknow.
            </p>
          </div>
        </FadeInView>

        {/* High-contrast charcoal role panel */}
        <FadeInView delay={0.06}>
          <div className="frame-card-dark corner-frame corner-frame-light rounded-2xl p-7 sm:p-10 mb-8 text-white">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white font-mono text-[10px] uppercase tracking-[0.12em]">
                  <Award size={12} />
                  Current Role
                </div>
                <h3 className="font-heading text-2xl sm:text-4xl font-semibold leading-tight">
                  {leadership.role} &mdash; {leadership.organization}
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#C5CAD2] mt-2 mb-5">
                  {leadership.chapter}
                </p>
                <p className="font-body text-sm sm:text-base leading-relaxed text-white/75 max-w-2xl">
                  {leadership.description}
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-xl p-5 bg-white/5 border border-white/12 space-y-3 font-body text-sm">
                  <div className="flex justify-between pb-2.5 border-b border-white/10">
                    <span className="text-white/55">Organization</span>
                    <span className="font-medium text-white">Medha</span>
                  </div>
                  <div className="flex justify-between pb-2.5 border-b border-white/10">
                    <span className="text-white/55">Chapter</span>
                    <span className="font-medium text-white">Lucknow, UP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/55">Focus</span>
                    <span className="font-medium text-white">Youth &amp; Rural Impact</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeInView>

        <div className="grid md:grid-cols-2 gap-5 mb-12">
          {leadership.responsibilities.map((item, index) => {
            const Icon = responsibilityIcons[index];
            return (
              <FadeInView key={item.title} delay={index * 0.06}>
                <div className="frame-card corner-frame rounded-2xl p-6 sm:p-7 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#16181C] text-white">
                      <Icon size={19} />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#878D99]">
                        Responsibility 0{index + 1}
                      </span>
                      <h4 className="font-heading text-lg font-semibold text-[#111215] mt-0.5 mb-2">
                        {item.title}
                      </h4>
                      <p className="font-body text-sm leading-relaxed text-[#4B505C]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInView>
            );
          })}
        </div>

        <FadeInView delay={0.12}>
          <div className="mb-6">
            <p className="eyebrow mb-1.5">Guiding Principles</p>
            <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#111215]">
              Lucknow Medhavi &mdash; Core Values
            </h3>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leadership.values.map((value, index) => {
            const Icon = valueIcons[index];
            return (
              <FadeInView key={value.name} delay={index * 0.05}>
                <div className="frame-card rounded-xl p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#F2F3F5] border border-[#D6DAE0] text-[#16181C]">
                        <Icon size={18} />
                      </div>
                      <span className="font-mono text-[10px] text-[#878D99]">
                        0{index + 1}
                      </span>
                    </div>
                    <h4 className="font-heading text-lg font-semibold text-[#111215] mb-1.5">
                      {value.name}
                    </h4>
                    <p className="font-body text-xs sm:text-sm leading-relaxed text-[#4B505C]">
                      {value.description}
                    </p>
                  </div>
                </div>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
