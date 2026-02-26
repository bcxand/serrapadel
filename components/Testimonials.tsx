import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Ricardo Almeida',
      role: 'Empresário',
      text: 'A melhor estrutura de Lages. As quadras climatizadas fazem toda a diferença no inverno da Serra.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
    },
    {
      name: 'Juliana Mendes',
      role: 'Médica',
      text: 'O espaço kids é maravilhoso. Consigo jogar tranquila sabendo que meus filhos estão se divertindo com segurança.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
    },
    {
      name: 'André Santos',
      role: 'Jogador Intermediário',
      text: 'Os professores são de altíssimo nível. Minha evolução no jogo foi nítida em poucos meses de Prime.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-vibrant font-bold tracking-[0.2em] text-[10px] uppercase mb-3 block"
          >
            Depoimentos
          </motion.span>
          <h2 className="text-h2 text-prime leading-tight">O que dizem nossos <br /><span className="text-vibrant italic">membros.</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Ricardo Almeida',
              role: 'Empresário',
              text: 'A melhor estrutura de Lages. O ambiente é muito acolhedor e as quadras são excelentes.',
              image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
            },
            {
              name: 'Juliana Mendes',
              role: 'Médica',
              text: 'O espaço kids é ótimo. Consigo jogar tranquila sabendo que meus filhos estão se divertindo com segurança.',
              image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
            },
            {
              name: 'André Santos',
              role: 'Jogador Intermediário',
              text: 'Os professores são muito bons. Minha evolução no jogo foi nítida em poucos meses de Serra Padel.',
              image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
            },
          ].map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote className="text-vibrant/10 absolute top-8 right-8" size={40} />
              <p className="text-slate-600 mb-8 relative z-10 italic text-sm leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-prime font-bold text-sm">{t.name}</h4>
                  <p className="text-vibrant text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
