import React from 'react';
import { APP_DATA } from '../constants';

export const Footer = () => {
  return (
    <footer className="bg-dark text-white py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-16 w-auto transition-transform hover:scale-105">
                <img 
                  src={APP_DATA.hero.logoUrl} 
                  alt="Serra Padel" 
                  className="h-full w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-white/70 text-sm max-w-sm leading-relaxed">
              O complexo de padel mais completo da Serra Catarinense. 
              Uma estrutura premium pensada para o seu esporte e lazer.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-[10px]">Navegação</h4>
            <ul className="space-y-4">
              {APP_DATA.navigation.slice(0, 5).map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-white/60 hover:text-vibrant transition-colors text-sm">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-[10px]">Contato</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li>{APP_DATA.contact.address}</li>
              <li>{APP_DATA.contact.phone}</li>
              <li>
                <a href={APP_DATA.contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-vibrant transition-colors">
                  @serrapadel
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/40 text-[10px] uppercase tracking-widest">
            © 2026 Serra Padel Lages. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-8">
            <a href={APP_DATA.contact.instagram} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-vibrant transition-colors text-[10px] uppercase tracking-widest">Instagram</a>
            <a href={`https://wa.me/${APP_DATA.contact.whatsapp}`} className="text-white/40 hover:text-vibrant transition-colors text-[10px] uppercase tracking-widest">WhatsApp</a>
            <a href={APP_DATA.contact.bookingUrl} className="text-white/40 hover:text-vibrant transition-colors text-[10px] uppercase tracking-widest">Reservar</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
