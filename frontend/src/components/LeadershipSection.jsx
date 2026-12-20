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
      className="py-16 sm:py-20 lg:py-24 surface-silver border-b border-[#DCE1E8]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">Leadership &amp; Experience</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#111827] leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}
              >
                Community Leadership
              </h2>
            </div>
            <p className="font-body text-sm text-[#4B5563] max-w-md leading-relaxed">
              Leading youth empowerment and community outreach initiatives across Lucknow.
            </p>
          </div>
        </FadeInView>

        <FadeInView delay={0.06}>
          <div className="bg-white border border-[#DCE1E8] rounded-2xl p-6 sm:p-8 lg:p-10 mb-8 shadow-sm">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 mb-4 px-2.5 py-1 rounded-md bg-[#EEF3F9] text-[#1E3A5F] font-mono text-[11px] uppercase tracking-[0.08em] font-medium">
                  <Award size={13} />
                  Current Role
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-[#111827]">
                  {leadership.role} &mdash; {leadership.organization}
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#8A5A18] mt-1.5 mb-4">
                  {leadership.chapter}
                </p>
                <p className="font-body text-sm sm:text-base leading-relaxed text-[#374151] max-w-2xl">
                  {leadership.description}
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-xl p-5 bg-[#F5F7FA] border border-[#DCE1E8] space-y-3 font-body text-sm">
                  <div className="flex justify-between pb-2.5 border-b border-[#DCE1E8]">
                    <span className="text-[#64748B]">Organization</span>
                    <span className="font-medium text-[#111827]">Medha</span>
                  </div>
                  <div className="flex justify-between pb-2.5 border-b border-[#DCE1E8]">
                    <span className="text-[#64748B]">Chapter</span>
                    <span className="font-medium text-[#111827]">Lucknow, UP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Focus</span>
                    <span className="font-medium text-[#1E3A5F]">Youth &amp; Rural Impact</span>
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
                <div className="editorial-card rounded-xl p-6 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#EEF3F9] text-[#1E3A5F]">
                      <Icon size={19} />
                    </div>
                    <div>
                      <h4 className="font-heading text-lg font-semibold text-[#111827] mb-1.5">
                        {item.title}
                      </h4>
                      <p className="font-body text-sm leading-relaxed text-[#4B5563]">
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
            <h3 className="font-heading text-xl font-semibold text-[#111827]">
              Lucknow Medhavi &mdash; Core Values
            </h3>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leadership.values.map((value, index) => {
            const Icon = valueIcons[index];
            return (
              <FadeInView key={value.name} delay={index * 0.05}>
                <div className="editorial-card rounded-xl p-5 h-full">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3.5 bg-[#FAF4EA] text-[#8A5A18]">
                    <Icon size={19} />
                  </div>
                  <h4 className="font-heading text-base font-semibold text-[#111827] mb-1">
                    {value.name}
                  </h4>
                  <p className="font-body text-xs sm:text-sm leading-relaxed text-[#4B5563]">
                    {value.description}
                  </p>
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
