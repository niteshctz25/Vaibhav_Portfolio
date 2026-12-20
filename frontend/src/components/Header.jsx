import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { label: 'Overview', href: '#hero' },
  { label: 'Education', href: '#education' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Vision', href: '#vision' },
  { label: 'Certificates', href: '#certificates' }
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      const sectionIds = navLinks.map((link) => link.href.slice(1));
      const scrollPosition = window.scrollY + 140;
      let current = '#hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? 'nav-light-scrolled' : 'nav-light'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 text-[#111827]"
            id="brand-logo"
          >
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center font-heading text-sm font-semibold text-white"
              style={{ backgroundColor: '#1E3A5F' }}
            >
              VS
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight">
              Vaibhav Singh
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-3 py-1.5 rounded-lg font-body text-sm font-medium transition-colors duration-150"
                  style={{
                    color: isActive ? '#1E3A5F' : '#4B5563',
                    backgroundColor: isActive ? '#EEF3F9' : 'transparent'
                  }}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="btn-primary ml-3 font-body text-sm px-4 py-2 rounded-lg font-medium"
              id="header-contact-cta"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 -mr-2 rounded-lg text-[#111827] hover:bg-[#E9EDF2] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            id="mobile-menu-toggle"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="lg:hidden mobile-drawer"
            aria-label="Mobile navigation"
          >
            <div className="max-w-6xl mx-auto px-5 py-3 flex flex-col gap-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block py-2.5 px-3 rounded-lg font-body text-sm font-medium transition-colors"
                    style={{
                      color: isActive ? '#1E3A5F' : '#374151',
                      backgroundColor: isActive ? '#EEF3F9' : 'transparent'
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-2 mt-1 border-t border-[#DCE1E8]">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="btn-primary flex items-center justify-center w-full py-2.5 rounded-lg font-body text-sm font-medium"
                >
                  Contact
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
