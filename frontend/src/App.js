import React from 'react';
import '@/App.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import EducationSection from '@/components/EducationSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import LeadershipSection from '@/components/LeadershipSection';
import VisionSection from '@/components/VisionSection';
import CertificatesSection from '@/components/CertificatesSection';
import ResumeSection from '@/components/ResumeSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <HeroSection />
        <EducationSection />
        <AboutSection />
        <SkillsSection />
        <LeadershipSection />
        <VisionSection />
        <CertificatesSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
