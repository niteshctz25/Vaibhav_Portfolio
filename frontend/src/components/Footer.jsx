import React from 'react';
import { personalInfo } from '../data/mock';
import { Separator } from './ui/separator';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer style={{ background: 'linear-gradient(135deg, #0F0B1E 0%, #1A1145 50%, #1E1033 100%)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="py-12 lg:py-16">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <a href="#hero" className="font-heading text-2xl font-bold text-white">Vaibhav<span className="gradient-text">.</span></a>
              <p className="font-body text-sm mt-3 leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>Agriculture student and youth leader dedicated to sustainable farming and community development.</p>
            </div>
            <div className="flex justify-center">
              <div className="flex flex-wrap gap-6">
                {['About', 'Leadership', 'Vision', 'Contact'].map((link) => (
                  <a key={link} href={`#${link.toLowerCase()}`} className="font-body text-sm transition-colors duration-300 text-white/30 hover:text-purple-300">{link}</a>
                ))}
              </div>
            </div>
            <div className="flex md:justify-end gap-3">
              <a href={personalInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5" style={{ backgroundColor: 'rgba(139,92,246,0.1)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(196,181,253,0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5" style={{ backgroundColor: 'rgba(139,92,246,0.1)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(196,181,253,0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>
        </div>
        <Separator style={{ backgroundColor: 'rgba(139,92,246,0.1)' }} />
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>&copy; {currentYear} Vaibhav Singh. All rights reserved.</p>
          <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>Built with passion for agriculture</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
