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
      const scrollPosition = window.scrollY + 150;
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
        scrolled ? 'nav-academic-scrolled' : 'nav-academic'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Left: Circular VS monogram in dusty teal outline + serif name */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 lg:gap-3 text-[#283E4D] flex-shrink-0"
            id="brand-logo"
          >
            <span
              className="w-8 h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center font-heading text-xs font-semibold tracking-wider bg-[#EBF3F4]"
              style={{
                border: '1.5px solid #3F808B',
                color: '#3F808B'
              }}
            >
              VS
            </span>
            <span className="font-heading text-base lg:text-lg font-semibold tracking-tight text-[#283E4D] whitespace-nowrap">
              Vaibhav Singh
            </span>
          </a>

          {/* Center: Clean horizontal navigation */}
          <nav
            className="hidden md:flex items-center gap-0.5 lg:gap-1"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-2 lg:px-3 py-1.5 rounded-full font-body text-[12.5px] lg:text-[13.5px] font-medium transition-colors duration-150 whitespace-nowrap"
                  style={{
                    color: isActive ? '#3F808B' : '#4A5560',
                    backgroundColor: isActive ? 'rgba(63, 128, 139, 0.08)' : 'transparent'
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Contact Me pill */}
          <div className="hidden md:flex items-center flex-shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="btn-teal font-body text-[12.5px] lg:text-[13.5px] font-medium px-3.5 lg:px-5 py-2 rounded-full whitespace-nowrap"
              id="header-contact-cta"
            >
              Contact Me
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 -mr-2 rounded-lg text-[#283E4D] hover:bg-[#EEF3F6] transition-colors"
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
            className="md:hidden mobile-drawer"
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
                      color: isActive ? '#3F808B' : '#4A5560',
                      backgroundColor: isActive ? '#EBF3F4' : 'transparent'
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-2 mt-1 border-t border-[#E5DDD0]">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="btn-teal flex items-center justify-center w-full py-2.5 rounded-full font-body text-sm font-medium"
                >
                  Contact Me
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
