import React from 'react';
import {
  ArrowRight,
  GraduationCap,
  Sprout,
  Award,
  MapPin,
  FileText,
  Mail,
  BookOpen
} from 'lucide-react';
import { personalInfo, certificates } from '../data/mock';

const HeroSection = () => {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const overviewStats = [
    {
      index: '01',
      label: 'Current Degree',
      value: 'MBA in Agribusiness',
      meta: 'Currently Pursuing',
      icon: GraduationCap,
      dark: true
    },
    {
      index: '02',
      label: 'Completed Degree',
      value: 'B.Sc. Agriculture',
      meta: 'Bachelor of Science',
      icon: Sprout,
      dark: false
    },
    {
      index: '03',
      label: 'Leadership',
      value: 'Vice Head',
      meta: 'Medha Org, Lucknow',
      icon: Award,
      dark: false
    },
    {
      index: '04',
      label: 'Credentials',
      value: `${certificates.length} Certificates`,
      meta: '50+ Community Events',
      icon: BookOpen,
      dark: false
    }
  ];

  return (
    <section
      id="hero"
      className="pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 bg-mesh-light border-b border-[#D0D5DD]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Main detailed hero frame */}
        <div className="frame-card corner-frame rounded-2xl p-6 sm:p-9 lg:p-11">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16181C] text-white font-mono text-[10px] uppercase tracking-[0.12em]">
                  <MapPin size={11} />
                  {personalInfo.location}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EEF0F3] border border-[#CFD4DC] text-[#353942] font-mono text-[10px] uppercase tracking-[0.12em]">
                  Agriculture &amp; Agribusiness
                </span>
              </div>

              <h1
                className="font-heading font-semibold tracking-tight text-[#111215] leading-[1.08] mb-3"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 3.85rem)' }}
              >
                {personalInfo.name}
              </h1>

              <p className="font-body text-base sm:text-lg font-medium text-[#353942] mb-4">
                {personalInfo.tagline}
              </p>

              <div className="section-rule mb-5" />

              <p className="font-body text-sm sm:text-[15px] leading-[1.75] text-[#4B505C] max-w-xl mb-8">
                {personalInfo.intro} Serving as Vice Head of Medha Organization&apos;s Lucknow
                Chapter while building practical expertise across agronomy, rural outreach, and
                agribusiness management.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo('#education')}
                  className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-body text-sm font-medium"
                  id="hero-education-cta"
                >
                  View Education &amp; Profile
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('#resume')}
                  className="btn-secondary inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-body text-sm font-medium"
                  id="hero-resume-cta"
                >
                  <FileText size={15} />
                  Resume
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('#contact')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-body text-sm font-medium text-[#353942] hover:text-[#111215] hover:bg-[#E7E9EE] transition-colors"
                  id="hero-contact-cta"
                >
                  <Mail size={15} />
                  Contact
                </button>
              </div>
            </div>

            {/* Circular monochrome portrait frame */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center lg:items-end">
              <div className="relative">
                <div className="portrait-ring">
                  <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden bg-[#1B1D22] border-2 border-[#16181C]/15">
                    <img
                      src={`${process.env.PUBLIC_URL}/images/profile.png`}
                      alt="Vaibhav Singh"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-2">
                  <span className="h-px w-6 bg-[#9CA3AF]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4B505C]">
                    B.Sc. Agri &middot; MBA Agribusiness
                  </span>
                  <span className="h-px w-6 bg-[#9CA3AF]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed medium-frame overview cards */}
        <div
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="Portfolio overview"
        >
          {overviewStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`rounded-xl p-5 flex flex-col justify-between ${
                  stat.dark ? 'frame-card-dark text-white' : 'frame-card text-[#111215]'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      stat.dark
                        ? 'bg-white/10 text-white border border-white/15'
                        : 'bg-[#F2F3F5] text-[#16181C] border border-[#D6DAE0]'
                    }`}
                  >
                    <Icon size={17} />
                  </div>
                  <span
                    className={`font-mono text-[10px] tracking-[0.12em] ${
                      stat.dark ? 'text-white/50' : 'text-[#878D99]'
                    }`}
                  >
                    {stat.index}
                  </span>
                </div>
                <div>
                  <p
                    className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
                      stat.dark ? 'text-white/60' : 'text-[#5D626E]'
                    }`}
                  >
                    {stat.label}
                  </p>
                  <p className="font-heading text-lg font-semibold mt-0.5 leading-snug">
                    {stat.value}
                  </p>
                  <p
                    className={`font-body text-xs mt-1 ${
                      stat.dark ? 'text-white/65' : 'text-[#5D626E]'
                    }`}
                  >
                    {stat.meta}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
