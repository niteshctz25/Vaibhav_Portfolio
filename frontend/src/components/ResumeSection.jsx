import React from 'react';
import { Download, FileText, ArrowRight } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { FadeInView } from './Animations';

const ResumeSection = () => {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: 'Resume coming soon',
      description: 'Please reach out directly via the contact form or email for Vaibhav’s latest resume.'
    });
  };

  return (
    <section id="resume" className="py-16 sm:py-20 surface-paper border-b border-[#DCE1E8]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="silver-panel rounded-2xl p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-14 h-14 rounded-xl bg-white border border-[#D4DFEC] flex items-center justify-center flex-shrink-0 text-[#1E3A5F]">
                  <FileText size={26} />
                </div>
                <div>
                  <p className="eyebrow mb-1.5">Curriculum Vitae</p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#111827]">
                    Download My Resume
                  </h2>
                  <p className="font-body text-sm sm:text-base text-[#374151] mt-1.5 max-w-xl leading-relaxed">
                    Get a concise overview of my education (B.Sc. Agriculture &amp; MBA in
                    Agribusiness), community leadership, and certifications.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownload}
                className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-body text-sm font-medium flex-shrink-0 group"
                id="resume-download-btn"
              >
                <Download size={16} />
                Request Resume
                <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
};

export default ResumeSection;
