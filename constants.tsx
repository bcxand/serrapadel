import React from 'react';

export const APP_DATA = {
  navigation: [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Quadras', href: '#quadras' },
    { name: 'Professores', href: '#professores' },
    { name: 'Experiências', href: '#experiencias' },
    { name: 'Eventos', href: '#eventos' },
    { name: 'Galeria', href: '#galeria' },
  ],
  hero: {
    title: 'O complexo de padel mais completo da Serra Catarinense',
    subtitle: '5 quadras premium • Cafeteria • Loja • Coworking • Sala de descanso',
    ctaPrimary: 'RESERVAR QUADRA',
    ctaSecondary: 'FALAR NO WHATSAPP',
    logoUrl: 'https://i.imgur.com/SDyOBeO.png',
  },
  highlights: [
    {
      id: 1,
      title: '5 Quadras Premium',
      description: 'Piso de alta performance e iluminação LED profissional em todas as quadras.',
      icon: 'Trophy',
    },
    {
      id: 2,
      title: 'Cafeteria & Lounge',
      description: 'Espaço perfeito para o seu café pré-jogo ou relaxar após a partida.',
      icon: 'Coffee',
    },
    {
      id: 3,
      title: 'Loja Completa',
      description: 'As melhores marcas de raquetes, roupas e acessórios para padel.',
      icon: 'ShoppingBag',
    },
    {
      id: 4,
      title: 'Coworking',
      description: 'Trabalhe entre um jogo e outro com internet de alta velocidade e conforto.',
      icon: 'Briefcase',
    },
    {
      id: 6,
      title: 'Sala de Descanso',
      description: 'Ambiente climatizado para recuperar as energias entre os sets.',
      icon: 'Armchair',
    },
  ],
  courts: [
    {
      id: 'quadra-1',
      name: 'Quadra RCL',
      description: 'Nossa quadra principal com amplo recuo e iluminação de ponta.',
      image: 'https://i.imgur.com/VL26wov.jpeg',
      specs: ['Piso Profissional', 'LED 400W', 'Amplo Recuo'],
    },
    {
      id: 'quadra-2',
      name: 'Quadra KOPENHAGEN',
      description: 'Excelente para jogos rápidos e treinos técnicos.',
      image: 'https://i.imgur.com/BesL5nP.jpeg',
      specs: ['Vidro Temperado', 'Iluminação Anti-ofuscante', 'Piso Mondo'],
    },
    {
      id: 'quadra-3',
      name: 'Quadra ARTESANI',
      description: 'Conforto e performance para o seu jogo diário.',
      image: 'https://i.imgur.com/MbmLutX.jpeg',
      specs: ['Alta Tração', 'Ventilação Natural', 'Área de Descanso'],
    },
    {
      id: 'quadra-4',
      name: 'Quadra ATPLUS',
      description: 'Padrão internacional para competições e lazer.',
      image: 'https://i.imgur.com/7mgl9Yx.jpeg',
      specs: ['Piso Mondo', 'LED Premium', 'Recuo Lateral'],
    },
    {
      id: 'quadra-5',
      name: 'Quadra GRENN POWER',
      description: 'Ideal para clínicas e aulas personalizadas.',
      image: 'https://i.imgur.com/mNFp2vx.jpeg',
      specs: ['Iluminação LED', 'Piso de Alta Performance', 'Área Social'],
    },
  ],

  teachers: [
    {
      name: 'André Candido',
      role: 'Professor de Padel',
      bio: 'Especialista em técnica e tática de padel, focado na evolução do aluno.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=800&fit=crop',
      whatsapp: '554999518886',
    },
    {
      name: 'Edu Abreu',
      role: 'Professor de Padel',
      bio: 'Desenvolvimento de atletas de todos os níveis, com metodologia dinâmica.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=800&fit=crop',
      whatsapp: '49999945953',
    },
    {
      name: 'Camila',
      role: 'Professora de Padel',
      bio: 'Foco no ensino de base e aprimoramento técnico para iniciantes e intermediários.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=800&fit=crop',
      whatsapp: '48996784780',
    },
  ],
  contact: {
    address: 'Av. Juscelino Kubitscheck de Oliveira, 2700 - Restinga Sêca, Lages - SC, 88519-700',
    phone: '(49) 99901-0808',
    whatsapp: '5549999010808',
    instagram: 'https://www.instagram.com/serrapadel',
    bookingUrl: 'https://gripo.app/reservar/serra-padel-lages-sc',
    groupUrl: 'https://chat.whatsapp.com/HB2kvUzsqdpItrkQRmCpza',
    hours: 'Segunda a Quinta: 08:00–23:00 | Sexta: 08:00–20:00 | Sábado e Domingo: 09:00–19:30',
  },
};
