import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { APP_DATA } from '../constants';
import { cn } from '../lib/utils';

export const Highlights = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-5">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-vibrant font-bold tracking-[0.2em] text-[10px] uppercase mb-4 block"
            >
              Infraestrutura Completa
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-h2 text-prime leading-tight mb-6"
            >
              Onde cada detalhe <br />
              <span className="text-vibrant italic">foi pensado em você.</span>
            </motion.h2>
            <p className="text-slate-500 text-sm leading-relaxed max-w-md">
              Não somos apenas quadras de padel. Somos um hub de convivência, esporte e lazer projetado para oferecer a melhor experiência da Serra.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8">
              <div className="bg-prime p-8 rounded-[2.5rem] text-white shadow-2xl">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                  <Icons.Trophy size={24} className="text-vibrant" />
                </div>
                <h3 className="text-xl font-black mb-2 text-white drop-shadow-sm">5 Quadras</h3>
                <p className="text-white text-xs leading-relaxed font-medium">Padrão internacional com iluminação LED de última geração.</p>
              </div>
              <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-vibrant/10 flex items-center justify-center mb-6">
                  <Icons.Coffee size={24} className="text-vibrant" />
                </div>
                <h3 className="text-xl font-bold text-prime mb-2">Cafeteria</h3>
                <p className="text-slate-500 text-xs leading-relaxed">O melhor café e snacks para o seu pré e pós-jogo.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-vibrant/10 flex items-center justify-center mb-6">
                  <Icons.ShoppingBag size={24} className="text-vibrant" />
                </div>
                <h3 className="text-xl font-bold text-prime mb-2">Pro Shop</h3>
                <p className="text-slate-500 text-xs leading-relaxed">Equipamentos das melhores marcas mundiais.</p>
              </div>
              <div className="bg-vibrant p-8 rounded-[2.5rem] text-white shadow-xl">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                  <Icons.Briefcase size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-black mb-2 drop-shadow-sm">Coworking</h3>
                <p className="text-white text-xs leading-relaxed font-medium">Trabalhe com conforto entre uma partida e outra.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: 'Car', title: 'Estacionamento', desc: 'Seguro e privativo para todos os nossos clientes.' },
            { icon: 'Baby', title: 'Espaço Kids', desc: 'Diversão monitorada para seus filhos enquanto você joga.' },
            { icon: 'Sofa', title: 'Sala de Descanso', desc: 'Ambiente climatizado para relaxar e socializar.' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-6 p-8 rounded-3xl bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-slate-100"
            >
              <div className="shrink-0 w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-vibrant">
                {React.createElement(Icons[item.icon as keyof typeof Icons] as React.FC<{size: number}>, { size: 20 })}
              </div>
              <div>
                <h4 className="font-bold text-prime mb-1">{item.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
