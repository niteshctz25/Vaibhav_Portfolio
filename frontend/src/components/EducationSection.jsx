import React from 'react';
import { GraduationCap, Sprout, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { education } from '../data/mock';
import { FadeInView } from './Animations';

const EducationSection = () => {
  return (
    <section
      id="education"
      className="py-16 sm:py-20 lg:py-24 bg-ivory-soft border-b border-[#E5DDD0]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">01 &mdash; Academic Background</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#283E4D] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.55rem)' }}
              >
                Academic Journey &amp; Degrees
              </h2>
            </div>
            <p className="font-body text-sm sm:text-[15px] text-[#4A5560] max-w-md leading-relaxed">
              A strong foundation in agricultural science paired with graduate management training
              in agribusiness.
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
                  className={`rounded-[22px] p-7 sm:p-8 h-full flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-sm ${
                    isCurrent ? 'tint-slate' : 'tint-ivory'
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between gap-4 pb-5 mb-6 border-b ${
                        isCurrent ? 'border-[#D7E2E9]' : 'border-[#E6DDD0]'
                      }`}
                    >
                      <span
                        className="inline-flex items-center gap-1.5 font-body text-[11px] uppercase tracking-[0.08em] px-3 py-1 rounded-full font-semibold"
                        style={
                          isCurrent
                            ? { backgroundColor: '#3F808B', color: '#FFFFFF' }
                            : { backgroundColor: '#FBF0E4', color: '#B88A58', border: '1px solid #EEDBC5' }
                        }
                      >
                        {isCurrent ? <Clock size={12} /> : <CheckCircle2 size={12} />}
                        {item.status}
                      </span>

                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={
                          isCurrent
                            ? { backgroundColor: 'rgba(63, 128, 139, 0.14)', color: '#3F808B' }
                            : { backgroundColor: 'rgba(184, 138, 88, 0.15)', color: '#B88A58' }
                        }
                      >
                        <Icon size={20} />
                      </div>
                    </div>

                    <p className="meta-label mb-1.5">{item.focus}</p>
                    <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#283E4D] leading-snug">
                      {item.degree}
                    </h3>
                    <p
                      className="font-body text-sm sm:text-[15px] font-medium mt-1.5 mb-4"
                      style={{ color: isCurrent ? '#3F808B' : '#B88A58' }}
                    >
                      Specialization: {item.specialization}
                    </p>
                    <p className="font-body text-sm leading-relaxed text-[#4A5560] mb-6">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`pt-5 border-t ${
                      isCurrent ? 'border-[#D7E2E9]' : 'border-[#E6DDD0]'
                    }`}
                  >
                    <p className="meta-label mb-3">Key Coursework &amp; Focus</p>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 font-body text-xs sm:text-sm text-[#283E4D]"
                        >
                          <ArrowRight
                            size={12}
                            className="flex-shrink-0"
                            style={{ color: isCurrent ? '#3F808B' : '#B88A58' }}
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
          <div className="mt-6 academic-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="font-body text-sm sm:text-[15px] text-[#4A5560] max-w-2xl leading-relaxed">
              <strong className="font-semibold text-[#283E4D]">Why this combination matters:</strong>{' '}
              Understanding both field-level agronomy and commercial agribusiness management enables
              practical decisions that support farmers and build resilient rural enterprises.
            </p>
            <div className="flex items-center gap-2 font-body text-xs flex-shrink-0">
              <span className="px-3.5 py-1.5 rounded-full bg-[#F7F3EC] border border-[#E8DFD0] text-[#9A6F3E] font-medium">
                B.Sc. Agri
              </span>
              <span className="text-[#8A949E]">+</span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#EEF3F6] border border-[#D5E2E9] text-[#3F808B] font-medium">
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
