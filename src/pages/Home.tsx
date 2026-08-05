import { useState } from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import {
  UserCheck, Zap, Wallet, Headphones, ShieldCheck,
  Users, Settings, Fuel, CheckCircle, ChevronDown,
  Quote, Award, Users as UsersIcon, Clock, Shield, Phone, Mail, MapPin
} from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import ScrollReveal from '../components/shared/ScrollReveal';
import SectionHeader from '../components/shared/SectionHeader';
import { featuredVehicles, testimonials } from '../data';

/* ─── HERO ─── */
const heroSlides = [
  {
    image: '/assets/images/the-hero-img.png',
    label: 'CAR RENTAL',
    heading: 'Reliable Vehicle Rental & Logistics Solutions',
    description: 'Professional transportation services for individuals, businesses, and organizations across Nigeria.',
  },
  {
    image: '/assets/images/new-img-20.jpg',
    label: 'LOGISTICS & DELIVERY',
    heading: 'Fast & Secure Delivery Services',
    description: 'From express parcels to bulk cargo — we deliver with precision, speed, and care.',
  },
  {
    image: '/assets/images/new-img1.jpg',
    label: 'PROFESSIONAL FLEET',
    heading: 'Your Journey Begins Here',
    description: 'A well-maintained fleet of sedans, SUVs, and commercial vehicles at your service.',
  },
];

function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="!absolute inset-0 w-full h-full"
      >
        {heroSlides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-full min-h-[100dvh]">
              <img
                src={slide.image}
                alt={slide.heading}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-navy-900/85" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Floating Bubbles */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute w-[300px] h-[300px] rounded-full bg-gold-500/[0.08] blur-[100px] top-[10%] left-[5%] animate-float" />
        <div className="absolute w-[250px] h-[250px] rounded-full bg-gold-500/[0.06] blur-[80px] top-[40%] right-[10%] animate-float-slow" />
        <div className="absolute w-[350px] h-[350px] rounded-full bg-gold-500/[0.05] blur-[120px] bottom-[15%] left-[30%] animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute w-[200px] h-[200px] rounded-full bg-gold-500/[0.07] blur-[90px] top-[20%] right-[40%] animate-float-slow" style={{ animationDelay: '5s' }} />
      </div>

      {/* Hero Content */}
      <div className="relative z-[2] flex items-center justify-center min-h-[100dvh] page-container">
        <div className="text-center max-w-3xl pt-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="label-gold inline-block mb-4"
          >
            {heroSlides[0].label}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white leading-[1.1] tracking-tight mb-6"
          >
            Reliable Vehicle Rental & Logistics Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-white/50 max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Professional transportation services for individuals, businesses, and organizations across Nigeria.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/vehicles" className="btn-primary">Rent a Vehicle</Link>
            <Link to="/services" className="btn-secondary-dark">Request Logistics Service</Link>
          </motion.div>
        </div>
      </div>

      {/* Swiper pagination override */}
      <style>{`
        .swiper-pagination-bullet { background: white !important; opacity: 0.4 !important; width: 10px !important; height: 10px !important; }
        .swiper-pagination-bullet-active { opacity: 1 !important; background: #C89B3C !important; }
        .swiper-pagination { bottom: 30px !important; }
      `}</style>
    </section>
  );
}

/* ─── TRUST BAR ─── */
const trustItems = [
  { icon: UserCheck, label: 'Professional Drivers' },
  { icon: Zap, label: 'Fast Delivery' },
  { icon: Wallet, label: 'Affordable Pricing' },
  { icon: Headphones, label: '24/7 Support' },
  { icon: ShieldCheck, label: 'Reliable Fleet' },
];

function TrustBar() {
  return (
    <section className="bg-gold-500 py-8">
      <div className="page-container">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-4">
          {trustItems.map((item, i) => (
            <ScrollReveal key={item.label} delay={i * 0.05} className="flex items-center gap-3 justify-center">
              <item.icon size={20} className="text-navy-900 shrink-0" />
              <span className="text-navy-900 font-sans font-semibold text-sm">{item.label}</span>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── ABOUT PREVIEW ─── */
function AboutPreview() {
  return (
    <section className="bg-white section-padding">
      <div className="page-container content-max">
        <div className="grid lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/assets/images/new-img17.png"
                alt="SWEET FRAGRANCE LTD office"
                className="w-full h-auto object-cover"
              />
            </div>
          </ScrollReveal>
          <div>
            <ScrollReveal>
              <span className="label-gold">ABOUT US</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[48px] font-normal text-navy-900 leading-tight tracking-tight mt-3">
                Your Trusted Partner in Transportation
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-slate-600 text-base lg:text-lg leading-relaxed mt-6">
                SWEET FRAGRANCE LTD is a leading transportation and automotive services company in Nigeria, providing reliable car rental, vehicle hiring, logistics delivery, vehicle sales, and genuine spare parts. With years of industry experience, we have built a reputation for excellence, punctuality, and customer satisfaction.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-slate-600 text-base lg:text-lg leading-relaxed mt-4">
                Whether you need a vehicle for a business trip, a truck for logistics, or quality spare parts for your car, we are your one-stop solution.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <Link to="/about" className="btn-secondary mt-8 inline-flex">Learn More About Us</Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SERVICES ─── */
const services = [
  {
    title: 'Car Rental',
    description: 'Flexible daily, weekly, and monthly rental plans. Well-maintained vehicles for business trips, events, and personal use.',
    svg: (
      <svg viewBox="0 0 56 56" fill="none" stroke="#C89B3C" strokeWidth="1.5" className="w-14 h-14 mx-auto">
        <path d="M8 36h40v4a2 2 0 01-2 2H10a2 2 0 01-2-2v-4z" />
        <path d="M6 36l4-12h36l4 12" />
        <circle cx="16" cy="42" r="4" />
        <circle cx="40" cy="42" r="4" />
        <path d="M12 24h32l-2-8H14l-2 8z" />
        <path d="M4 36h48" />
      </svg>
    ),
  },
  {
    title: 'Car Hiring',
    description: 'Hire a vehicle with a professional driver for airport transfers, corporate meetings, and special occasions.',
    svg: (
      <svg viewBox="0 0 56 56" fill="none" stroke="#C89B3C" strokeWidth="1.5" className="w-14 h-14 mx-auto">
        <rect x="20" y="4" width="16" height="28" rx="2" />
        <circle cx="28" cy="18" r="4" />
        <path d="M24 32v12" />
        <path d="M32 32v12" />
        <circle cx="20" cy="48" r="4" />
        <circle cx="36" cy="48" r="4" />
        <path d="M24 44h8" />
      </svg>
    ),
  },
  {
    title: 'Logistics & Delivery',
    description: 'Reliable logistics services — express delivery, bulk cargo, interstate haulage. We move your goods safely and on time.',
    svg: (
      <svg viewBox="0 0 56 56" fill="none" stroke="#C89B3C" strokeWidth="1.5" className="w-14 h-14 mx-auto">
        <path d="M4 40V16h24v24" />
        <path d="M28 40V20h16l8 8v12" />
        <circle cx="14" cy="44" r="4" />
        <circle cx="42" cy="44" r="4" />
        <path d="M44 20v8h8" />
        <path d="M10 40h8" />
        <path d="M38 40h8" />
      </svg>
    ),
  },
  {
    title: 'Vehicle Sales',
    description: 'Quality new and pre-owned vehicles at competitive prices. Every car inspected and certified.',
    svg: (
      <svg viewBox="0 0 56 56" fill="none" stroke="#C89B3C" strokeWidth="1.5" className="w-14 h-14 mx-auto">
        <circle cx="28" cy="28" r="20" />
        <path d="M18 30l6-12 6 8 6-4 4 8" />
        <circle cx="28" cy="28" r="3" />
      </svg>
    ),
  },
  {
    title: 'Spare Parts Sales',
    description: 'Genuine auto spare parts and accessories for all major vehicle brands. Quality guaranteed.',
    svg: (
      <svg viewBox="0 0 56 56" fill="none" stroke="#C89B3C" strokeWidth="1.5" className="w-14 h-14 mx-auto">
        <circle cx="24" cy="24" r="12" />
        <circle cx="24" cy="24" r="6" />
        <path d="M32 32l12 12" />
        <path d="M38 38l4-4" />
        <path d="M10 46l8-8" />
      </svg>
    ),
  },
];

function ServicesSection() {
  return (
    <section className="bg-navy-900 section-padding">
      <div className="page-container content-max">
        <SectionHeader
          label="OUR SERVICES"
          heading="What We Offer"
          description="Comprehensive automotive and transportation solutions tailored to your needs."
          light
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.1}>
              <div className="bg-navy-800 rounded-xl p-8 lg:p-10 text-center h-full hover:shadow-lg transition-shadow duration-300 group">
                <div className="group-hover:scale-105 transition-transform duration-300">
                  {service.svg}
                </div>
                <h3 className="text-white font-sans font-semibold text-xl mt-6">{service.title}</h3>
                <p className="text-white/50 font-sans text-[15px] leading-relaxed mt-3">{service.description}</p>
                <Link
                  to="/services"
                  className="inline-block text-gold-400 font-sans font-medium text-[13px] uppercase tracking-wider mt-5 hover:text-white transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FEATURED VEHICLES ─── */
function FeaturedVehicles() {
  return (
    <section className="bg-slate-50 section-padding">
      <div className="page-container content-max">
        <SectionHeader
          label="OUR FLEET"
          heading="Featured Vehicles"
          description="Choose from our selection of well-maintained, reliable vehicles."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredVehicles.map((vehicle, i) => (
            <ScrollReveal key={vehicle.id} delay={i * 0.1}>
              <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-sans font-semibold text-lg text-navy-900">{vehicle.name}</h3>
                  <p className="text-gold-500 font-sans font-semibold text-base mt-1">{vehicle.price}</p>
                  <div className="flex flex-wrap gap-4 mt-3 text-[13px] text-slate-500">
                    <span className="flex items-center gap-1"><Users size={14} /> {vehicle.seats}</span>
                    <span className="flex items-center gap-1"><Settings size={14} /> {vehicle.transmission}</span>
                    <span className="flex items-center gap-1"><Fuel size={14} /> {vehicle.fuel}</span>
                  </div>
                  <span className="inline-block mt-3 text-xs font-medium text-green-700 bg-green-50 px-3 py-1 rounded">Available</span>
                  <Link to="/contact" className="btn-primary text-xs py-2.5 px-4 w-full mt-4">Book Vehicle</Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/vehicles" className="btn-secondary">View All Vehicles →</Link>
        </div>
      </div>
    </section>
  );
}

/* ─── HOW IT WORKS ─── */
const steps = [
  { number: '1', title: 'Choose a Service', description: 'Browse our fleet and services to find what fits your needs.' },
  { number: '2', title: 'Submit a Request', description: 'Fill out our quick booking form or call us directly.' },
  { number: '3', title: 'Receive Confirmation', description: "We'll confirm your booking with all the details within minutes." },
  { number: '4', title: 'Enjoy the Service', description: 'Pick up your vehicle or receive your delivery — hassle-free.' },
];

function HowItWorks() {
  return (
    <section className="bg-white section-padding">
      <div className="page-container content-max">
        <SectionHeader
          label="HOW IT WORKS"
          heading="Simple Steps to Get Started"
          description="Booking a vehicle or logistics service has never been easier."
        />
        <div className="relative">
          {/* Connecting line - desktop only */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-slate-200" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 0.15} className="text-center relative z-10">
                <div className="w-16 h-16 rounded-full border-2 border-gold-500 bg-white flex items-center justify-center mx-auto">
                  <span className="font-serif text-gold-500 text-3xl font-normal">{step.number}</span>
                </div>
                <h3 className="font-sans font-semibold text-lg text-navy-900 mt-6">{step.title}</h3>
                <p className="text-slate-500 text-[15px] leading-relaxed mt-3 max-w-[240px] mx-auto">{step.description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── WHY CHOOSE US ─── */
const reasons = [
  { icon: Award, title: 'Reliable Service', description: 'Punctual, dependable, and committed to delivering on every promise.' },
  { icon: UsersIcon, title: 'Experienced Team', description: 'Skilled drivers, technicians, and logistics professionals at your service.' },
  { icon: Clock, title: 'Fast Response', description: 'Quick booking confirmation and responsive customer support always.' },
  { icon: Shield, title: 'Professional Support', description: "From booking to completion, we're with you every step of the way." },
  { icon: Wallet, title: 'Competitive Pricing', description: 'Premium service at fair, transparent rates. No hidden charges.' },
];

function WhyChooseUs() {
  return (
    <section className="bg-navy-900 section-padding">
      <div className="page-container content-max">
        <div className="grid lg:grid-cols-[45%_55%] gap-10 lg:gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/assets/images/new-img-21.png"
                alt="Professional driver"
                className="w-full h-auto object-cover"
              />
            </div>
          </ScrollReveal>
          <div>
            <ScrollReveal>
              <span className="label-gold">WHY CHOOSE US</span>
              <h2 className="font-serif text-3xl md:text-4xl text-white leading-tight tracking-tight mt-3">
                The SWEET FRAGRANCE Difference
              </h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {reasons.slice(0, 4).map((reason, i) => (
                <ScrollReveal key={reason.title} delay={i * 0.1}>
                  <div className="bg-navy-800 rounded-xl p-6">
                    <reason.icon size={32} className="text-gold-500" />
                    <h3 className="text-white font-sans font-semibold text-base mt-3">{reason.title}</h3>
                    <p className="text-white/50 font-sans text-sm mt-2 leading-relaxed">{reason.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal delay={0.4}>
              <div className="bg-navy-800 rounded-xl p-6 mt-4">
                <Wallet size={32} className="text-gold-500" />
                <h3 className="text-white font-sans font-semibold text-base mt-3">{reasons[4].title}</h3>
                <p className="text-white/50 font-sans text-sm mt-2 leading-relaxed">{reasons[4].description}</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── BOOKING FORM ─── */
function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: '', phone: '', serviceType: '', vehicleType: '',
    pickup: '', destination: '', date: '', time: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section className="bg-slate-50 section-padding">
      <div className="page-container content-max">
        <div className="grid lg:grid-cols-[40%_60%] gap-10 lg:gap-16">
          <div>
            <ScrollReveal>
              <span className="label-gold">BOOK A SERVICE</span>
              <h2 className="font-serif text-3xl md:text-4xl text-navy-900 leading-tight tracking-tight mt-3">
                Ready to Get Started?
              </h2>
              <p className="text-slate-600 text-base lg:text-lg leading-relaxed mt-4">
                Fill out the form below and our team will get back to you within 30 minutes during business hours.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="mt-8 space-y-3">
                <a href="tel:+2348012345678" className="flex items-center gap-3 text-navy-900 font-medium">
                  <Phone size={18} className="text-gold-500" />
                  <span>+234 801 234 5678</span>
                </a>
                <a href="mailto:info@sweetfragrance.ng" className="flex items-center gap-3 text-navy-900 font-medium">
                  <Mail size={18} className="text-gold-500" />
                  <span>info@sweetfragrance.ng</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            <div className="bg-white rounded-2xl shadow-md p-8 lg:p-10">
              {status === 'success' && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg text-sm font-medium flex items-center gap-2">
                  <CheckCircle size={18} /> Thank you! Your request has been submitted. We'll contact you shortly.
                </div>
              )}
              {status === 'error' && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg text-sm font-medium">
                  Something went wrong. Please try again or call us.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-5">
                  <input type="text" name="fullName" placeholder="Your full name" required className="input-field" onChange={handleChange} />
                  <input type="tel" name="phone" placeholder="+234 XXX XXX XXXX" required className="input-field" onChange={handleChange} />
                  <div className="relative">
                    <select name="serviceType" required className="input-field appearance-none cursor-pointer" onChange={handleChange} defaultValue="">
                      <option value="" disabled>Select a service</option>
                      <option>Car Rental</option>
                      <option>Car Hiring</option>
                      <option>Logistics & Delivery</option>
                      <option>Vehicle Sales Inquiry</option>
                      <option>Spare Parts Inquiry</option>
                    </select>
                    <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                  <div className="relative">
                    <select name="vehicleType" className="input-field appearance-none cursor-pointer" onChange={handleChange} defaultValue="">
                      <option value="" disabled>Select vehicle type</option>
                      <option>Sedan</option>
                      <option>SUV</option>
                      <option>Bus</option>
                      <option>Truck</option>
                      <option>Luxury</option>
                    </select>
                    <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                  <input type="text" name="pickup" placeholder="Pickup address" className="input-field" onChange={handleChange} />
                  <input type="text" name="destination" placeholder="Destination address" className="input-field" onChange={handleChange} />
                  <input type="date" name="date" className="input-field" onChange={handleChange} />
                  <input type="time" name="time" className="input-field" onChange={handleChange} />
                </div>
                <textarea name="message" placeholder="Additional details or special requests..." rows={4} className="input-field mt-5 resize-none" onChange={handleChange} />
                <button type="submit" disabled={status === 'loading'} className="btn-primary w-full mt-6 disabled:opacity-70">
                  {status === 'loading' ? 'Submitting...' : 'Submit Booking Request'}
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */
function Testimonials() {
  return (
    <section className="bg-white section-padding">
      <div className="page-container content-max">
        <SectionHeader
          label="TESTIMONIALS"
          heading="What Our Clients Say"
          description="Trusted by individuals and businesses across Nigeria."
        />
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!pb-14"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white rounded-xl p-8 shadow-md h-full border border-slate-100">
                <Quote size={32} className="text-gold-500 mb-4" />
                <p className="font-serif text-lg text-slate-700 leading-relaxed">"{t.quote}"</p>
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <p className="font-sans font-semibold text-[15px] text-navy-900">{t.author}</p>
                  <p className="font-sans text-[13px] text-slate-500">{t.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <style>{`
        .swiper-pagination-bullet { background: #CBD5E1 !important; opacity: 1 !important; }
        .swiper-pagination-bullet-active { background: #C89B3C !important; }
      `}</style>
    </section>
  );
}

/* ─── STATS ─── */
const stats = [
  { value: '50+', label: 'Vehicles Available' },
  { value: '2,000+', label: 'Happy Clients' },
  { value: '5,000+', label: 'Deliveries Completed' },
  { value: '8+', label: 'Years of Experience' },
];

function StatsSection() {
  return (
    <section className="bg-gold-500 py-14 lg:py-16">
      <div className="page-container content-max">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1} className="text-center">
              <p className="font-serif text-4xl lg:text-5xl text-navy-900">{stat.value}</p>
              <p className="text-navy-900 font-sans font-medium text-sm uppercase tracking-wider mt-2">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── MAP ─── */
function MapSection() {
  return (
    <section className="bg-slate-100">
      <div className="grid lg:grid-cols-[60%_40%] min-h-[400px]">
        <div className="h-[300px] lg:h-auto">
          <iframe
            title="SWEET FRAGRANCE LTD Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253682.45932603178!2d3.1191435!3d6.5480555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
            className="w-full h-full border-0 grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="bg-navy-900 p-10 lg:p-12 flex flex-col justify-center">
          <ScrollReveal>
            <h3 className="font-serif text-2xl lg:text-3xl text-white">Visit Our Office</h3>
            <div className="space-y-4 mt-6">
              <div className="flex items-start gap-3 text-white/50 text-sm">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold-500" />
                <span>123 Business District, Ikeja, Lagos, Nigeria</span>
              </div>
              <a href="tel:+2348012345678" className="flex items-center gap-3 text-white font-medium">
                <Phone size={18} className="text-gold-500" />
                <span>+234 801 234 5678</span>
              </a>
              <a href="mailto:info@sweetfragrance.ng" className="flex items-center gap-3 text-white/50 text-sm hover:text-gold-400 transition-colors">
                <Mail size={18} className="text-gold-500" />
                <span>info@sweetfragrance.ng</span>
              </a>
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <Clock size={18} className="text-gold-500" />
                <span>Mon-Fri: 8AM-6PM | Sat: 9AM-4PM</span>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Ikeja+Lagos+Nigeria"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-dark mt-8 inline-flex"
            >
              Get Directions →
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT CTA ─── */
function ContactCTA() {
  return (
    <section className="bg-navy-900 py-20 lg:py-28">
      <div className="page-container content-max text-center">
        <ScrollReveal>
          <h2 className="font-serif text-3xl md:text-4xl text-white leading-tight tracking-tight">
            Need a Vehicle or Logistics Service?
          </h2>
          <p className="text-white/50 text-lg mt-5 max-w-xl mx-auto leading-relaxed">
            Contact us today and let us handle your transportation needs with professionalism and care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link to="/contact" className="btn-primary">Contact Us</Link>
            <a href="tel:+2348012345678" className="btn-secondary-dark">Call Us Now</a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─── HOME PAGE ─── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <AboutPreview />
      <ServicesSection />
      <FeaturedVehicles />
      <HowItWorks />
      <WhyChooseUs />
      <BookingForm />
      <Testimonials />
      <StatsSection />
      <MapSection />
      <ContactCTA />
    </>
  );
}
