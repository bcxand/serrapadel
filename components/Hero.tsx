import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';

import * as Icons from 'lucide-react';

export const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-prime">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-vibrant/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-vibrant/10 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-vibrant animate-pulse" />
              O Melhor Padel da Serra
            </motion.div>
            
            <h1 className="text-h1 lg:text-display text-white mb-8 leading-[1.1]">
              {APP_DATA.hero.title.split(' ').slice(0, 4).join(' ')} <br />
              <span className="text-vibrant italic">{APP_DATA.hero.title.split(' ').slice(4).join(' ')}</span>
            </h1>
            
            <p className="text-lg text-white/90 mb-10 max-w-lg leading-relaxed">
              {APP_DATA.hero.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={APP_DATA.contact.bookingUrl}
                className="inline-flex items-center justify-center bg-white text-prime px-10 py-5 rounded-full text-sm font-black shadow-xl transition-all"
              >
                {APP_DATA.hero.ctaPrimary}
              </motion.a>
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={`https://wa.me/${APP_DATA.contact.whatsapp}`}
                className="inline-flex items-center justify-center bg-transparent border-2 border-white/30 text-white px-10 py-5 rounded-full text-sm font-black backdrop-blur-sm transition-all hover:bg-white/10"
              >
                {APP_DATA.hero.ctaSecondary}
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10">
              <img
                src={APP_DATA.courts[0].image}
                alt="Serra Padel"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-prime/60 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 z-20 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/20 max-w-[240px]"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-vibrant/10 flex items-center justify-center text-vibrant">
                  <Icons.Trophy size={20} />
                </div>
                <div className="text-xs font-black text-prime uppercase tracking-wider">
                  5 Quadras Premium
                </div>
              </div>
              <p className="text-[10px] text-slate-700 leading-relaxed font-medium">
                Estrutura completa com piso Mondo e iluminação LED profissional.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
