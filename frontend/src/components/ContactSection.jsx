import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, CheckCircle } from 'lucide-react';
import { personalInfo } from '../data/mock';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useToast } from '../hooks/use-toast';

const FadeInView = ({ children, delay = 0, className = '' }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>{children}</motion.div>
);

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({ title: 'Please fill in all fields', variant: 'destructive' });
      return;
    }
    setLoading(true);
    // Static: save to localStorage
    setTimeout(() => {
      const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
      messages.push({ ...formData, date: new Date().toISOString() });
      localStorage.setItem('contact_messages', JSON.stringify(messages));
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      toast({ title: 'Message sent successfully!', description: 'Thank you for reaching out. I will get back to you soon.' });
      setTimeout(() => setSubmitted(false), 4000);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 lg:py-32" style={{ backgroundColor: '#FEFCFF' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <FadeInView>
              <span className="font-body text-xs font-semibold tracking-widest uppercase" style={{ color: '#8B5CF6' }}>Get in Touch</span>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold mt-3 leading-tight" style={{ color: '#1E1033' }}>
                Let's Connect & <span className="gradient-text">Collaborate</span>
              </h2>
              <p className="font-body text-base mt-4 leading-relaxed" style={{ color: '#6B5F7B' }}>
                Whether you want to discuss sustainable agriculture, community initiatives, or potential collaborations, I'd love to hear from you.
              </p>
              <div className="w-12 h-1 rounded-full mt-6" style={{ background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }} />
            </FadeInView>
            <FadeInView delay={0.2}>
              <div className="mt-10 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F5F3FF' }}>
                    <Mail size={20} style={{ color: '#8B5CF6' }} />
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-wide" style={{ color: '#8B5CF6' }}>Email</p>
                    <a href={`mailto:${personalInfo.email}`} className="font-body text-sm font-medium" style={{ color: '#1E1033' }}>{personalInfo.email}</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F5F3FF' }}>
                    <MapPin size={20} style={{ color: '#8B5CF6' }} />
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-wide" style={{ color: '#8B5CF6' }}>Location</p>
                    <p className="font-body text-sm font-medium" style={{ color: '#1E1033' }}>Lucknow, India</p>
                  </div>
                </div>
              </div>
            </FadeInView>
            <FadeInView delay={0.3}>
              <div className="mt-10">
                <p className="font-body text-xs uppercase tracking-wider mb-4" style={{ color: '#8B5CF6' }}>Follow Me</p>
                <div className="flex gap-3">
                  <a href={personalInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md" style={{ backgroundColor: '#F5F3FF' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </a>
                  <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md" style={{ backgroundColor: '#F5F3FF' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>
                </div>
              </div>
            </FadeInView>
          </div>

          <FadeInView delay={0.15}>
            <div className="p-8 lg:p-10 rounded-2xl shadow-sm" style={{ backgroundColor: '#FAF5FF', border: '1px solid #E9E4F0' }}>
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#F5F3FF' }}>
                    <CheckCircle size={32} style={{ color: '#8B5CF6' }} />
                  </div>
                  <h3 className="font-heading text-xl font-bold" style={{ color: '#1E1033' }}>Message Sent!</h3>
                  <p className="font-body text-sm mt-2" style={{ color: '#6B5F7B' }}>Thank you for reaching out. I'll respond soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label className="font-body text-sm font-medium mb-2 block" style={{ color: '#1E1033' }}>Name</Label>
                    <Input name="name" placeholder="Your full name" value={formData.name} onChange={handleChange} className="font-body rounded-xl h-12 border" style={{ backgroundColor: '#FEFCFF', borderColor: '#E9E4F0', color: '#1E1033' }} />
                  </div>
                  <div>
                    <Label className="font-body text-sm font-medium mb-2 block" style={{ color: '#1E1033' }}>Email</Label>
                    <Input name="email" type="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} className="font-body rounded-xl h-12 border" style={{ backgroundColor: '#FEFCFF', borderColor: '#E9E4F0', color: '#1E1033' }} />
                  </div>
                  <div>
                    <Label className="font-body text-sm font-medium mb-2 block" style={{ color: '#1E1033' }}>Message</Label>
                    <Textarea name="message" placeholder="Share your thoughts, ideas, or just say hello..." value={formData.message} onChange={handleChange} rows={5} className="font-body rounded-xl border resize-none" style={{ backgroundColor: '#FEFCFF', borderColor: '#E9E4F0', color: '#1E1033' }} />
                  </div>
                  <motion.button whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139,92,246,0.3)' }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-full font-body text-sm font-semibold transition-all duration-300 disabled:opacity-60 text-white" style={{ background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)' }}>
                    {loading ? <span>Sending...</span> : (<><Send size={16} />Send Message</>)}
                  </motion.button>
                </form>
              )}
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
