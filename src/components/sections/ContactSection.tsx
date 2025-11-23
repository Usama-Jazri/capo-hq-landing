import React from 'react';
import { TypewriterText } from '../TypewriterText';
import { ContactForm } from '../ContactForm';

export function ContactSection() {
  return (
    <section className="py-20 px-4" id="contact">
      <div className="max-w-4xl mx-auto">
        <TypewriterText
          text=">> INITIALIZE_CONTACT"
          className="text-3xl font-bold mb-12 block text-center"
        />
        <div className="flex justify-center">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}