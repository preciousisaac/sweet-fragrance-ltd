import { Link } from 'react-router';
import { CheckCircle } from 'lucide-react';
import ScrollReveal from '../components/shared/ScrollReveal';
import { servicesList } from '../data';

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-900 pt-36 lg:pt-44 pb-16 lg:pb-20">
        <div className="page-container content-max text-center">
          <ScrollReveal>
            <span className="label-gold">OUR SERVICES</span>
            <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight tracking-tight mt-4">
              Comprehensive Automotive & Transportation Services
            </h1>
            <p className="text-white/50 text-sm mt-4">
              <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span>Services</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Detail */}
      {servicesList.map((service, index) => {
        const isReversed = index % 2 !== 0;
        const isDark = index % 2 !== 0;
        return (
          <section key={service.id} className={`${isDark ? 'bg-slate-50' : 'bg-white'} section-padding`}>
            <div className="page-container content-max">
              <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${isReversed ? 'lg:[direction:rtl]' : ''}`}>
                <ScrollReveal direction={isReversed ? 'right' : 'left'} className={`${isReversed ? 'lg:[direction:ltr]' : ''}`}>
                  <div className="rounded-xl overflow-hidden shadow-lg">
                    <img src={service.image} alt={service.title} className="w-full h-auto object-cover" />
                  </div>
                </ScrollReveal>
                <div className={`${isReversed ? 'lg:[direction:ltr]' : ''}`}>
                  <ScrollReveal>
                    <span className="label-gold">SERVICE 0{index + 1}</span>
                    <h2 className="font-serif text-3xl md:text-4xl text-navy-900 leading-tight tracking-tight mt-3">
                      {service.title}
                    </h2>
                    <p className="text-slate-600 text-base lg:text-lg leading-relaxed mt-5">
                      {service.description}
                    </p>  
                  </ScrollReveal>
                  <ScrollReveal delay={0.15}>
                    <ul className="mt-6 space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-slate-600 text-[15px]">
                          <CheckCircle size={20} className="text-gold-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </ScrollReveal>
                  <ScrollReveal delay={0.25}>
                    <Link
                      to={service.id === 'parts' ? '/spare-parts' : service.id === 'rental' ? '/vehicles' : '/contact'}
                      className="btn-primary mt-8 inline-flex"
                    >
                      {service.id === 'rental' ? 'Rent a Vehicle →' :
                       service.id === 'hiring' ? 'Hire a Car →' :
                       service.id === 'logistics' ? 'Request Delivery Service →' :
                       service.id === 'sales' ? 'View Available Vehicles →' :
                       service.id === 'parts' ? 'Browse Spare Parts →' : 'Learn More →'}
                    </Link>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="bg-navy-900 section-padding">
        <div className="page-container content-max text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl text-white leading-tight tracking-tight">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-white/50 text-base mt-4 max-w-xl mx-auto">
              Our team is happy to help you find the perfect solution. Get in touch for a free consultation.
            </p>
            <Link to="/contact" className="btn-primary mt-8 inline-flex">Contact Us</Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
