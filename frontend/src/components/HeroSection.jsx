import React, { useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Sprout,
  Award,
  MapPin,
  FileText,
  Mail,
  BookOpen,
  UserRound
} from 'lucide-react';
import { personalInfo, certificates } from '../data/mock';

const HeroSection = () => {
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const overviewStats = [
    {
      label: 'Current Degree',
      value: 'MBA in Agribusiness',
      meta: 'Currently Pursuing',
      icon: GraduationCap,
      accentBg: '#FAF4EA',
      accentColor: '#8A5A18'
    },
    {
      label: 'Completed Degree',
      value: 'B.Sc. Agriculture',
      meta: 'Bachelor of Science',
      icon: Sprout,
      accentBg: '#EEF3F9',
      accentColor: '#1E3A5F'
    },
    {
      label: 'Leadership',
      value: 'Vice Head',
      meta: 'Medha Org, Lucknow',
      icon: Award,
      accentBg: '#EEF3F9',
      accentColor: '#1E3A5F'
    },
    {
      label: 'Credentials',
      value: `${certificates.length} Certificates`,
      meta: '50+ Community Events',
      icon: BookOpen,
      accentBg: '#FAF4EA',
      accentColor: '#8A5A18'
    }
  ];

  return (
    <section
      id="hero"
      className="pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 surface-silver border-b border-[#DCE1E8]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Clean light silver home profile card */}
        <div className="bg-white border border-[#DCE1E8] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono uppercase tracking-[0.1em] mb-4 text-[#64748B]">
                <span className="inline-flex items-center gap-1.5 text-[#1E3A5F] font-medium">
                  <MapPin size={13} />
                  {personalInfo.location}
                </span>
                <span aria-hidden="true">&bull;</span>
                <span>Agriculture &amp; Agribusiness</span>
              </div>

              <h1
                className="font-heading font-semibold tracking-tight text-[#111827] leading-[1.1] mb-3"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.6rem)' }}
              >
                {personalInfo.name}
              </h1>

              <p className="font-body text-base sm:text-lg font-medium text-[#1E3A5F] mb-4">
                {personalInfo.tagline}
              </p>

              <p className="font-body text-sm sm:text-base leading-relaxed text-[#374151] max-w-xl mb-7">
                {personalInfo.intro} Serving as Vice Head of Medha Organization&apos;s Lucknow
                Chapter while developing practical expertise across agronomy, rural outreach, and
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
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-body text-sm font-medium text-[#374151] hover:text-[#1E3A5F] hover:bg-[#EEF3F9] transition-colors"
                  id="hero-contact-cta"
                >
                  <Mail size={15} />
                  Contact
                </button>
              </div>
            </div>

            {/* Dedicated personal portrait slot: replace public/images/profile.jpg */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden border border-[#DCE1E8] bg-[#F5F7FA] shadow-sm">
                <div className="aspect-[4/4.2] w-full relative overflow-hidden bg-gradient-to-br from-[#F4F6F9] to-[#E5EAF0]">
                  {!imgError ? (
                    <img
                      src={`${process.env.PUBLIC_URL}/images/profile.jpg`}
                      alt="Vaibhav Singh portrait"
                      className="w-full h-full object-cover object-top"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-20 h-20 rounded-full bg-white border border-[#D1D8E2] flex items-center justify-center shadow-sm mb-4">
                        <UserRound size={36} className="text-[#64748B]" />
                      </div>
                      <p className="font-heading text-lg font-semibold text-[#111827]">
                        Vaibhav Singh
                      </p>
                      <p className="font-body text-xs text-[#64748B] mt-1">
                        Portrait Photo Ready
                      </p>
                      <span className="mt-3 px-2.5 py-1 rounded-md bg-white border border-[#DCE1E8] font-mono text-[10px] text-[#475569]">
                        public/images/profile.jpg
                      </span>
                    </div>
                  )}
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-xs font-body bg-white border-t border-[#DCE1E8]">
                  <span className="text-[#374151] font-medium">B.Sc. Agri &middot; MBA</span>
                  <span className="font-mono text-[#64748B]">Agribusiness</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Light silver overview dashboard strip */}
        <div
          className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="Portfolio overview"
        >
          {overviewStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="editorial-card rounded-xl p-5 flex items-start gap-3.5"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: stat.accentBg, color: stat.accentColor }}
                >
                  <Icon size={19} />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                    {stat.label}
                  </p>
                  <p className="font-body text-sm sm:text-[15px] font-semibold text-[#111827] mt-0.5 leading-snug">
                    {stat.value}
                  </p>
                  <p className="font-body text-xs text-[#64748B] mt-0.5">{stat.meta}</p>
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
