import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';
import { cn } from '../lib/utils';

export const Experience = () => {
  return (
    <section id="experiencias" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-vibrant font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block"
          >
            Lifestyle Serra Padel
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-h2 text-prime leading-tight"
          >
            Muito mais que um esporte. <br /><span className="text-vibrant italic">Um estilo de vida.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Área Gourmet', desc: 'O melhor pós-jogo com churrasqueiras e lounge.', image: APP_DATA.courts[0].image, size: 'large' },
            { title: 'Pro Shop', desc: 'Equipamentos de elite para o seu jogo.', image: APP_DATA.courts[1].image, size: 'small' },
            { title: 'Eventos', desc: 'Confraternizações e torneios inesquecíveis.', image: APP_DATA.courts[2].image, size: 'small' },
            { title: 'Coworking', desc: 'Produtividade e esporte no mesmo lugar.', image: APP_DATA.courts[3].image, size: 'large' },
          ].map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-700",
                exp.size === 'large' ? 'md:col-span-2' : 'md:col-span-1'
              )}
            >
              <div className="aspect-video md:aspect-auto md:h-[400px] relative">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-prime via-prime/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                
                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-md">{exp.title}</h3>
                  <p className="text-white text-sm max-w-xs translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 font-medium">
                    {exp.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
