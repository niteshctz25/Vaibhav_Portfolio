import React from 'react';
import { GraduationCap, Sprout, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { education } from '../data/mock';
import { FadeInView } from './Animations';

const EducationSection = () => {
  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 bg-band-pearl border-b border-[#D0D5DD]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">01 &mdash; Education</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#111215] leading-tight"
                style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)' }}
              >
                Academic Background
              </h2>
            </div>
            <p className="font-body text-sm sm:text-[15px] text-[#5D626E] max-w-md leading-relaxed">
              A foundation in agricultural science paired with graduate management training in
              agribusiness.
            </p>
          </div>
        </FadeInView>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((item, index) => {
            const isCurrent = item.status === 'Currently Pursuing';
            const Icon = isCurrent ? GraduationCap : Sprout;

            return (
              <FadeInView key={item.degree} delay={index * 0.08} className="h-full">
                <article
                  className={`rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between corner-frame ${
                    isCurrent
                      ? 'frame-card-dark corner-frame-light text-white'
                      : 'frame-card text-[#111215]'
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between gap-4 pb-5 mb-6 border-b ${
                        isCurrent ? 'border-white/12' : 'border-[#E2E5EB]'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] px-3 py-1 rounded-full font-medium border ${
                          isCurrent
                            ? 'bg-white/10 text-white border-white/20'
                            : 'bg-[#16181C] text-white border-[#16181C]'
                        }`}
                      >
                        {isCurrent ? <Clock size={11} /> : <CheckCircle2 size={11} />}
                        {item.status}
                      </span>

                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                          isCurrent
                            ? 'bg-white/10 text-white border-white/15'
                            : 'bg-[#F2F3F5] text-[#16181C] border-[#D0D5DD]'
                        }`}
                      >
                        <Icon size={19} />
                      </div>
                    </div>

                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.1em] mb-1.5 ${
                        isCurrent ? 'text-white/55' : 'text-[#5D626E]'
                      }`}
                    >
                      {item.focus}
                    </p>
                    <h3 className="font-heading text-xl sm:text-2xl font-semibold leading-snug">
                      {item.degree}
                    </h3>
                    <p
                      className={`font-body text-sm sm:text-[15px] font-medium mt-1.5 mb-4 ${
                        isCurrent ? 'text-[#D6DAE0]' : 'text-[#353942]'
                      }`}
                    >
                      Specialization: {item.specialization}
                    </p>
                    <p
                      className={`font-body text-sm leading-relaxed mb-6 ${
                        isCurrent ? 'text-white/75' : 'text-[#4B505C]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`pt-5 border-t ${
                      isCurrent ? 'border-white/12' : 'border-[#E2E5EB]'
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] uppercase tracking-[0.12em] mb-3 ${
                        isCurrent ? 'text-white/50' : 'text-[#6B7280]'
                      }`}
                    >
                      Key Coursework &amp; Focus
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className={`flex items-center gap-2 font-body text-xs sm:text-sm ${
                            isCurrent ? 'text-white/85' : 'text-[#2B2F36]'
                          }`}
                        >
                          <ArrowRight
                            size={12}
                            className={`flex-shrink-0 ${
                              isCurrent ? 'text-white/60' : 'text-[#16181C]'
                            }`}
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeInView>
            );
          })}
        </div>

        <FadeInView delay={0.14}>
          <div className="mt-6 frame-card rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="font-body text-sm sm:text-[15px] text-[#353942] max-w-2xl leading-relaxed">
              <strong className="font-semibold text-[#111215]">Why this combination matters:</strong>{' '}
              Understanding both field-level agronomy and commercial agribusiness management enables
              practical decisions that support farmers and build resilient rural enterprises.
            </p>
            <div className="flex items-center gap-2 font-mono text-[11px] flex-shrink-0">
              <span className="px-3 py-1.5 rounded-md bg-[#F2F3F5] border border-[#CFD4DC] text-[#16181C] font-medium">
                B.Sc. Agri
              </span>
              <span className="text-[#878D99]">+</span>
              <span className="px-3 py-1.5 rounded-md bg-[#16181C] text-white font-medium">
                MBA Agribusiness
              </span>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
};

export default EducationSection;
