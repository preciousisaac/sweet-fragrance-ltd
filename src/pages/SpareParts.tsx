import { useState } from 'react';
import { Link } from 'react-router';
import { CheckCircle } from 'lucide-react';
import ScrollReveal from '../components/shared/ScrollReveal';
import { spareParts, partCategories } from '../data';

export default function SpareParts() {
  const [activeCategory, setActiveCategory] = useState('All Parts');
  const [inquiryStatus, setInquiryStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [inquiryForm, setInquiryForm] = useState({ name: '', contact: '', vehicle: '', part: '' });

  const filtered = activeCategory === 'All Parts'
    ? spareParts
    : spareParts.filter((p) => p.category === activeCategory);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryStatus('loading');
    setTimeout(() => {
      setInquiryStatus('success');
      setInquiryForm({ name: '', contact: '', vehicle: '', part: '' });
      setTimeout(() => setInquiryStatus('idle'), 4000);
    }, 1500);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-900 pt-36 lg:pt-44 pb-16 lg:pb-20">
        <div className="page-container content-max text-center">
          <ScrollReveal>
            <span className="label-gold">SPARE PARTS</span>
            <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight tracking-tight mt-4">
              Genuine Auto Spare Parts & Accessories
            </h1>
            <p className="text-white/50 text-sm mt-4">
              <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span>Spare Parts</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Introduction & Category Tabs */}
      <section className="bg-white pt-16 lg:pt-28 pb-8">
        <div className="page-container content-max">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-900 text-center leading-tight tracking-tight">
              Find the Right Part for Your Vehicle
            </h2>
            <p className="text-slate-500 text-base lg:text-lg text-center max-w-2xl mx-auto mt-4 leading-relaxed">
              We stock genuine and high-quality aftermarket spare parts for all major vehicle brands. Use the filters below to browse by category.
            </p>
          </ScrollReveal>

          {/* Category Tabs */}
          <ScrollReveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-2 mt-10">
              {partCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-sm font-sans font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Parts Grid */}
      <section className="bg-slate-50 section-padding">
        <div className="page-container content-max">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((part, i) => (
              <ScrollReveal key={part.id} delay={i * 0.06}>
                <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                  <div className="aspect-square bg-white p-4 flex items-center justify-center">
                    <img src={part.image} alt={part.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="p-5">
                    <span className="text-[12px] text-slate-400 uppercase tracking-wider">{part.category}</span>
                    <h3 className="font-sans font-semibold text-base text-navy-900 mt-1">{part.name}</h3>
                    <Link to="/contact" className="btn-primary text-xs py-2.5 px-4 w-full mt-4">Inquire Now</Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry CTA */}
      <section className="bg-navy-900 section-padding">
        <div className="page-container content-max">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal>
              <h2 className="font-serif text-3xl md:text-4xl text-white leading-tight tracking-tight">
                Can't Find What You're Looking For?
              </h2>
              <p className="text-white/50 text-base lg:text-lg leading-relaxed mt-4">
                We can source parts for all major vehicle brands including Toyota, Honda, Lexus, Mercedes-Benz, BMW, Nissan, and more. Send us an inquiry and we'll help you find the right part.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-md">
                {inquiryStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg text-sm font-medium flex items-center gap-2">
                    <CheckCircle size={18} /> Thank you! Your inquiry has been submitted. We'll contact you shortly.
                  </div>
                )}
                <form onSubmit={handleInquiry} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your full name"
                    required
                    className="input-field"
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Phone or Email"
                    required
                    className="input-field"
                    value={inquiryForm.contact}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, contact: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Vehicle Brand & Model (e.g., Toyota Camry 2019)"
                    className="input-field"
                    value={inquiryForm.vehicle}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, vehicle: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Describe the part you're looking for"
                    className="input-field"
                    value={inquiryForm.part}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, part: e.target.value })}
                  />
                  <button type="submit" disabled={inquiryStatus === 'loading'} className="btn-primary w-full disabled:opacity-70">
                    {inquiryStatus === 'loading' ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
