import React from 'react';
import { Download, FileText, ArrowRight } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { FadeInView } from './Animations';

const ResumeSection = () => {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: 'Resume coming soon',
      description:
        'Please reach out directly via the contact form or email for Vaibhav’s latest resume.'
    });
  };

  return (
    <section id="resume" className="py-16 sm:py-20 bg-ivory-soft border-b border-[#E5DDD0]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="tint-slate rounded-[22px] p-7 sm:p-10 lg:p-12 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 lg:gap-8">
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-white border border-[#DCE5EC] flex items-center justify-center flex-shrink-0 text-[#3F808B] shadow-sm">
                  <FileText size={26} />
                </div>
                <div>
                  <p className="eyebrow mb-1.5">Curriculum Vitae</p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#283E4D]">
                    Download Resume / CV
                  </h2>
                  <p className="font-body text-sm sm:text-base text-[#4A5560] mt-1.5 max-w-xl leading-relaxed">
                    Get a concise overview of my education (B.Sc. Agriculture &amp; MBA in
                    Agribusiness), community leadership, and certifications.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownload}
                className="btn-teal inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-body text-sm font-medium flex-shrink-0 group"
                id="resume-download-btn"
              >
                <Download size={16} />
                Request Resume
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
};

export default ResumeSection;
