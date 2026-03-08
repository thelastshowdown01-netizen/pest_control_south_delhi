import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Bug } from 'lucide-react';
import { motion } from 'motion/react';
import { tenant } from '../tenantConfig';
import { CustomBrandLogo } from './CustomBrandLogo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-4 left-4 right-4 z-50 transition-all duration-300 rounded-2xl ${isScrolled ? 'bg-brand-light shadow-md py-2' : 'bg-brand-light py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="flex items-center gap-3">
              <>
                <CustomBrandLogo />
              </>
            </a>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#services" className="text-brand-dark font-medium hover:text-brand-orange transition-colors">Services</a>
            <a href="#locations" className="text-brand-dark font-medium hover:text-brand-orange transition-colors">Locations</a>
            <a href="#about" className="text-brand-dark font-medium hover:text-brand-orange transition-colors">Why Us</a>
          </nav>
          <div className="hidden md:flex items-center space-x-6">
            <a href={`tel:${tenant.phoneFull}`} className="flex items-center gap-2 text-brand-dark font-heading font-semibold text-lg hover:text-brand-orange transition-colors">
              <Phone className="w-5 h-5" />
              {tenant.phone}
            </a>
            <a href="#quote" className="cursor-pointer bg-brand-dark text-white px-6 py-2.5 rounded-full font-heading font-semibold hover:bg-opacity-90 transition-all hover:shadow-lg hover:-translate-y-0.5">
              Free Inspection
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="cursor-pointer text-brand-dark focus:outline-none">
              {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>
      {mobileMenuOpen && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="md:hidden bg-brand-light absolute top-full left-0 w-full shadow-xl border-t border-brand-dark/10 rounded-b-2xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-brand-dark font-medium text-lg border-b border-brand-dark/10">Services</a>
            <a href="#locations" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-brand-dark font-medium text-lg border-b border-brand-dark/10">Locations</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-3 text-brand-dark font-medium text-lg border-b border-brand-dark/10">Why Us</a>
            <div className="pt-6 flex flex-col gap-4">
              <a href={`tel:${tenant.phoneFull}`} className="flex items-center justify-center gap-2 text-brand-dark font-heading font-semibold text-xl">
                <Phone className="w-6 h-6" />
                {tenant.phone}
              </a>
              <a href="#quote" onClick={() => setMobileMenuOpen(false)} className="cursor-pointer bg-brand-dark text-white text-center px-6 py-3 rounded-full font-heading font-semibold text-lg">
                Free Inspection
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
