import React, { useState } from 'react';
import { Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { certificates } from '../data/mock';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { FadeInView } from './Animations';

const categoryStyles = {
  Agriculture: { bg: '#16181C', text: '#FFFFFF', border: '#16181C' },
  Leadership: { bg: '#E7E9EE', text: '#16181C', border: '#C5CAD2' },
  Community: { bg: '#F4F5F7', text: '#353942', border: '#D0D5DD' }
};

const categories = ['All', 'Agriculture', 'Leadership', 'Community'];

const CertificatesSection = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  return (
    <section
      id="certificates"
      className="py-16 sm:py-20 lg:py-24 bg-band-silver border-b border-[#D0D5DD]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-2">06 &mdash; Achievements</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#111215] leading-tight"
                style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)' }}
              >
                Certificates &amp; Recognitions
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    id={`cert-filter-${cat.toLowerCase()}`}
                    className="px-3.5 py-1.5 rounded-lg font-body text-xs sm:text-sm font-medium border transition-colors"
                    style={
                      isActive
                        ? { backgroundColor: '#16181C', color: '#FFFFFF', borderColor: '#16181C' }
                        : { backgroundColor: '#FFFFFF', color: '#353942', borderColor: '#CFD4DC' }
                    }
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeInView>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cert, index) => {
            const style = categoryStyles[cert.category] || categoryStyles.Agriculture;
            return (
              <FadeInView key={cert.id} delay={index * 0.04}>
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="frame-card corner-frame w-full text-left rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E5E7EB]">
                      <span
                        className="inline-flex items-center font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded border font-medium"
                        style={{
                          backgroundColor: style.bg,
                          color: style.text,
                          borderColor: style.border
                        }}
                      >
                        {cert.category}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-[#878D99] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111215]"
                      />
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-[#111215] leading-snug mb-2">
                      {cert.title}
                    </h3>
                    <p className="font-body text-sm text-[#4B505C] leading-relaxed">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#ECEEF2] flex items-center justify-between text-[11px] font-mono text-[#5D626E]">
                    <span className="inline-flex items-center gap-1.5 text-[#16181C]">
                      <CheckCircle2 size={13} />
                      Verified
                    </span>
                    <span>{cert.year}</span>
                  </div>
                </button>
              </FadeInView>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="max-w-md bg-white border border-[#CFD4DC] shadow-2xl rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl text-[#111215]">
              {selectedCert?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="w-full h-36 rounded-xl flex items-center justify-center bg-[#16181C] text-white border border-[#16181C]">
              <Award size={48} />
            </div>
            <dl className="space-y-2.5 text-sm font-body bg-[#F4F5F7] p-4 rounded-xl border border-[#D6DAE0]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#5D626E]">Issued by</dt>
                <dd className="font-medium text-[#111215] text-right">{selectedCert?.issuer}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5D626E]">Year</dt>
                <dd className="font-mono font-medium text-[#111215]">{selectedCert?.year}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5D626E]">Category</dt>
                <dd className="font-medium text-[#111215]">{selectedCert?.category}</dd>
              </div>
            </dl>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CertificatesSection;
