import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';

export const About = () => {
  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-slate-50">
                <img
                  src={APP_DATA.courts[0].image}
                  alt="Serra Padel Lifestyle"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              
              {/* Floating Stat */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-10 -right-10 bg-vibrant p-10 rounded-[3rem] text-white shadow-2xl border-4 border-white hidden md:block"
              >
                <div className="text-4xl font-black mb-1 text-white">5</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white">Quadras Premium</div>
              </motion.div>
            </motion.div>

            {/* Decorative element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-vibrant/5 rounded-full blur-[100px] -z-10" />
          </div>

          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-vibrant font-bold tracking-[0.3em] text-[10px] uppercase mb-6 block">
                Nossa História
              </span>
              <h2 className="text-h2 text-prime mb-8 leading-[1.1]">
                Paixão pelo esporte, <br />
                <span className="text-vibrant italic">compromisso com você.</span>
              </h2>
              
              <div className="space-y-8 text-slate-600 text-lg leading-relaxed mb-12">
                <p>
                  O Serra Padel nasceu do desejo de criar um espaço onde o esporte de alto nível e a convivência familiar pudessem coexistir em perfeita harmonia.
                </p>
                <p>
                  Desde nossa fundação, investimos no que há de melhor em tecnologia de quadras e infraestrutura, tornando-nos a principal referência em padel na Serra Catarinense.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-10">
                {[
                  { label: 'Missão', desc: 'Promover saúde e integração através do esporte.' },
                  { label: 'Visão', desc: 'Ser o melhor complexo de padel do estado.' },
                ].map((item) => (
                  <div key={item.label}>
                    <h4 className="text-prime font-bold text-xl mb-3">{item.label}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
