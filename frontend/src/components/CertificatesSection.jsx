import React, { useState } from 'react';
import { Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { certificates } from '../data/mock';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { FadeInView } from './Animations';

const categoryStyles = {
  Agriculture: { bg: '#EBF3F4', text: '#3F808B', border: '#D3E4E6' },
  Leadership: { bg: '#FBF0E4', text: '#B87324', border: '#EEDBC5' },
  Community: { bg: '#EEF3F6', text: '#283E4D', border: '#D8E3EA' }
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
      className="py-16 sm:py-20 lg:py-24 bg-ivory-warm border-b border-[#E5DDD0]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-2">06 &mdash; Achievements</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#283E4D] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.55rem)' }}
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
                    className="px-4 py-1.5 rounded-full font-body text-xs sm:text-sm font-medium border transition-colors"
                    style={
                      isActive
                        ? { backgroundColor: '#3F808B', color: '#FFFFFF', borderColor: '#3F808B' }
                        : { backgroundColor: '#FFFFFF', color: '#4A5560', borderColor: '#E3DBD0' }
                    }
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeInView>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {filtered.map((cert, index) => {
            const style = categoryStyles[cert.category] || categoryStyles.Agriculture;
            return (
              <FadeInView key={cert.id} delay={index * 0.04}>
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="academic-card w-full text-left p-6 sm:p-7 h-full flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#EFEAE0]">
                      <span
                        className="inline-flex items-center font-body text-[11px] px-3 py-1 rounded-full border font-medium"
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
                        className="text-[#8A949E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3F808B]"
                      />
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-[#283E4D] leading-snug mb-2">
                      {cert.title}
                    </h3>
                    <p className="font-body text-sm text-[#4A5560] leading-relaxed">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F1ECE3] flex items-center justify-between text-xs font-body text-[#6B7680]">
                    <span className="inline-flex items-center gap-1.5 text-[#3F808B] font-medium">
                      <CheckCircle2 size={13} />
                      Verified
                    </span>
                    <span className="font-mono text-[11px]">{cert.year}</span>
                  </div>
                </button>
              </FadeInView>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="max-w-md bg-[#FDFBF7] border border-[#E5DDD0] shadow-xl rounded-[22px]">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl text-[#283E4D]">
              {selectedCert?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div
              className="w-full h-36 rounded-2xl flex items-center justify-center border"
              style={{
                backgroundColor: categoryStyles[selectedCert?.category]?.bg || '#EBF3F4',
                borderColor: categoryStyles[selectedCert?.category]?.border || '#D3E4E6',
                color: categoryStyles[selectedCert?.category]?.text || '#3F808B'
              }}
            >
              <Award size={48} />
            </div>
            <dl className="space-y-2.5 text-sm font-body bg-white p-4 rounded-xl border border-[#E6DFD3]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B7680]">Issued by</dt>
                <dd className="font-medium text-[#283E4D] text-right">{selectedCert?.issuer}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B7680]">Year</dt>
                <dd className="font-mono font-medium text-[#283E4D]">{selectedCert?.year}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B7680]">Category</dt>
                <dd className="font-medium text-[#283E4D]">{selectedCert?.category}</dd>
              </div>
            </dl>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CertificatesSection;
