
import { NavItem, Product } from "./types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#/" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#about" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "Aircraft Warning Lights",
    description: "High-intensity obstruction lights for aviation safety on tall structures.",
    category: "Safety",
    image: "https://images.unsplash.com/photo-1477039181047-efb435b78e87?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p2",
    title: "Environmental Chambers",
    description: "Precision climatic test chambers for simulating temperature and humidity conditions.",
    category: "Testing",
    image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p3",
    title: "Smart Grid Testing",
    description: "Advanced solutions for validating smart grid infrastructure and components.",
    category: "Energy",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p4",
    title: "PV & Energy Storage",
    description: "Comprehensive test systems for photovoltaic panels and energy storage units.",
    category: "Energy",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p5",
    title: "Battery Test Solutions",
    description: "Reliable testing equipment for battery cell, module, and pack performance.",
    category: "Energy",
    image: "https://images.unsplash.com/photo-1619641156823-48a3335823a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p6",
    title: "Fuel Cell Test Systems",
    description: "Evaluation systems for fuel cell durability and efficiency.",
    category: "Energy",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p7",
    title: "Electrical Safety Analyzer",
    description: "Ensuring compliance with electrical safety standards for medical and industrial devices.",
    category: "Analysis",
    image: "https://images.unsplash.com/photo-1581092940431-4a3c17d8edb0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "p8",
    title: "Electrical Power Analyzer",
    description: "High-precision power analysis for energy efficiency and power quality.",
    category: "Analysis",
    image: "https://images.unsplash.com/photo-1580983218765-f663bec07b37?auto=format&fit=crop&w=800&q=80"
  }
];

export const COMPANY_INFO = {
  name: "Probetek Engineering",
  email: "info@probetek.ae",
  phone: "+971 4 123 4567",
  address: "Dubai Silicon Oasis, Dubai, UAE",
  aboutShort: "Probetek Engineering specializes in delivering advanced academic and industrial research equipment that empowers innovation and drives results.",
  mission: "To provide professional products, expert services, and cutting-edge solutions that help you achieve excellence."
};
