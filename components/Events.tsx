import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

export const Events = () => {
  const events = [
    {
      title: 'Open Prime Padel 2026',
      date: '15-17 de Março',
      category: 'Torneio Aberto',
      image: 'https://images.unsplash.com/photo-1592910129881-892b7b392e81?auto=format&fit=crop&q=80&w=400',
    },
    {
      title: 'Clinic com Marina Costa',
      date: '22 de Março',
      category: 'Treinamento Tático',
      image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80&w=400',
    },
    {
      title: 'Sunset & Padel',
      date: '28 de Março',
      category: 'Social Event',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400',
    },
  ];

  return (
    <section id="eventos" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-12">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-vibrant font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block"
          >
            Calendário
          </motion.span>
          <h2 className="text-h2 text-prime leading-tight">Próximos <span className="text-vibrant italic">Eventos.</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Open Serra Padel 2026',
              date: '15-17 de Março',
              category: 'Torneio Aberto',
              image: 'https://images.unsplash.com/photo-1592910129881-892b7b392e81?auto=format&fit=crop&q=80&w=400',
            },
            {
              title: 'Clinic de Padel',
              date: '22 de Março',
              category: 'Treinamento Tático',
              image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80&w=400',
            },
            {
              title: 'Sunset & Padel',
              date: '28 de Março',
              category: 'Social Event',
              image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400',
            },
          ].map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-vibrant text-[10px] font-bold uppercase tracking-widest mb-1 block">
                  {event.category}
                </span>
                <h3 className="text-lg font-bold text-prime mb-3">{event.title}</h3>
                <div className="flex items-center gap-4 text-slate-400 text-xs">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={12} />
                    Serra Padel
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
