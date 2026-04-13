import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { certificates } from '../data/mock';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

const FadeInView = ({ children, delay = 0, className = '' }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>{children}</motion.div>
);

const categoryColors = {
  Agriculture: { bg: '#F5F3FF', text: '#8B5CF6' },
  Leadership: { bg: '#FFF7ED', text: '#EA580C' },
  Community: { bg: '#F0FDF4', text: '#16A34A' },
};

const CertificatesSection = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  return (
    <section id="certificates" className="py-24 lg:py-32" style={{ backgroundColor: '#FEFCFF' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInView>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-body text-xs font-semibold tracking-widest uppercase" style={{ color: '#8B5CF6' }}>Achievements</span>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mt-3" style={{ color: '#1E1033' }}>
              Certificates & <span className="gradient-text">Recognitions</span>
            </h2>
            <div className="w-12 h-1 rounded-full mt-6 mx-auto" style={{ background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }} />
          </div>
        </FadeInView>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, index) => {
            const colors = categoryColors[cert.category] || categoryColors.Agriculture;
            return (
              <FadeInView key={cert.id} delay={index * 0.08}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }}>
                  <Card
                    className="border cursor-pointer h-full group shadow-sm hover:shadow-md"
                    style={{ backgroundColor: '#FEFCFF', borderColor: '#E9E4F0', transition: 'box-shadow 0.3s ease' }}
                    onClick={() => setSelectedCert(cert)}
                  >
                    <CardContent className="p-6">
                      <div className="w-full h-36 rounded-xl flex items-center justify-center mb-5 relative overflow-hidden" style={{ backgroundColor: colors.bg }}>
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"><ExternalLink size={16} style={{ color: colors.text }} /></div>
                        <Award size={40} style={{ color: colors.text, opacity: 0.5 }} />
                      </div>
                      <Badge variant="secondary" className="mb-3 text-xs font-body font-medium rounded-full border-0" style={{ backgroundColor: colors.bg, color: colors.text }}>{cert.category}</Badge>
                      <h3 className="font-heading text-base font-semibold mb-1 leading-snug" style={{ color: '#1E1033' }}>{cert.title}</h3>
                      <p className="font-body text-sm" style={{ color: '#8B7FA0' }}>{cert.issuer} &bull; {cert.year}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              </FadeInView>
            );
          })}
        </div>
      </div>
      <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="max-w-md border shadow-xl" style={{ backgroundColor: '#FEFCFF', borderColor: '#E9E4F0' }}>
          <DialogHeader>
            <DialogTitle className="font-heading text-xl" style={{ color: '#1E1033' }}>{selectedCert?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="w-full h-48 rounded-xl flex items-center justify-center" style={{ backgroundColor: categoryColors[selectedCert?.category]?.bg || '#EFF6FF' }}>
              <Award size={56} style={{ color: categoryColors[selectedCert?.category]?.text || '#2563EB', opacity: 0.4 }} />
            </div>
            <div>
              <p className="font-body text-sm" style={{ color: '#4A3F5C' }}><span className="font-semibold" style={{ color: '#1E1033' }}>Issued by:</span> {selectedCert?.issuer}</p>
              <p className="font-body text-sm mt-1" style={{ color: '#4A3F5C' }}><span className="font-semibold" style={{ color: '#1E1033' }}>Year:</span> {selectedCert?.year}</p>
              <p className="font-body text-sm mt-1" style={{ color: '#4A3F5C' }}><span className="font-semibold" style={{ color: '#1E1033' }}>Category:</span> {selectedCert?.category}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CertificatesSection;
