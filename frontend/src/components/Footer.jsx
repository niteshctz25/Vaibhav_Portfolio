import React from 'react';
import { personalInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#FDFBF7] border-t border-[#E5DDD0]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="py-10 sm:py-12 grid md:grid-cols-3 gap-8 items-center">
          <div>
            <a href="#hero" className="font-heading text-xl font-semibold text-[#283E4D]">
              Vaibhav Singh
            </a>
            <p className="font-body text-sm mt-2 leading-relaxed text-[#4A5560]">
              B.Sc. Agriculture graduate &amp; MBA in Agribusiness candidate focused on sustainable
              farming and rural development.
            </p>
          </div>

          <div className="flex md:justify-center">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {['Education', 'About', 'Skills', 'Leadership', 'Vision', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-body text-sm text-[#4A5560] hover:text-[#3F808B] transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div className="flex md:justify-end gap-2.5">
            <a
              href={personalInfo.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-[#EEF3F6] border border-[#DCE5EC] flex items-center justify-center text-[#283E4D] hover:bg-[#3F808B] hover:text-white hover:border-[#3F808B] transition-colors"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-[#EEF3F6] border border-[#DCE5EC] flex items-center justify-center text-[#283E4D] hover:bg-[#3F808B] hover:text-white hover:border-[#3F808B] transition-colors"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        <div className="py-5 border-t border-[#ECE6DB] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-body text-[#6B7680]">
          <p>&copy; {currentYear} Vaibhav Singh. All rights reserved.</p>
          <p>Lucknow, India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
