import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  Icon: LucideIcon;
}

export function ServiceCard({ title, description, Icon }: ServiceCardProps) {
  return (
    <div className="border border-green-500 bg-black/20 p-6 rounded-lg interactive-hover">
      <Icon className="w-12 h-12 text-green-500 mb-4" />
      <h3 className="text-xl font-mono text-green-500 mb-2">
        {title}
      </h3>
      <p className="font-mono text-green-400/80 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}