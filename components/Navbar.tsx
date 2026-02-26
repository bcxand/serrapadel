import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { APP_DATA } from '../constants';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "pt-4" : "pt-6"
    )}>
      <div className={cn(
        "max-w-7xl mx-auto rounded-full transition-all duration-500 px-8 py-3 flex items-center justify-between border border-white/10 shadow-2xl",
        "bg-prime backdrop-blur-xl"
      )}>
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="h-12 w-auto transition-transform group-hover:scale-105">
            <img src={APP_DATA.hero.logoUrl} alt="Serra Padel" className="h-full w-auto object-contain" />
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {APP_DATA.navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[11px] font-bold uppercase tracking-widest transition-all hover:text-vibrant relative group text-white/80"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-vibrant transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href={APP_DATA.contact.bookingUrl}
            className="hidden md:flex items-center justify-center px-6 py-2.5 rounded-full text-[10px] font-black tracking-widest transition-all bg-white text-prime hover:bg-vibrant hover:text-white"
          >
            RESERVAR
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-full transition-colors text-white hover:bg-white/10"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-6 right-6 mt-4 bg-prime rounded-[2rem] shadow-2xl border border-white/10 p-8 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {APP_DATA.navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-bold text-white hover:text-vibrant transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <hr className="border-white/10" />
              <a
                href={APP_DATA.contact.bookingUrl}
                className="w-full bg-vibrant text-white py-4 rounded-2xl text-center font-bold shadow-lg shadow-vibrant/20"
              >
                RESERVAR QUADRA
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
