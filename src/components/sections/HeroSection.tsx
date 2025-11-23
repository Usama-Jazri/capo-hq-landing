import React from 'react';
import { TypewriterText } from '../TypewriterText';

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <TypewriterText
          text=">> CAPO_HQ"
          className="text-4xl md:text-6xl font-bold mb-6 block"
        />
        <TypewriterText
          text="Revolutionizing business operations through advanced AI automation systems"
          className="text-xl md:text-2xl mb-8 block"
          delay={50}
        />
        <a
          href="#contact"
          className="primary-button"
        >
          INITIALIZE_CONSULTATION.exe
        </a>
      </div>
    </section>
  );
}