import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';
import { ExternalLink } from 'lucide-react';

export const Courts = () => {
  return (
    <section id="quadras" className="py-24 bg-white text-prime">
      <div className="max-w-7xl mx-auto px-12">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-vibrant font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block"
          >
            Nossas Quadras
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-h2 text-prime leading-tight"
          >
            5 Quadras de Padrão <br /><span className="text-vibrant italic">Internacional.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {APP_DATA.courts.map((court, index) => (
            <motion.div
              key={court.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-[2.5rem] bg-slate-50 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={court.image}
                  alt={court.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-prime/80 via-prime/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest">
                    Quadra 0{index + 1}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-xl font-bold text-prime mb-3">{court.name}</h3>
                <p className="text-slate-500 text-xs mb-6 leading-relaxed">
                  {court.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {court.specs?.map((spec, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-vibrant/5 text-vibrant text-[9px] font-bold uppercase tracking-wider">
                      {spec}
                    </span>
                  ))}
                </div>
                
                <a
                  href={APP_DATA.contact.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-prime text-white py-4 rounded-2xl text-xs font-bold transition-all hover:bg-vibrant group/btn"
                >
                  RESERVAR AGORA
                  <ExternalLink size={14} className="transition-transform group-hover/btn:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
