import { useState, useRef } from 'react';
import { Link } from 'react-router';
import {
  Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Twitter, Linkedin, ChevronDown, CheckCircle
} from 'lucide-react';
import ScrollReveal from '../components/shared/ScrollReveal';
import SectionHeader from '../components/shared/SectionHeader';
import { faqs } from '../data';

/* FAQ Accordion Item */
function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 lg:px-6 text-left cursor-pointer"
      >
        <span className="font-sans font-medium text-base text-navy-900 pr-4">{q}</span>
        <ChevronDown
          size={20}
          className={`text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{
          maxHeight: isOpen ? (contentRef.current?.scrollHeight ?? 200) + 'px' : '0px',
        }}
      >
        <div ref={contentRef} className="px-5 lg:px-6 pb-5 text-slate-600 text-[15px] leading-relaxed">
          {a}
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-900 pt-36 lg:pt-44 pb-16 lg:pb-20">
        <div className="page-container content-max text-center">
          <ScrollReveal>
            <span className="label-gold">GET IN TOUCH</span>
            <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight tracking-tight mt-4">
              Contact Us
            </h1>
            <p className="text-white/50 text-sm mt-4">
              <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span>Contact</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="bg-white section-padding">
        <div className="page-container content-max">
          <div className="grid lg:grid-cols-[40%_60%] gap-10 lg:gap-16">
            {/* Contact Info */}
            <div>
              <ScrollReveal>
                <h2 className="font-serif text-3xl md:text-4xl text-navy-900 leading-tight tracking-tight">
                  We'd Love to Hear From You
                </h2>
                <p className="text-slate-600 text-base lg:text-lg leading-relaxed mt-4">
                  Whether you need a vehicle, a delivery service, or have questions about our spare parts — our team is ready to assist.
                </p>
              </ScrollReveal>
              <div className="mt-10 space-y-5">
                {[
                  { icon: Phone, label: 'Phone', value: '+234 801 234 5678', sub: 'Mon-Fri 8AM-6PM, Sat 9AM-4PM', href: 'tel:+2348012345678' },
                  { icon: Mail, label: 'Email', value: 'info@sweetfragrance.ng', sub: 'We reply within 24 hours', href: 'mailto:info@sweetfragrance.ng' },
                  { icon: MapPin, label: 'Office Address', value: '123 Business District, Ikeja, Lagos, Nigeria', sub: 'Open for visits during business hours', href: null },
                ].map((item, i) => (
                  <ScrollReveal key={item.label} delay={i * 0.08}>
                    {item.href ? (
                      <a href={item.href} className="flex items-start gap-4 bg-slate-50 rounded-xl p-5 border border-slate-200 hover:border-gold-500/30 transition-colors">
                        <item.icon size={22} className="text-gold-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-sans font-semibold text-sm text-navy-900">{item.label}</p>
                          <p className="text-slate-600 text-[15px] mt-1">{item.value}</p>
                          <p className="text-slate-400 text-[13px] mt-0.5">{item.sub}</p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-start gap-4 bg-slate-50 rounded-xl p-5 border border-slate-200">
                        <item.icon size={22} className="text-gold-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-sans font-semibold text-sm text-navy-900">{item.label}</p>
                          <p className="text-slate-600 text-[15px] mt-1">{item.value}</p>
                          <p className="text-slate-400 text-[13px] mt-0.5">{item.sub}</p>
                        </div>
                      </div>
                    )}
                  </ScrollReveal>
                ))}

                {/* WhatsApp */}
                <ScrollReveal delay={0.24}>
                  <a
                    href="https://wa.me/2348012345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 bg-slate-50 rounded-xl p-5 border border-slate-200 hover:border-[#25D366]/30 transition-colors"
                  >
                    <MessageCircle size={22} className="text-[#25D366] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans font-semibold text-sm text-navy-900">WhatsApp</p>
                      <p className="text-slate-600 text-[15px] mt-1">+234 801 234 5678</p>
                      <p className="text-slate-400 text-[13px] mt-0.5">Quick replies during business hours</p>
                    </div>
                  </a>
                </ScrollReveal>
              </div>

              {/* Social Links */}
              <ScrollReveal delay={0.3}>
                <div className="mt-8">
                  <p className="font-sans font-semibold text-sm text-navy-900">Follow Us</p>
                  <div className="flex gap-3 mt-3">
                    {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center text-white hover:bg-gold-500 hover:text-navy-900 transition-all duration-200"
                      >
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-8 lg:p-10">
                <h3 className="font-sans font-semibold text-xl text-navy-900">Send Us a Message</h3>

                {status === 'success' && (
                  <div className="mt-6 p-4 bg-green-50 text-green-700 rounded-lg text-sm font-medium flex items-center gap-2">
                    <CheckCircle size={18} /> Thank you for reaching out! We'll get back to you shortly.
                  </div>
                )}
                {status === 'error' && (
                  <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-lg text-sm font-medium">
                    Something went wrong. Please try again or contact us directly.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <input type="text" name="name" placeholder="Your full name" required className="input-field" value={formData.name} onChange={handleChange} />
                    <input type="email" name="email" placeholder="your@email.com" required className="input-field" value={formData.email} onChange={handleChange} />
                    <input type="tel" name="phone" placeholder="+234 XXX XXX XXXX" className="input-field" value={formData.phone} onChange={handleChange} />
                    <div className="relative">
                      <select name="subject" required className="input-field appearance-none cursor-pointer" value={formData.subject} onChange={handleChange}>
                        <option value="" disabled>Select a subject</option>
                        <option>Car Rental Inquiry</option>
                        <option>Car Hiring Inquiry</option>
                        <option>Logistics Service</option>
                        <option>Vehicle Sales</option>
                        <option>Spare Parts Inquiry</option>
                        <option>General Inquiry</option>
                      </select>
                      <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                  <textarea
                    name="message"
                    placeholder="How can we help you?"
                    rows={5}
                    required
                    className="input-field mt-5 resize-none"
                    value={formData.message}
                    onChange={handleChange}
                  />
                  <button type="submit" disabled={status === 'loading'} className="btn-primary w-full mt-6 disabled:opacity-70">
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-slate-100">
        <div className="h-[300px] lg:h-[400px]">
          <iframe
            title="SWEET FRAGRANCE LTD Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253682.45932603178!2d3.1191435!3d6.5480555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
            className="w-full h-full border-0 grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 section-padding">
        <div className="page-container max-w-3xl mx-auto">
          <SectionHeader
            label="FAQ"
            heading="Frequently Asked Questions"
            centered
          />
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <FAQItem
                  q={faq.q}
                  a={faq.a}
                  isOpen={openFAQ === i}
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 py-16 lg:py-20">
        <div className="page-container content-max text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl text-white leading-tight tracking-tight">
              Still Have Questions?
            </h2>
            <p className="text-white/50 text-base mt-4 max-w-lg mx-auto">
              Our team is just a call or message away. Reach out anytime during business hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <a href="tel:+2348012345678" className="btn-primary">Call Us Now</a>
              <a href="https://wa.me/2348012345678" target="_blank" rel="noopener noreferrer" className="btn-secondary-dark">WhatsApp Us</a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
