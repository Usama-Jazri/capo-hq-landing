import React from 'react';
import { TypewriterText } from '../TypewriterText';
import { ServiceCard } from '../ServiceCard';
import { services } from '../../data/services';

export function ServicesSection() {
  return (
    <section className="py-20 px-4" id="services">
      <div className="max-w-6xl mx-auto">
        <TypewriterText
          text=">> OUR_SERVICES"
          className="text-3xl font-bold mb-12 block text-center"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              Icon={service.Icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}