import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { About } from './components/About';
import { Courts } from './components/Courts';
import { Teachers } from './components/Teachers';
import { Experience } from './components/Experience';
import { WhatsAppGroup } from './components/WhatsAppGroup';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-offwhite selection:bg-vibrant selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Highlights />
        <About />
        <Courts />
        <Teachers />
        <Experience />
        <WhatsAppGroup />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
