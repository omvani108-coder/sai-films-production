import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Phone, Mail, MapPin, AtSign, Send, Check, AlertCircle } from 'lucide-react';
import { submitInquiry } from '../lib/submit';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '', email: '', company: '', projectType: '', message: '',
  });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setErrorMsg('');

    const result = await submitInquiry({
      name: formData.name,
      email: formData.email,
      company: formData.company,
      projectType: formData.projectType,
      message: formData.message,
      source: 'contact-form',
    });

    if (result.ok) {
      setStatus('success');
      // Open WhatsApp in a new tab so the user can continue the conversation.
      if (result.whatsappUrl) {
        window.open(result.whatsappUrl, '_blank', 'noopener,noreferrer');
      }
      setFormData({ name: '', email: '', company: '', projectType: '', message: '' });
    } else {
      setStatus('error');
      setErrorMsg(result.error || 'Something went wrong. Please try again or call us directly.');
    }
  };

  return (
    <section id="contact" className="py-32 md:py-48 bg-cream-dark">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-28 max-w-2xl mx-auto"
        >
          <span className="font-mono text-[11px] text-gold tracking-[0.25em] uppercase">Get In Touch</span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] text-ink mt-4 leading-[1.1]">
            Start Your Project
          </h2>
          <p className="mt-6 text-graphite text-base leading-relaxed">
            Ready to bring your vision to life in the Himalayas? Let's talk.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-16 lg:gap-24">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-10"
          >
            <h3 className="text-ink font-semibold text-xl">Contact Details</h3>
            <div className="space-y-7">
              {[
                { icon: Phone, label: 'Mr. Vikrant', value: '+91 88941 55674', href: 'tel:+918894155674' },
                { icon: Phone, label: 'Mr. Kunal', value: '+91 98161 70041', href: 'tel:+919816170041' },
                { icon: Phone, label: 'Mr. Aryan', value: '+91 98058 70919', href: 'tel:+919805870919' },
                { icon: Mail, label: 'Email', value: 'Saifilmsproduction11@gmail.com', href: 'mailto:Saifilmsproduction11@gmail.com' },
                { icon: MapPin, label: 'Location', value: 'Himachal Pradesh, North India', href: '#' },
              ].map((item) => (
                <a key={item.value} href={item.href} className="flex items-start gap-4 group">
                  <div className="p-2.5 bg-gold/10 rounded-xl group-hover:bg-gold/15 transition-colors shrink-0">
                    <item.icon className="text-gold" size={16} />
                  </div>
                  <div>
                    <div className="text-stone font-mono text-[10px] tracking-widest uppercase">{item.label}</div>
                    <div className="text-ink text-sm mt-1 group-hover:text-gold transition-colors break-all">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="pt-6">
              <a
                href="https://wa.me/919805870919"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-cream rounded-xl border border-sand hover:border-gold/30 transition-all text-sm text-graphite hover:text-gold"
              >
                <AtSign size={15} />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label className="block text-graphite font-mono text-[10px] tracking-widest uppercase mb-3">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-5 py-4 bg-cream border border-sand rounded-xl text-ink text-sm focus:border-gold/40 focus:outline-none transition-colors placeholder:text-stone"
                    placeholder="Full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-graphite font-mono text-[10px] tracking-widest uppercase mb-3">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-5 py-4 bg-cream border border-sand rounded-xl text-ink text-sm focus:border-gold/40 focus:outline-none transition-colors placeholder:text-stone"
                    placeholder="you@company.com"
                    required
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label className="block text-graphite font-mono text-[10px] tracking-widest uppercase mb-3">Company / Label</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-5 py-4 bg-cream border border-sand rounded-xl text-ink text-sm focus:border-gold/40 focus:outline-none transition-colors placeholder:text-stone"
                    placeholder="Production house"
                  />
                </div>
                <div>
                  <label className="block text-graphite font-mono text-[10px] tracking-widest uppercase mb-3">Project Type</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-5 py-4 bg-cream border border-sand rounded-xl text-ink text-sm focus:border-gold/40 focus:outline-none transition-colors appearance-none"
                  >
                    <option value="">Select type</option>
                    <option value="film">Feature Film</option>
                    <option value="tv-serial">TV Serial</option>
                    <option value="ad">TV Commercial / Ad</option>
                    <option value="music-video">Music Video</option>
                    <option value="web-series">Web Series</option>
                    <option value="brand-film">Brand Film</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-graphite font-mono text-[10px] tracking-widest uppercase mb-3">Project Details</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-5 py-4 bg-cream border border-sand rounded-xl text-ink text-sm focus:border-gold/40 focus:outline-none transition-colors resize-none placeholder:text-stone"
                  placeholder="Tell us about your project — dates, locations, scale..."
                  required
                />
              </div>

              {status === 'success' && (
                <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-xl text-sm text-green-800">
                  <Check size={18} className="shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Inquiry sent successfully.</div>
                    <div className="text-green-700 mt-1">
                      We've also opened WhatsApp in a new tab so you can continue the conversation with our team directly.
                    </div>
                  </div>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-800">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Could not send inquiry.</div>
                    <div className="text-red-700 mt-1">{errorMsg}</div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group w-full sm:w-auto px-10 py-4 bg-gold text-white font-semibold text-sm tracking-wide rounded-lg hover:bg-gold-dark transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending…' : 'Send Inquiry'}
                {status !== 'sending' && (
                  <Send size={15} className="group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
