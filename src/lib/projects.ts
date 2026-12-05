import type { ComponentType } from "react";
import {
  FileText,
  MapPin,
  Users,
  Rocket,
  Sparkles,
  Utensils,
  Heart,
  ShoppingCart,
  CalendarCheck,
} from "lucide-react";

// Shared catalog for the portfolio, contact section and metadata.

type IconType = ComponentType<{ size?: number | string; className?: string }>;

export type ProjectCategory = "product" | "platform" | "client";

export interface Project {
  name: string;
  tagline: string;
  url: string;
  host: string;
  description: string;
  tags: string[];
  category: ProjectCategory;
  icon: IconType;
  accent: string;
  status: "Live" | "Archived";
  featured?: boolean;
  screenshot: string;
  access?: "sign-in";
}

export const categoryLabels: Record<ProjectCategory | "all", string> = {
  all: "All Work",
  product: "SaaS Products",
  platform: "Platforms & Dashboards",
  client: "Client Websites",
};

export const projects: Project[] = [
  {
    name: "KalaDori Textile",
    tagline: "Handwoven textiles storefront",
    url: "https://kaladori.empireevent.org/",
    host: "kaladori.empireevent.org",
    description: "A storefront for an Indian textile label, presenting handwoven sarees, kurtis and scarves through a collection-led catalog.",
    tags: ["E-commerce", "Textiles", "Product Catalog"],
    category: "client",
    icon: ShoppingCart,
    accent: "#b35c4c",
    status: "Live",
    screenshot: "kaladori",
  },
  {
    name: "Site ERP",
    tagline: "Construction management from office to site",
    url: "https://construction-erp-soft.web.app/login/",
    host: "construction-erp-soft.web.app",
    description: "A construction workspace that connects daily progress reports, labour attendance, drawings, materials and client billing. Site teams can work offline and sync when their connection is back.",
    tags: ["Construction ERP", "Offline PWA", "Firebase Hosting"],
    category: "platform",
    icon: CalendarCheck,
    accent: "#a96d00",
    status: "Live",
    screenshot: "site-erp",
    access: "sign-in",
  },
  {
    name: "Shrinath Billing",
    tagline: "GST invoices, inventory and collections",
    url: "https://billingsoft.web.app/",
    host: "billingsoft.web.app",
    description: "A billing workspace that brings quotations, GST bills, payments, stock and expenses into one dashboard, with guided setup for new businesses.",
    tags: ["GST Billing", "Inventory", "Firebase Hosting"],
    category: "platform",
    icon: FileText,
    accent: "#5240df",
    status: "Live",
    screenshot: "billing",
    access: "sign-in",
  },
  {
    name: "Jay Ambe Traders",
    tagline: "Operations software for a scrap trader",
    url: "https://jay-ambe-scrap.web.app/",
    host: "jay-ambe-scrap.web.app",
    description: "Tracks scrap purchases, sales invoices, stock by material and outstanding balances, with vouchers and reporting in one workspace.",
    tags: ["Inventory", "Vouchers", "Firebase Hosting"],
    category: "platform",
    icon: FileText,
    accent: "#8e283e",
    status: "Live",
    screenshot: "jay-ambe",
    access: "sign-in",
  },
  {
    name: "FurniCraft",
    tagline: "Workshop orders from site visit to delivery",
    url: "https://furniture-webs.web.app/",
    host: "furniture-webs.web.app",
    description: "A furniture workshop dashboard for orders, site visits, worker assignments, production progress, deliveries and collections, with English and Hinglish options.",
    tags: ["Workshop Management", "Order Tracking", "Firebase Hosting"],
    category: "platform",
    icon: CalendarCheck,
    accent: "#8d542c",
    status: "Live",
    screenshot: "furnicraft",
    access: "sign-in",
  },
  {
    name: "Khemka Auto Spares",
    tagline: "Two-wheeler parts catalog",
    url: "https://twowheeler-11.web.app/",
    host: "twowheeler-11.web.app",
    description: "A storefront for two-wheeler spares, from brake pads and chain kits to tyres and batteries, with parts organized around major vehicle brands.",
    tags: ["Automotive", "Product Catalog", "Firebase Hosting"],
    category: "client",
    icon: ShoppingCart,
    accent: "#305aa2",
    status: "Live",
    screenshot: "two-wheeler",
  },
  {
    name: "Giri Cement Agency",
    tagline: "Building materials catalog and daily cement rates",
    url: "https://hardware-store-brighton.web.app/",
    host: "hardware-store-brighton.web.app",
    description: "A hardware storefront for paints, cement, steel and supplies, with product categories, daily cement rates and a WhatsApp inquiry path.",
    tags: ["Retail", "Daily Rates", "Firebase Hosting"],
    category: "client",
    icon: ShoppingCart,
    accent: "#b55815",
    status: "Live",
    screenshot: "hardware",
  },
  {
    name: "Shree Rajadhiraj Car Bazar",
    tagline: "Used-car discovery and test-drive inquiries",
    url: "https://cardealer-11.web.app/",
    host: "cardealer-11.web.app",
    description: "A dealership website for browsing used cars by brand, budget and body type, with inventory details and a direct inquiry path for test drives.",
    tags: ["Automotive", "Inventory Search", "Firebase Hosting"],
    category: "client",
    icon: MapPin,
    accent: "#af263d",
    status: "Live",
    screenshot: "car-dealer",
  },

  {
    name: "FlexyPdf",
    tagline: "140+ free online PDF, image & developer tools",
    url: "https://flexypdf.com",
    host: "flexypdf.com",
    description:
      "A privacy-first toolbox of 140+ browser-based utilities — PDF editing, conversion, merging and compression, image tools with AI upscaling, code formatters, SEO helpers and calculators. Files are processed locally in the browser, with no uploads and no account required.",
    tags: ["Next.js", "Client-side Processing", "SEO", "140+ Tools"],
    category: "product",
    icon: FileText,
    accent: "#4338ca",
    status: "Live",
    screenshot: "flexypdf",
    featured: true,
  },

  {
    name: "WeekendCart",
    tagline: "Home appliances, kitchen & home essentials online",
    url: "https://weekendcart.com",
    host: "weekendcart.com",
    description:
      "A full e-commerce store for home appliances, kitchen and home essentials — product catalogue, cart and checkout with UPI, PayU and cash on delivery, order tracking, returns and refunds, invoices and an admin console running the whole operation.",
    tags: ["E-commerce", "Payments", "Admin Console"],
    category: "product",
    icon: ShoppingCart,
    accent: "#0e7466",
    status: "Archived",
    screenshot: "weekendcart",
  },

  // ---------- Platforms & dashboards ----------
  {
    name: "Leadpin",
    tagline: "Local business leads from Google Places",
    url: "https://map.flexypdf.com",
    host: "map.flexypdf.com",
    description:
      "A lead-generation platform that sources local business leads from Google Places, with search and filtering, lead export, team assignment and a two-tier admin/rep access model for sales teams.",
    tags: ["Google Places API", "Lead Gen", "Sales Teams"],
    category: "platform",
    icon: MapPin,
    accent: "#0369a1",
    status: "Live",
    screenshot: "leadpin",
    access: "sign-in",
  },
  {
    name: "Recruitment Suite",
    tagline: "Hiring & staffing platform with admin console",
    url: "https://recruitment.flexypdf.com",
    host: "recruitment.flexypdf.com",
    description:
      "A complete recruitment-agency platform — permanent hiring, 48-hour contract staffing, executive search and RPO — with a candidate network front-end and a separate admin console for managing the full hiring pipeline.",
    tags: ["HR Tech", "Admin Console", "Multi-tenant"],
    category: "platform",
    icon: Users,
    accent: "#1d4ed8",
    status: "Live",
    screenshot: "recruitment",
    featured: true,
  },
  {
    name: "Upward",
    tagline: "Career acceleration for tech professionals",
    url: "https://upward.flexypdf.com",
    host: "upward.flexypdf.com",
    description:
      "A career-coaching platform for ambitious tech professionals — resume and LinkedIn rewrites, 1-on-1 coaching, mock interviews and a structured 12-week placement process aimed at landing a signed offer in 2–4 months.",
    tags: ["Coaching", "Landing Page", "Conversion"],
    category: "platform",
    icon: Rocket,
    accent: "#be123c",
    status: "Live",
    screenshot: "upward",
    featured: true,
  },

  {
    name: "EventErp",
    tagline: "Quotations, invoices & operations for event planners",
    url: "https://event.flexypdf.com",
    host: "event.flexypdf.com",
    description:
      "An event-management ERP built for a working planning studio — client quotations, invoices and end-to-end event management in one place. It is the custom back-office behind the Empire Event studio's day-to-day operations.",
    tags: ["ERP", "Invoicing", "Operations"],
    category: "platform",
    icon: CalendarCheck,
    accent: "#7c3aed",
    status: "Live",
    screenshot: "eventerp",
    access: "sign-in",
  },

  // ---------- Client websites ----------

  {
    name: "Empire Event",
    tagline: "Wedding & event planners — Surat, Gujarat",
    url: "https://empireevent.org",
    host: "empireevent.org",
    description:
      "Full digital presence for a real event-management studio: destination weddings across 40+ locations, corporate productions and milestone celebrations — backed by a custom event-ERP and API I built for their operations.",
    tags: ["Client Work", "Custom ERP", "Event API"],
    category: "client",
    icon: Sparkles,
    accent: "#a21caf",
    status: "Live",
    screenshot: "empire-event",
  },
  {
    name: "Martin's Tavern",
    tagline: "Historic Georgetown restaurant — est. 1933",
    url: "https://martinstavern.flexypdf.com",
    host: "martinstavern.flexypdf.com",
    description:
      "A website build for Washington D.C.'s oldest family-owned restaurant — Resy reservations, full digital menus, a historical timeline (including JFK's proposal in Booth 3), private events and gallery.",
    tags: ["Restaurant", "Reservations", "Website Build"],
    category: "client",
    icon: Utensils,
    accent: "#92400e",
    status: "Live",
    screenshot: "martins-tavern",
  },
  {
    name: "Nassif 50th Anniversary",
    tagline: "Celebrating 50 years · 1976–2026",
    url: "https://anniversary.flexypdf.com",
    host: "anniversary.flexypdf.com",
    description:
      "A commemorative microsite marking 50 years of Wally Nassif Electrical Contracting — brand storytelling, milestone history and service highlights for the company's golden anniversary.",
    tags: ["Microsite", "Branding", "Storytelling"],
    category: "client",
    icon: Heart,
    accent: "#b91c1c",
    status: "Archived",
    screenshot: "nassif",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const gridProjects = projects.filter((p) => !p.featured);

export const projectStats = {
  total: projects.length,
  live: projects.filter((p) => p.status === "Live").length,
  products: projects.filter((p) => p.category === "product").length,
  platforms: projects.filter((p) => p.category === "platform").length,
  clients: projects.filter((p) => p.category === "client").length,
};

// "FlexyPdf, Recruitment Suite and Upward"
function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

// Prose helpers so no section hardcodes a count or a project name — both
// follow the data above.
export const projectCountLabel = `${projects.length}+`;
export const flagshipNames = joinNames(featuredProjects.map((p) => p.name));

