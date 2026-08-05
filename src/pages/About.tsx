import { Link } from 'react-router';
import { Target, Eye, Heart } from 'lucide-react';
import ScrollReveal from '../components/shared/ScrollReveal';
import SectionHeader from '../components/shared/SectionHeader';

const team = [
  { name: 'Mr. Adeoluwa Johnson', role: 'Founder & Managing Director', image: '/assets/team-1.jpg' },
  { name: 'Mrs. Nkechi Adebayo', role: 'Head of Operations', image: '/assets/team-2.jpg' },
  { name: 'Mr. Ibrahim Suleiman', role: 'Fleet & Logistics Manager', image: '/assets/team-3.jpg' },
];

const values = [
  'Integrity — Honest, transparent dealings with every client',
  'Excellence — Committed to the highest standards of service',
  'Reliability — Delivering on our promises, every time',
  'Customer Focus — Putting our clients\' needs at the center of everything',
  'Innovation — Continuously improving our services and fleet',
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-900 pt-36 lg:pt-44 pb-16 lg:pb-20">
        <div className="page-container content-max text-center">
          <ScrollReveal>
            <span className="label-gold">ABOUT US</span>
            <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight tracking-tight mt-4">
              About SWEET FRAGRANCE LTD
            </h1>
            <p className="text-white/50 text-sm mt-4">
              <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span>About Us</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Company Story */}
      <section className="bg-white section-padding">
        <div className="page-container content-max">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img src="/assets/images/new-img19.png" alt="Our fleet yard" className="w-full h-auto object-cover" />
              </div>
            </ScrollReveal>
            <div>
              <ScrollReveal>
                <span className="label-gold">OUR STORY</span>
                <h2 className="font-serif text-3xl md:text-4xl text-navy-900 leading-tight tracking-tight mt-3">
                  Built on Trust, Driven by Excellence
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-slate-600 text-base lg:text-lg leading-relaxed mt-6">
                  SWEET FRAGRANCE LTD was founded with a simple mission: to provide Nigerians with reliable, affordable, and professional transportation services. What started as a small car rental service has grown into a comprehensive automotive solutions company.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p className="text-slate-600 text-base lg:text-lg leading-relaxed mt-4">
                  Over the years, we have expanded our services to include logistics and delivery, vehicle sales, and spare parts — all while maintaining the same commitment to quality and customer satisfaction that defined us from day one.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <p className="text-slate-600 text-base lg:text-lg leading-relaxed mt-4">
                  Today, we serve individuals, corporate clients, and government agencies across Nigeria, offering a fleet of well-maintained vehicles and a team of experienced professionals dedicated to exceeding expectations.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="bg-navy-900 section-padding">
        <div className="page-container content-max">
          <SectionHeader
            label="OUR FOUNDATION"
            heading="Mission, Vision & Values"
            light
          />
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {/* Mission */}
            <ScrollReveal delay={0}>
              <div className="bg-navy-800 rounded-xl p-10 h-full">
                <Target size={40} className="text-gold-500" />
                <h3 className="text-white font-sans font-semibold text-xl mt-5">Our Mission</h3>
                <p className="text-white/50 text-[15px] leading-relaxed mt-3">
                  To provide exceptional transportation and automotive services that empower individuals and businesses to move forward with confidence, safety, and convenience.
                </p>
              </div>
            </ScrollReveal>
            {/* Vision */}
            <ScrollReveal delay={0.12}>
              <div className="bg-navy-800 rounded-xl p-10 h-full">
                <Eye size={40} className="text-gold-500" />
                <h3 className="text-white font-sans font-semibold text-xl mt-5">Our Vision</h3>
                <p className="text-white/50 text-[15px] leading-relaxed mt-3">
                  To become Nigeria's most trusted and preferred transportation partner, recognized for innovation, reliability, and an unwavering commitment to customer satisfaction.
                </p>
              </div>
            </ScrollReveal>
            {/* Values */}
            <ScrollReveal delay={0.24}>
              <div className="bg-navy-800 rounded-xl p-10 h-full">
                <Heart size={40} className="text-gold-500" />
                <h3 className="text-white font-sans font-semibold text-xl mt-5">Our Core Values</h3>
                <ul className="mt-3 space-y-2">
                  {values.map((v) => (
                    <li key={v} className="text-white/50 text-[15px] leading-relaxed">{v}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-slate-50 section-padding">
        <div className="page-container content-max">
          <SectionHeader
            label="OUR TEAM"
            heading="Meet the Leadership"
            description="Experienced professionals dedicated to delivering excellence."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.1}>
                <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-sans font-semibold text-lg text-navy-900">{member.name}</h3>
                    <p className="text-slate-500 text-sm mt-1">{member.role}</p>
                  </div>
                </div>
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
              Ready to Work With Us?
            </h2>
            <p className="text-white/50 text-base mt-4 max-w-lg mx-auto">
              Discover how SWEET FRAGRANCE LTD can meet your transportation and automotive needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link to="/services" className="btn-primary">Explore Our Services</Link>
              <Link to="/contact" className="btn-secondary-dark">Contact Us</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
