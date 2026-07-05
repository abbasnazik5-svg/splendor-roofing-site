import { LucideIcon } from "lucide-react";

export type Page = "home" | "services" | "projects" | "process" | "reviews" | "contact";

export interface ServiceDetail {
  id: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  features: string[];
  description: string;
  materials: { name: string; desc: string; lifespan: string; cost: string }[];
  faqs: { q: string; a: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "roofing" | "chimney" | "gutters" | "siding" | "repairs";
  location: string;
  duration: string;
  materials: string;
  warranty: string;
  rating: number;
  imageBefore: string;
  imageAfter: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  service: string;
  avatar: string;
}

export interface EstimateInput {
  serviceType: "roofing" | "chimney" | "gutters" | "siding" | "repairs";
  size: number; // sq ft
  materialTier: "standard" | "premium" | "ultra";
  condition: "good" | "damaged" | "emergency";
}
