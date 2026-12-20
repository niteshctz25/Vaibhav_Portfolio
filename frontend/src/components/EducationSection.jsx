import React from 'react';
import { GraduationCap, Sprout, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { education } from '../data/mock';
import { FadeInView } from './Animations';

const EducationSection = () => {
  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 surface-paper border-b border-[#DCE1E8]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">Education</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#111827] leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}
              >
                Academic Background
              </h2>
            </div>
            <p className="font-body text-sm sm:text-[15px] text-[#4B5563] max-w-md leading-relaxed">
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
                  className="editorial-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between"
                  style={{
                    borderTopWidth: '3px',
                    borderTopColor: isCurrent ? '#8A5A18' : '#1E3A5F'
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-md font-medium"
                        style={
                          isCurrent
                            ? { backgroundColor: '#FAF4EA', color: '#8A5A18' }
                            : { backgroundColor: '#EEF3F9', color: '#1E3A5F' }
                        }
                      >
                        {isCurrent ? <Clock size={12} /> : <CheckCircle2 size={12} />}
                        {item.status}
                      </span>

                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={
                          isCurrent
                            ? { backgroundColor: '#FAF4EA', color: '#8A5A18' }
                            : { backgroundColor: '#EEF3F9', color: '#1E3A5F' }
                        }
                      >
                        <Icon size={20} />
                      </div>
                    </div>

                    <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#64748B] mb-1.5">
                      {item.focus}
                    </p>
                    <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#111827] leading-snug">
                      {item.degree}
                    </h3>
                    <p
                      className="font-body text-sm sm:text-base font-medium mt-1 mb-4"
                      style={{ color: isCurrent ? '#8A5A18' : '#1E3A5F' }}
                    >
                      Specialization: {item.specialization}
                    </p>
                    <p className="font-body text-sm leading-relaxed text-[#374151] mb-6">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#DCE1E8]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B] mb-3">
                      Key Coursework &amp; Focus
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 font-body text-xs sm:text-sm text-[#374151]"
                        >
                          <ArrowRight
                            size={12}
                            className="flex-shrink-0"
                            style={{ color: isCurrent ? '#8A5A18' : '#1E3A5F' }}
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
          <div className="mt-6 rounded-xl p-5 sm:p-6 silver-panel flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="font-body text-sm sm:text-[15px] text-[#1F2937] max-w-2xl leading-relaxed">
              <strong className="font-semibold text-[#111827]">Why this combination matters:</strong>{' '}
              Understanding both field-level agronomy and commercial agribusiness management enables
              practical decisions that support farmers and build resilient rural enterprises.
            </p>
            <div className="flex items-center gap-2 font-mono text-xs flex-shrink-0">
              <span className="px-3 py-1.5 rounded-md bg-white border border-[#D4DFEC] text-[#1E3A5F] font-medium">
                B.Sc. Agri
              </span>
              <span className="text-[#64748B]">+</span>
              <span className="px-3 py-1.5 rounded-md bg-white border border-[#EFE1C9] text-[#8A5A18] font-medium">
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
