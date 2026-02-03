import { LucideIcon } from "lucide-react";

export interface ServiceItem {
  category: string;
  title: string;
  description: string;
  details?: {
    longDescription: string;
    features: string[];
  };
}

export interface ValueItem {
  title: string;
  subtitle: string;
}

export interface ProcessItem {
  title: string;
  description: string;
  icon?: LucideIcon;
}

export interface TestimonialItem {
  quote: string;
  author: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
