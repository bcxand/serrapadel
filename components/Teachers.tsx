import React from 'react';
import { motion } from 'framer-motion';
import { APP_DATA } from '../constants';
import { Calendar } from 'lucide-react';

export const Teachers = () => {
  return (
    <section id="professores" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-vibrant font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block"
            >
              Nossa Equipe
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-h2 text-prime leading-tight"
            >
              Aprenda com quem <br /><span className="text-vibrant italic">respira o padel.</span>
            </motion.h2>
          </div>
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
            Professores certificados e com vasta experiência para elevar o seu nível de jogo, do iniciante ao avançado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {APP_DATA.teachers.map((teacher, index) => (
            <motion.div
              key={teacher.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-prime via-prime/80 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-500" />
                
                {/* Hover Info */}
                <div className="absolute inset-0 p-10 flex flex-col justify-end translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-white text-xs mb-4 leading-relaxed line-clamp-4 font-medium">
                    {teacher.bio}
                  </p>
                  <a
                    href={`https://wa.me/${teacher.whatsapp}`}
                    className="inline-flex items-center justify-center bg-vibrant text-white py-4 rounded-2xl text-xs font-bold transition-transform hover:scale-105 shadow-lg"
                  >
                    AGENDAR AULA
                  </a>
                </div>
              </div>
              
              <div className="p-8 text-center transition-all duration-300">
                <span className="text-vibrant font-black text-[10px] uppercase tracking-widest mb-2 block">
                  {teacher.role}
                </span>
                <h3 className="text-2xl font-black text-prime">{teacher.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
