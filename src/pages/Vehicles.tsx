import { useState } from 'react';
import { Link } from 'react-router';
import { Users, Settings, Fuel } from 'lucide-react';
import ScrollReveal from '../components/shared/ScrollReveal';
import { vehicles } from '../data';

const categories = ['All', 'Sedan', 'SUV', 'Bus', 'Truck', 'Luxury'];
const sortOptions = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Name: A-Z'];

export default function Vehicles() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Recommended');

  let filtered = activeCategory === 'All'
    ? [...vehicles]
    : vehicles.filter((v) => v.category.includes(activeCategory));

  // Sort
  if (sortBy === 'Price: Low to High') {
    filtered.sort((a, b) => {
      const pa = parseInt(a.price.replace(/[^0-9]/g, ''));
      const pb = parseInt(b.price.replace(/[^0-9]/g, ''));
      return pa - pb;
    });
  } else if (sortBy === 'Price: High to Low') {
    filtered.sort((a, b) => {
      const pa = parseInt(a.price.replace(/[^0-9]/g, ''));
      const pb = parseInt(b.price.replace(/[^0-9]/g, ''));
      return pb - pa;
    });
  } else if (sortBy === 'Name: A-Z') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-900 pt-36 lg:pt-44 pb-16 lg:pb-20">
        <div className="page-container content-max text-center">
          <ScrollReveal>
            <span className="label-gold">OUR FLEET</span>
            <h1 className="font-serif text-4xl md:text-5xl text-white leading-tight tracking-tight mt-4">
              Explore Our Vehicle Fleet
            </h1>
            <p className="text-white/50 text-sm mt-4">
              <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span>Our Vehicles</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-slate-200 sticky top-16 lg:top-20 z-50">
        <div className="page-container">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-sans font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-slate-50 border border-slate-200 rounded-md px-4 py-2 pr-10 text-sm text-slate-600 cursor-pointer focus:outline-none focus:border-gold-500"
              >
                {sortOptions.map((opt) => (
                  <option key={opt} value={opt}>Sort by: {opt}</option>
                ))}
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Grid */}
      <section className="bg-slate-50 section-padding">
        <div className="page-container content-max">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((vehicle, i) => (
              <ScrollReveal key={vehicle.id} delay={i * 0.08}>
                <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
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
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No vehicles found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 py-16 lg:py-20">
        <div className="page-container content-max text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl text-white leading-tight tracking-tight">
              Need a Vehicle That's Not Listed?
            </h2>
            <p className="text-white/50 text-base mt-4 max-w-xl mx-auto">
              We have more vehicles in our fleet. Contact us and we'll find the perfect match for your needs.
            </p>
            <Link to="/contact" className="btn-primary mt-8 inline-flex">Contact Us</Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
