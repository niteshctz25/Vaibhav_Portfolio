import React, { useState } from 'react';
import { Mail, Send, MapPin, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/mock';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useToast } from '../hooks/use-toast';
import { FadeInView } from './Animations';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({ title: 'Please fill in all fields', variant: 'destructive' });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      try {
        const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
        messages.push({ ...formData, date: new Date().toISOString() });
        localStorage.setItem('contact_messages', JSON.stringify(messages));
      } catch (err) {
        // Ignore storage quota issues in private browsing
      }
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      toast({
        title: 'Message sent successfully!',
        description: 'Thank you for reaching out. I will get back to you soon.'
      });
      setTimeout(() => setSubmitted(false), 4000);
    }, 500);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 surface-paper">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <FadeInView>
              <p className="eyebrow mb-2">Contact</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#111827] leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}
              >
                Let&apos;s Connect &amp; Collaborate
              </h2>
              <p className="font-body text-sm sm:text-base mt-4 leading-relaxed text-[#4B5563]">
                Whether you want to discuss sustainable agriculture, agribusiness opportunities, or
                community initiatives, I&apos;d be glad to hear from you.
              </p>

              <div className="mt-8 space-y-4">
                <div className="editorial-card rounded-xl p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#EEF3F9] text-[#1E3A5F]">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                      Email
                    </p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="font-body text-sm font-medium text-[#111827] hover:text-[#1E3A5F] transition-colors break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="editorial-card rounded-xl p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#FAF4EA] text-[#8A5A18]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                      Location
                    </p>
                    <p className="font-body text-sm font-medium text-[#111827]">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B] mb-3">
                  Social Profiles
                </p>
                <div className="flex gap-3">
                  <a
                    href={personalInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-lg border border-[#DCE1E8] bg-white flex items-center justify-center text-[#374151] hover:text-[#1E3A5F] hover:border-[#1E3A5F] transition-colors"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                  <a
                    href={personalInfo.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-lg border border-[#DCE1E8] bg-white flex items-center justify-center text-[#374151] hover:text-[#1E3A5F] hover:border-[#1E3A5F] transition-colors"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </div>
            </FadeInView>
          </div>

          <div className="lg:col-span-7">
            <FadeInView delay={0.1}>
              <div className="rounded-2xl p-6 sm:p-8 lg:p-9 bg-[#F5F7FA] border border-[#DCE1E8]">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 bg-[#EEF3F9] text-[#1E3A5F]">
                      <CheckCircle2 size={28} />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-[#111827]">
                      Message Sent
                    </h3>
                    <p className="font-body text-sm mt-2 text-[#4B5563]">
                      Thank you for reaching out. I&apos;ll respond as soon as possible.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="contact-name" className="font-body text-sm font-medium mb-1.5 block text-[#111827]">
                          Name
                        </Label>
                        <Input
                          id="contact-name"
                          name="name"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleChange}
                          className="font-body rounded-lg h-11 bg-white border-[#D1D8E2] text-[#111827] placeholder:text-[#94A3B8]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-email" className="font-body text-sm font-medium mb-1.5 block text-[#111827]">
                          Email
                        </Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="font-body rounded-lg h-11 bg-white border-[#D1D8E2] text-[#111827] placeholder:text-[#94A3B8]"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="contact-message" className="font-body text-sm font-medium mb-1.5 block text-[#111827]">
                        Message
                      </Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        placeholder="Share your thoughts, ideas, or inquiry..."
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="font-body rounded-lg bg-white border-[#D1D8E2] text-[#111827] placeholder:text-[#94A3B8] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      id="contact-submit-btn"
                      className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg font-body text-sm font-medium disabled:opacity-60"
                    >
                      {loading ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </FadeInView>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
