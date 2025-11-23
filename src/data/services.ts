import { Bot, MessageSquare, Phone, Database, Zap, Globe } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Service {
  Icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    Icon: Bot,
    title: "Lead Generation Systems",
    description: "Advanced AI algorithms to identify and capture high-quality leads with precision targeting and automated nurturing sequences."
  },
  {
    Icon: MessageSquare,
    title: "24/7 AI Support Solutions",
    description: "Intelligent chatbots and virtual assistants providing round-the-clock customer support with human-like interaction capabilities."
  },
  {
    Icon: Phone,
    title: "Voice Caller Systems",
    description: "Advanced AI voice calling solutions for automated outreach, appointment scheduling, and customer engagement with natural language processing."
  },
  {
    Icon: Database,
    title: "CRM Integration Services",
    description: "Seamless integration of AI systems with your existing CRM platforms for enhanced customer relationship management."
  },
  {
    Icon: Zap,
    title: "Content Generation Tools",
    description: "AI-powered content creation systems generating engaging, SEO-optimized content across multiple platforms and formats."
  },
  {
    Icon: Globe,
    title: "AI-Powered Websites",
    description: "Custom-built, intelligent websites with dynamic content generation, personalized user experiences, and advanced analytics integration."
  }
];