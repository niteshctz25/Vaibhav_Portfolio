import React from 'react';
import { Award, Target, Users, Handshake, Sparkles, Heart, Shield, Globe } from 'lucide-react';
import { leadership } from '../data/mock';
import { FadeInView } from './Animations';

const responsibilityIcons = [Target, Users, Handshake, Award];
const valueIcons = [Sparkles, Heart, Shield, Globe];
const valueTints = [
  { card: 'tint-slate', iconBg: 'rgba(63, 128, 139, 0.12)', iconColor: '#3F808B' },
  { card: 'tint-sand', iconBg: 'rgba(184, 138, 88, 0.15)', iconColor: '#B88A58' },
  { card: 'tint-champagne', iconBg: 'rgba(217, 130, 43, 0.14)', iconColor: '#D9822B' },
  { card: 'tint-teal', iconBg: 'rgba(63, 128, 139, 0.12)', iconColor: '#3F808B' }
];

const LeadershipSection = () => {
  return (
    <section
      id="leadership"
      className="py-16 sm:py-20 lg:py-24 bg-ivory-warm border-b border-[#E5DDD0]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">04 &mdash; Leadership &amp; Experience</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#283E4D] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.55rem)' }}
              >
                Community Leadership
              </h2>
            </div>
            <p className="font-body text-sm text-[#4A5560] max-w-md leading-relaxed">
              Leading youth empowerment and community outreach initiatives across Lucknow.
            </p>
          </div>
        </FadeInView>

        {/* Light airy featured role card (no dark slab) */}
        <FadeInView delay={0.06}>
          <div className="tint-champagne rounded-[22px] p-7 sm:p-10 mb-8 shadow-sm">
            <div className="grid md:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="md:col-span-8">
                <div className="inline-flex items-center gap-2 mb-5 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#EEDBC5] text-[#B86E22] font-body text-xs font-semibold">
                  <Award size={13} />
                  Current Leadership Role
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-[#283E4D] leading-tight">
                  {leadership.role} &mdash; {leadership.organization}
                </h3>
                <p className="meta-label text-[#B88A58] mt-2 mb-4">{leadership.chapter}</p>
                <p className="font-body text-sm sm:text-base leading-relaxed text-[#4A5560] max-w-2xl">
                  {leadership.description}
                </p>
              </div>

              <div className="md:col-span-4">
                <div className="rounded-2xl p-5 bg-white/90 border border-[#EEDBC5] space-y-3 font-body text-sm shadow-sm">
                  <div className="flex justify-between pb-2.5 border-b border-[#F2E6D7]">
                    <span className="text-[#6B7680]">Organization</span>
                    <span className="font-semibold text-[#283E4D]">Medha</span>
                  </div>
                  <div className="flex justify-between pb-2.5 border-b border-[#F2E6D7]">
                    <span className="text-[#6B7680]">Chapter</span>
                    <span className="font-semibold text-[#283E4D]">Lucknow, UP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7680]">Tenure</span>
                    <span className="font-semibold text-[#3F808B]">2+ Years</span>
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
                <div className="academic-card p-6 sm:p-7 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#EBF3F4] text-[#3F808B]">
                      <Icon size={19} />
                    </div>
                    <div>
                      <span className="meta-label">Responsibility 0{index + 1}</span>
                      <h4 className="font-heading text-lg font-semibold text-[#283E4D] mt-0.5 mb-2">
                        {item.title}
                      </h4>
                      <p className="font-body text-sm leading-relaxed text-[#4A5560]">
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
            <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#283E4D]">
              Lucknow Medhavi &mdash; Core Values
            </h3>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {leadership.values.map((value, index) => {
            const Icon = valueIcons[index];
            const tint = valueTints[index % valueTints.length];
            return (
              <FadeInView key={value.name} delay={index * 0.05}>
                <div className={`stat-card p-6 h-full ${tint.card}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: tint.iconBg, color: tint.iconColor }}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="meta-label">0{index + 1}</span>
                  </div>
                  <h4 className="font-heading text-lg font-semibold text-[#283E4D] mb-1.5">
                    {value.name}
                  </h4>
                  <p className="font-body text-xs sm:text-sm leading-relaxed text-[#4A5560]">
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
