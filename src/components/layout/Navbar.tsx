import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, Phone, Mail, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our Vehicles', path: '/vehicles' },
  { label: 'Spare Parts', path: '/spare-parts' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Bar */}
      <div className={`hidden lg:block fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled ? 'opacity-0 -translate-y-full' : 'opacity-100'
      }`}>
        <div className="bg-navy-900 h-10">
          <div className="page-container h-full flex items-center justify-between text-[13px] font-sans">
            <div className="flex items-center gap-6 text-white/50">
              <a href="tel:+2348012345678" className="flex items-center gap-2 hover:text-gold-400 transition-colors">
                <Phone size={13} />
                <span>+234 801 234 5678</span>
              </a>
              <a href="mailto:info@sweetfragrance.ng" className="flex items-center gap-2 hover:text-gold-400 transition-colors">
                <Mail size={13} />
                <span>info@sweetfragrance.ng</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/50 hover:text-gold-400 transition-colors"><Facebook size={14} /></a>
              <a href="#" className="text-white/50 hover:text-gold-400 transition-colors"><Instagram size={14} /></a>
              <a href="#" className="text-white/50 hover:text-gold-400 transition-colors"><Twitter size={14} /></a>
              <a href="#" className="text-white/50 hover:text-gold-400 transition-colors"><Linkedin size={14} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <header className={`fixed left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled 
          ? 'top-0 bg-white shadow-sm' 
          : 'lg:top-10 top-0 bg-transparent'
      }`}>
        <nav className="page-container">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col">
              <span className={`font-serif font-semibold text-lg lg:text-xl transition-colors duration-300 ${
                scrolled ? 'text-navy-900' : 'text-white'
              }`}>
                SWEET FRAGRANCE LTD
              </span>
              <span className={`font-sans text-[10px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                scrolled ? 'text-slate-400' : 'text-white/60'
              }`}>
                Transportation & Automotive Services
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-sans font-medium text-sm transition-colors duration-200 relative pb-1 ${
                    isActive(link.path)
                      ? (scrolled ? 'text-navy-900' : 'text-white')
                      : (scrolled ? 'text-slate-600 hover:text-navy-900' : 'text-white/70 hover:text-white')
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}n dev
            <Link
              to="/contact"
              className="hidden lg:inline-flex btn-primary text-xs py-3 px-7"
            >
              Book Now
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden p-2 transition-colors ${scrolled ? 'text-navy-900' : 'text-white'}`}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[200] bg-navy-900 transition-all duration-300 lg:hidden ${
        mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div className="page-container pt-6">
          <div className="flex justify-between items-center">
            <span className="font-serif font-semibold text-xl text-white">
              SWEET FRAGRANCE LTD
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="text-white p-2"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>
          <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8 mt-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-serif text-2xl transition-colors ${
                  isActive(link.path) ? 'text-gold-500' : 'text-white hover:text-gold-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact" className="btn-primary mt-4">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
