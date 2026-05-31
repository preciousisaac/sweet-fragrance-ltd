import { Link } from 'react-router';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our Vehicles', path: '/vehicles' },
  { label: 'Spare Parts', path: '/spare-parts' },
  { label: 'Contact', path: '/contact' },
];

const services = [
  'Car Rental',
  'Car Hiring',
  'Logistics & Delivery',
  'Vehicle Sales',
  'Spare Parts Sales',
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="page-container pt-16 lg:pt-20 pb-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif font-semibold text-xl mb-3">
              SWEET FRAGRANCE LTD
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Your trusted partner for vehicle rental, logistics, and automotive services in Nigeria.
            </p>
            <div className="space-y-3">
              <a href="tel:+2348012345678" className="flex items-center gap-3 text-white/50 text-sm hover:text-gold-400 transition-colors">
                <Phone size={16} />
                <span>+234 801 234 5678</span>
              </a>
              <a href="mailto:info@sweetfragrance.ng" className="flex items-center gap-3 text-white/50 text-sm hover:text-gold-400 transition-colors">
                <Mail size={16} />
                <span>info@sweetfragrance.ng</span>
              </a>
              <div className="flex items-start gap-3 text-white/50 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>123 Business District, Ikeja, Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/50 text-sm hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-5">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-white/50 text-sm hover:text-gold-400 transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-5">
              Business Hours
            </h4>
            <div className="space-y-3 text-white/50 text-sm">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span>8:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>9:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-gold-500 hover:text-navy-900 transition-all">
                <Facebook size={15} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-gold-500 hover:text-navy-900 transition-all">
                <Instagram size={15} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-gold-500 hover:text-navy-900 transition-all">
                <Twitter size={15} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-gold-500 hover:text-navy-900 transition-all">
                <Linkedin size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] text-white/50">
            <p> 2025 SWEET FRAGRANCE LTD. All Rights Reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
              <span>|</span>
              <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
