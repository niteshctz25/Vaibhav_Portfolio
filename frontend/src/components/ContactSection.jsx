import React, { useState, useRef } from 'react';
import { Mail, Send, MapPin, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/mock';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useToast } from '../hooks/use-toast';
import { FadeInView } from './Animations';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUBMIT_COOLDOWN_MS = 5000;

const sanitizeText = (value) => value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const lastSubmitRef = useRef(0);
  const { toast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
      toast({
        title: 'Please wait a moment',
        description: 'To prevent spam, please wait a few seconds before submitting again.',
        variant: 'destructive'
      });
      return;
    }

    const name = sanitizeText(formData.name);
    const email = sanitizeText(formData.email);
    const message = sanitizeText(formData.message);

    if (!name || !email || !message) {
      toast({ title: 'Please fill in all fields', variant: 'destructive' });
      return;
    }

    if (name.length > 100 || email.length > 160 || message.length > 2000) {
      toast({
        title: 'Input too long',
        description: 'Please shorten your entry and try again.',
        variant: 'destructive'
      });
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      toast({
        title: 'Invalid email address',
        description: 'Please enter a valid email address.',
        variant: 'destructive'
      });
      return;
    }

    lastSubmitRef.current = now;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      toast({
        title: 'Form validated',
        description: `This static site does not store your data. To reach Vaibhav directly, please email ${personalInfo.email}.`
      });
      setTimeout(() => setSubmitted(false), 5000);
    }, 400);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-ivory-warm">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="md:col-span-5">
            <FadeInView>
              <p className="eyebrow mb-2">07 &mdash; Contact</p>
              <h2
                className="font-heading font-semibold tracking-tight text-[#283E4D] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.55rem)' }}
              >
                Let&apos;s Connect &amp; Collaborate
              </h2>
              <p className="font-body text-sm sm:text-base mt-4 leading-relaxed text-[#4A5560]">
                Whether you want to discuss sustainable agriculture, agribusiness opportunities, or
                community initiatives, I&apos;d be glad to hear from you.
              </p>

              <div className="mt-8 space-y-4">
                <div className="academic-card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#EBF3F4] text-[#3F808B]">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="meta-label">Email</p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="font-body text-sm font-medium text-[#283E4D] hover:text-[#3F808B] transition-colors break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="academic-card p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#FBF0E4] text-[#D9822B]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="meta-label">Location</p>
                    <p className="font-body text-sm font-medium text-[#283E4D]">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <p className="meta-label mb-3">Social Profiles</p>
                <div className="flex gap-3">
                  <a
                    href={personalInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-xl border border-[#E3DBD0] bg-white flex items-center justify-center text-[#283E4D] hover:bg-[#3F808B] hover:text-white hover:border-[#3F808B] transition-colors"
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
                    className="w-10 h-10 rounded-xl border border-[#E3DBD0] bg-white flex items-center justify-center text-[#283E4D] hover:bg-[#3F808B] hover:text-white hover:border-[#3F808B] transition-colors"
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

          <div className="md:col-span-7">
            <FadeInView delay={0.1}>
              <div className="academic-hero-card p-6 sm:p-8 lg:p-9">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 bg-[#EBF3F4] text-[#3F808B]">
                      <CheckCircle2 size={28} />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-[#283E4D]">
                      Ready to Send
                    </h3>
                    <p className="font-body text-sm mt-2 text-[#4A5560] max-w-sm">
                      This static portfolio does not store form data. For direct inquiries, email{' '}
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-[#3F808B] font-medium underline underline-offset-2"
                      >
                        {personalInfo.email}
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="contact-name" className="font-body text-sm font-medium mb-1.5 block text-[#283E4D]">
                          Name
                        </Label>
                        <Input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={100}
                          required
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleChange}
                          className="font-body rounded-xl h-11 bg-white border-[#DDD4C7] text-[#283E4D] placeholder:text-[#96A0A8]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-email" className="font-body text-sm font-medium mb-1.5 block text-[#283E4D]">
                          Email
                        </Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          maxLength={160}
                          required
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="font-body rounded-xl h-11 bg-white border-[#DDD4C7] text-[#283E4D] placeholder:text-[#96A0A8]"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="contact-message" className="font-body text-sm font-medium mb-1.5 block text-[#283E4D]">
                        Message
                      </Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        maxLength={2000}
                        required
                        placeholder="Share your thoughts, ideas, or inquiry..."
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="font-body rounded-xl bg-white border-[#DDD4C7] text-[#283E4D] placeholder:text-[#96A0A8] resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <button
                        type="submit"
                        disabled={loading}
                        id="contact-submit-btn"
                        className="btn-teal w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-body text-sm font-medium disabled:opacity-60"
                      >
                        {loading ? (
                          <span>Validating...</span>
                        ) : (
                          <>
                            <Send size={15} />
                            Send Message
                          </>
                        )}
                      </button>
                      <p className="font-body text-xs text-[#6B7680]">
                        No data is stored in browser storage.
                      </p>
                    </div>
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
