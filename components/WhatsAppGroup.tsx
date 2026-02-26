import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { APP_DATA } from '../constants';

export const WhatsAppGroup = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-12 relative z-10">
        <div className="relative group">
          {/* Background Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-vibrant to-prime rounded-[4rem] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
          
          <div className="relative bg-prime rounded-[3.5rem] p-12 md:p-20 overflow-hidden">
            {/* Decorative Patterns */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-vibrant)_1px,_transparent_1px)] bg-[size:24px_24px]" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-vibrant/20 border border-vibrant/30 text-vibrant text-[10px] font-bold uppercase tracking-widest mb-8"
                >
                  <MessageCircle size={14} />
                  Comunidade Exclusiva
                </motion.div>
                
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="text-h2 text-white mb-6 leading-tight"
                >
                  Não perca nenhum <br />
                  <span className="text-vibrant italic">match point.</span>
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-white/80 text-lg mb-10 max-w-md"
                >
                  Participe do nosso grupo oficial e receba em primeira mão avisos de horários, clínicas, torneios e promoções exclusivas.
                </motion.p>

                <motion.a
                  whileHover={{ x: 10 }}
                  href={APP_DATA.contact.groupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 bg-vibrant text-white px-10 py-5 rounded-full text-sm font-black shadow-2xl shadow-vibrant/40 transition-all group"
                >
                  ENTRAR NO GRUPO AGORA
                  <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
                </motion.a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Horários', icon: 'Clock' },
                  { label: 'Eventos', icon: 'Calendar' },
                  { label: 'Clínicas', icon: 'Trophy' },
                  { label: 'Promoções', icon: 'Tag' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl flex flex-col items-center text-center group/item hover:bg-white/10 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-vibrant/20 flex items-center justify-center text-vibrant mb-4 group-hover/item:scale-110 transition-transform">
                      {React.createElement(Icons[item.icon as keyof typeof Icons] as React.FC<{size: number}>, { size: 24 })}
                    </div>
                    <span className="text-white font-bold text-sm">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
