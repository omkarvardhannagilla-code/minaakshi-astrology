'use client';

import { useState } from 'react';
import BgCanvas from './components/BgCanvas';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Services from './components/Services';
import Numerology from './components/Numerology';
import TarotHistory from './components/TarotHistory';
import TarotCards from './components/TarotCards';
import Certificates from './components/Certificates';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import ChatbotUI from './components/ChatbotUI';

export default function HomePage() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <>
      <BgCanvas />
      <Nav onAuthClick={() => setAuthOpen(true)} />

      <main>
        <Hero />
        <Services />
        <Numerology />
        <TarotHistory />
        <TarotCards />
        <Certificates />
      </main>

      <Footer />

      {authOpen && <LoginModal onClose={() => setAuthOpen(false)} />}
      <ChatbotUI />
    </>
  );
}
