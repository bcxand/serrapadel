import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Instagram } from 'lucide-react';
import { APP_DATA } from '../constants';

export const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-offwhite">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 text-prime mb-6">
              Pronto para jogar no <span className="text-vibrant">Serra Padel?</span>
            </h2>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-prime/10 flex items-center justify-center text-prime shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-prime font-bold text-sm">Endereço</h4>
                  <p className="text-prime/60 text-xs">{APP_DATA.contact.address}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-prime/10 flex items-center justify-center text-prime shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-prime font-bold text-sm">Telefone / WhatsApp</h4>
                  <p className="text-prime/60 text-xs">{APP_DATA.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-prime/10 flex items-center justify-center text-prime shrink-0">
                  <Instagram size={20} />
                </div>
                <div>
                  <h4 className="text-prime font-bold text-sm">Siga-nos</h4>
                  <a 
                    href={APP_DATA.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-prime/60 text-xs hover:text-vibrant transition-colors"
                  >
                    @serrapadel
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-prime/5 border border-prime/10">
              <h4 className="text-prime font-bold text-sm mb-2">Horário de Funcionamento</h4>
              <div className="text-prime/70 text-xs leading-relaxed space-y-1">
                {APP_DATA.contact.hours.split('|').map((line, i) => (
                  <p key={i}>{line.trim()}</p>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-full min-h-[400px] rounded-3xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3530.1927537794345!2d-50.32263632453033!3d-27.773034376145027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94e023b638634735%3A0xa13efc98b02b4598!2sSerra%20Padel!5e0!3m2!1spt-BR!2sbr!4v1772128674853!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
