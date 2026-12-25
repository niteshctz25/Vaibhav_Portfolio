import React from 'react';
import {
  ArrowRight,
  GraduationCap,
  Sprout,
  Bookmark,
  MapPin,
  FileText,
  Mail,
  BookOpen,
  BarChart3
} from 'lucide-react';
import { personalInfo } from '../data/mock';

const HeroSection = () => {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const statCards = [
    {
      meta: '01 · CURRENT DEGREE',
      title: 'MBA in Agribusiness',
      sub: 'Currently Pursuing · Strategy & Finance',
      icon: GraduationCap,
      cardClass: 'tint-slate',
      iconBg: 'rgba(63, 128, 139, 0.12)',
      iconColor: '#3F808B'
    },
    {
      meta: '02 · COMPLETED DEGREE',
      title: 'B.Sc. Agriculture',
      sub: 'Bachelor of Science · Agronomy',
      icon: Sprout,
      cardClass: 'tint-sand',
      iconBg: 'rgba(184, 138, 88, 0.14)',
      iconColor: '#B88A58'
    },
    {
      meta: '03 · LEADERSHIP',
      title: 'Vice Head',
      sub: 'Medha Org, Lucknow · 2+ Years',
      icon: Bookmark,
      cardClass: 'tint-champagne',
      iconBg: 'rgba(217, 130, 43, 0.14)',
      iconColor: '#D9822B'
    },
    {
      meta: '04 · CREDENTIALS',
      title: '6+ Certificates',
      sub: '50+ Community Events',
      icon: BookOpen,
      cardClass: 'tint-teal',
      iconBg: 'rgba(63, 128, 139, 0.12)',
      iconColor: '#3F808B'
    }
  ];

  return (
    <section
      id="hero"
      className="pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 bg-ivory-grid border-b border-[#E5DDD0]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Centered floating hero card */}
        <div className="academic-hero-card p-6 sm:p-10 lg:p-12 overflow-hidden relative">
          <div className="grid md:grid-cols-12 gap-8 md:gap-6 lg:gap-8 items-center">
            {/* Left column */}
            <div className="md:col-span-7 order-2 md:order-1">
              {/* Top row of 3 pill badges */}
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3F808B] text-white font-body text-xs font-medium shadow-sm">
                  <GraduationCap size={13} />
                  Academic Portfolio
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EEF3F6] border border-[#DCE5EC] text-[#283E4D] font-body text-xs font-medium">
                  <MapPin size={13} className="text-[#3F808B]" />
                  {personalInfo.location}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FBF0E4] border border-[#EEDBC5] text-[#6B4A23] font-body text-xs font-medium">
                  <BarChart3 size={13} className="text-[#D9822B]" />
                  Agribusiness &amp; Ag-Tech
                </span>
              </div>

              <h1
                className="font-heading font-semibold tracking-tight text-[#283E4D] leading-[1.08] mb-3"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 3.85rem)' }}
              >
                {personalInfo.name}
              </h1>

              <p className="font-body text-base sm:text-lg font-medium text-[#3F808B] mb-3.5">
                {personalInfo.tagline}
              </p>

              <div className="teal-rule mb-5" />

              <p className="font-body text-sm sm:text-[15.5px] leading-[1.78] text-[#4A5560] max-w-xl mb-8">
                {personalInfo.intro} Serving as Vice Head of Medha Organization&apos;s Lucknow
                Chapter while building practical expertise across agronomy, rural outreach, and
                agribusiness management.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo('#education')}
                  className="btn-teal inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium group"
                  id="hero-education-cta"
                >
                  View Academic Profile
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('#resume')}
                  className="btn-ivory-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium"
                  id="hero-resume-cta"
                >
                  <FileText size={15} className="text-[#5D6C77]" />
                  Download Resume / CV
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('#contact')}
                  className="btn-slate-soft inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium"
                  id="hero-contact-cta"
                >
                  <Mail size={15} className="text-[#3F808B]" />
                  Contact
                </button>
              </div>
            </div>

            {/* Right column: circular portrait with concentric geometric rings & curved micro-text */}
            <div className="md:col-span-5 order-1 md:order-2 flex flex-col items-center">
              <div className="relative flex items-center justify-center w-[264px] h-[264px] sm:w-[290px] sm:h-[290px] md:w-[258px] md:h-[258px] lg:w-[320px] lg:h-[320px]">
                {/* Concentric technical rings & curved top-right arc text */}
                <svg
                  viewBox="0 0 360 360"
                  className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="arcTextTopRight"
                      d="M 180,180 m -154,0 a 154,154 0 1,1 308,0"
                    />
                  </defs>

                  {/* Subtle extending compass axes */}
                  <line x1="180" y1="-8" x2="180" y2="368" stroke="#283E4D" strokeOpacity="0.06" strokeWidth="1" />
                  <line x1="-8" y1="180" x2="368" y2="180" stroke="#283E4D" strokeOpacity="0.06" strokeWidth="1" />

                  {/* Outer dashed technical ring */}
                  <circle
                    cx="180"
                    cy="180"
                    r="164"
                    fill="none"
                    stroke="#D9C5A8"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />

                  {/* Slate blue concentric ring */}
                  <circle
                    cx="180"
                    cy="180"
                    r="146"
                    fill="none"
                    stroke="#9FB8C4"
                    strokeWidth="1.25"
                    strokeOpacity="0.7"
                  />

                  {/* Champagne sand inner accent ring */}
                  <circle
                    cx="180"
                    cy="180"
                    r="134"
                    fill="none"
                    stroke="#D9C5A8"
                    strokeWidth="1"
                    strokeOpacity="0.75"
                  />

                  {/* Subtle compass ticks */}
                  <circle cx="180" cy="16" r="2.5" fill="#B88A58" opacity="0.6" />
                  <circle cx="344" cy="180" r="2.5" fill="#3F808B" opacity="0.55" />
                  <circle cx="16" cy="180" r="2.5" fill="#3F808B" opacity="0.55" />

                  {/* Curved micro-text along the top-right arc */}
                  <text
                    fill="#5D6C77"
                    fontSize="9.2"
                    fontWeight="500"
                    letterSpacing="2.2"
                    className="font-body uppercase"
                  >
                    <textPath href="#arcTextTopRight" startOffset="53%">
                      MBA CANDIDATE · RESEARCH &amp; MANAGEMENT
                    </textPath>
                  </text>
                </svg>

                {/* Portrait photo (natural, no B&W filter applied) */}
                <div
                  className="relative z-10 w-[198px] h-[198px] sm:w-[218px] sm:h-[218px] md:w-[194px] md:h-[194px] lg:w-[244px] lg:h-[244px] rounded-full overflow-hidden bg-[#EEF3F6]"
                  style={{
                    border: '4px solid #FFFFFF',
                    boxShadow: '0 14px 32px -12px rgba(40, 62, 77, 0.22)'
                  }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/profile.png`}
                    alt="Vaibhav Singh"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Floating white glassmorphism pill overlapping bottom-right */}
                <div className="glass-badge z-20 absolute bottom-4 right-0 md:bottom-3 md:-right-2 lg:bottom-8 lg:-right-2 px-3 lg:px-3.5 py-1.5 lg:py-2 rounded-full flex items-center gap-1.5 lg:gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#EBF3F4] flex items-center justify-center text-[#3F808B] flex-shrink-0">
                    <GraduationCap size={12} />
                  </span>
                  <span className="font-body text-[10.5px] lg:text-[11.5px] font-medium text-[#283E4D] whitespace-nowrap">
                    MBA Candidate &middot; Agribusiness
                  </span>
                </div>
              </div>

              {/* Caption below circle */}
              <p className="mt-2 font-body text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B7680] text-center">
                &mdash; B.SC. AGRI &middot; MBA AGRIBUSINESS &mdash;
              </p>
            </div>
          </div>
        </div>

        {/* Four pastel stat cards row directly below hero */}
        <div
          className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4"
          aria-label="Academic and leadership summary"
        >
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.meta}
                className={`stat-card p-5 flex flex-col justify-between ${card.cardClass}`}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: card.iconBg, color: card.iconColor }}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <p className="meta-label mb-1">{card.meta}</p>
                  <p className="font-heading text-[1.15rem] font-semibold text-[#283E4D] leading-snug">
                    {card.title}
                  </p>
                  <p className="font-body text-xs text-[#4A5560] mt-1 leading-relaxed">
                    {card.sub}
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
