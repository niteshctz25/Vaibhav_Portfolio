import React, { useState } from 'react';
import { Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { certificates } from '../data/mock';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { FadeInView } from './Animations';

const categoryStyles = {
  Agriculture: { bg: '#EEF3F9', text: '#1E3A5F', border: '#D4DFEC' },
  Leadership: { bg: '#FAF4EA', text: '#8A5A18', border: '#EFE1C9' },
  Community: { bg: '#F1F5F9', text: '#334155', border: '#CBD5E1' }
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
      className="py-16 sm:py-20 lg:py-24 surface-silver border-b border-[#DCE1E8]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-2">Achievements</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#111827] leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}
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
                        ? { backgroundColor: '#1E3A5F', color: '#FFFFFF', borderColor: '#1E3A5F' }
                        : { backgroundColor: '#FFFFFF', color: '#374151', borderColor: '#DCE1E8' }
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
                  className="editorial-card w-full text-left rounded-xl p-6 h-full flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className="inline-flex items-center font-mono text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-md border font-medium"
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
                        className="text-[#64748B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1E3A5F]"
                      />
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-[#111827] leading-snug mb-2">
                      {cert.title}
                    </h3>
                    <p className="font-body text-sm text-[#4B5563] leading-relaxed">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E9EDF2] flex items-center justify-between text-xs font-mono text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5 text-[#1E3A5F]">
                      <CheckCircle2 size={13} />
                      Credential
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
        <DialogContent className="max-w-md bg-white border border-[#DCE1E8] shadow-xl rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl text-[#111827]">
              {selectedCert?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div
              className="w-full h-36 rounded-xl flex items-center justify-center border"
              style={{
                backgroundColor: categoryStyles[selectedCert?.category]?.bg || '#EEF3F9',
                borderColor: categoryStyles[selectedCert?.category]?.border || '#D4DFEC'
              }}
            >
              <Award
                size={48}
                style={{ color: categoryStyles[selectedCert?.category]?.text || '#1E3A5F' }}
              />
            </div>
            <dl className="space-y-2.5 text-sm font-body bg-[#F5F7FA] p-4 rounded-xl border border-[#DCE1E8]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B]">Issued by</dt>
                <dd className="font-medium text-[#111827] text-right">{selectedCert?.issuer}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B]">Year</dt>
                <dd className="font-mono font-medium text-[#111827]">{selectedCert?.year}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748B]">Category</dt>
                <dd className="font-medium text-[#111827]">{selectedCert?.category}</dd>
              </div>
            </dl>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CertificatesSection;
