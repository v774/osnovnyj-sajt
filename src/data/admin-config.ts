/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  SITE ADMIN CONFIG — single source of truth
 *  Edit this file to update all content, projects, settings, and theme.
 * ═══════════════════════════════════════════════════════════════════════════
 */

import heroShape from "@/assets/hero-shape.png";
import portrait from "@/assets/portrait.jpg";

// ─── Types ───────────────────────────────────────────────────────────────────

export type Category = {
  id: string;
  slug: string;
  num: string;
  label: string;
  title: string;
  description: string;
  cover_url: string | null;
  order_index: number;
  visible: boolean;
};

export type Project = {
  id: string;
  category_slug: string;
  title: string;
  description: string;
  poster_url: string | null;
  video_url: string | null;
  tags: string[];
  software: string[];
  format: string;
  delivery: string;
  aspect_ratio: string;
  width: number | null;
  height: number | null;
  order_index: number;
  visible: boolean;
};

export type IconName =
  | "sparkles"
  | "box"
  | "monitor-smartphone"
  | "send"
  | "compass"
  | "lightbulb"
  | "wand2"
  | "package";

export type NavLink = { label: string; href: string };

export type ServiceItem = { icon: IconName; title: string; description: string };

export type ProcessStep = { icon: IconName; title: string; description: string };

export type Testimonial = { quote: string; name: string; role: string };

export type FaqItem = { question: string; answer: string };

export type StatItem = { icon: IconName; value: string; label: string };

export type SocialLink = {
  platform: "instagram" | "dribbble" | "behance" | "email";
  label: string;
  href: string;
};

export type SiteTheme = {
  fontHeading: string;
  fontBody: string;
  colorPrimary: string;
  colorBackground: string;
  colorAccent: string;
  defaultMode: "light" | "dark";
};

export type SiteContent = {
  meta: {
    siteName: string;
    title: string;
    description: string;
    copyright: string;
  };
  theme: SiteTheme;
  branding: {
    initials: string;
    name: string;
    tagline: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    showreelUrl: string | null;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  assets: {
    heroShape: string;
    portrait: string;
    portraitAlt: string;
  };
  navigation: NavLink[];
  marquee: string[];
  trustedBy: {
    label: string;
    brands: string[];
  };
  workSection: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    items: ServiceItem[];
  };
  processSection: {
    eyebrow: string;
    title: string;
    steps: ProcessStep[];
  };
  testimonialsSection: {
    eyebrow: string;
    title: string;
    items: Testimonial[];
  };
  aboutSection: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    cta: string;
    stats: StatItem[];
  };
  faqSection: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    description: string;
    email: string;
    instagram: string;
    projectTypes: string[];
    submitLabel: string;
    successTitle: string;
    successMessage: string;
  };
  footer: {
    social: SocialLink[];
  };
  categories: Category[];
  projects: Project[];
};

// ─── Content ─────────────────────────────────────────────────────────────────

export const siteContent: SiteContent = {
  meta: {
    siteName: "Val Lavryk",
    title: "Val Lavryk — Motion Designer",
    description:
      "Val Lavryk is a motion designer crafting bold animations and visual stories for global brands.",
    copyright: "© 2026 Val Lavryk. All rights reserved.",
  },

  theme: {
    fontHeading: "Space Grotesk",
    fontBody: "Inter",
    colorPrimary: "#a855f7",
    colorBackground: "#09090b",
    colorAccent: "#6366f1",
    defaultMode: "dark",
  },

  branding: {
    initials: "VL",
    name: "VALENTYN LAVRYK",
    tagline: "MOTION DESIGNER",
  },

  hero: {
    eyebrow: "MOTION DESIGNER",
    title: "I design motion that moves brands forward.",
    subtitle:
      "High-quality motion design and animation that communicate, connect and inspire.",
    showreelUrl: null,
    ctaPrimary: "PLAY SHOWREEL",
    ctaSecondary: "VIEW WORK",
  },

  assets: {
    heroShape,
    portrait,
    portraitAlt: "Val Lavryk",
  },

  navigation: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],

  marquee: [
    "KINETIC TYPOGRAPHY",
    "VISUAL BRANDING",
    "MOTION SYSTEMS",
    "LOTTIE",
    "2D LOGO ANIMATION",
    "PRODUCT REVEALS",
    "SOCIAL MOTION",
    "UI IN MOTION",
  ],

  trustedBy: {
    label: "TRUSTED BY",
    brands: ["Google", "Nike", "Adobe", "Samsung", "Uber", "Coca-Cola"],
  },

  workSection: {
    eyebrow: "SELECTED WORK",
    title: "Motion that",
    titleHighlight: "moves brands.",
  },

  servicesSection: {
    eyebrow: "WHAT I DO",
    title: "Services",
    items: [
      {
        icon: "sparkles",
        title: "Logo Animation",
        description: "Bringing logos to life with meaning and motion.",
      },
      {
        icon: "box",
        title: "Product Animation",
        description: "Highlighting products with engaging visuals.",
      },
      {
        icon: "monitor-smartphone",
        title: "UI / UX Motion",
        description: "Creating smooth and intuitive digital experiences.",
      },
      {
        icon: "send",
        title: "Social Media Motion",
        description: "Short, engaging animations for social platforms.",
      },
    ],
  },

  processSection: {
    eyebrow: "MY PROCESS",
    title: "How we work together",
    steps: [
      {
        icon: "compass",
        title: "Discover",
        description: "We learn about your goals, audience and project scope.",
      },
      {
        icon: "lightbulb",
        title: "Concept",
        description: "We create concepts and styleframes for direction.",
      },
      {
        icon: "wand2",
        title: "Animate",
        description: "We bring the concept to life with smooth animation.",
      },
      {
        icon: "package",
        title: "Deliver",
        description: "We deliver final files in all required formats.",
      },
    ],
  },

  testimonialsSection: {
    eyebrow: "TESTIMONIALS",
    title: "Clients say",
    items: [
      {
        quote: "Amazing experience from start to finish. The final animation was perfect.",
        name: "James Carter",
        role: "Marketing Director, Nike",
      },
      {
        quote: "Fast, professional and super creative. Highly recommend working with Val.",
        name: "Sophia Moore",
        role: "Brand Manager, Samsung",
      },
      {
        quote: "The motion quality is outstanding. Our brand got so much more engagement.",
        name: "Daniel Lewis",
        role: "COO, Flow",
      },
    ],
  },

  aboutSection: {
    eyebrow: "ABOUT ME",
    heading: "I'm Val, a Motion Designer based in Europe.",
    paragraphs: [
      "With 5+ years of experience, I help brands communicate through powerful motion and meaningful design.",
      "I focus on clean, modern and purposeful animation that makes an impact.",
    ],
    cta: "LET'S WORK TOGETHER",
    stats: [
      { icon: "sparkles", value: "5+", label: "Years of experience" },
      { icon: "box", value: "120+", label: "Projects completed" },
      { icon: "send", value: "40+", label: "Happy clients" },
    ],
  },

  faqSection: {
    eyebrow: "FAQ",
    title: "Frequently asked questions.",
    items: [
      {
        question: "What is your typical process?",
        answer:
          "We start with discovery, move into concept and styleframes, then animate and deliver polished files across every format you need.",
      },
      {
        question: "How long does a project take?",
        answer:
          "Most projects run 2 to 6 weeks depending on scope and complexity. Rush timelines are possible.",
      },
      {
        question: "What do you need to get started?",
        answer:
          "A short brief with your goals, references, brand assets, and any existing footage or designs.",
      },
      {
        question: "Do you offer revisions?",
        answer:
          "Yes — two rounds of revisions are included in every project, with additional rounds available if needed.",
      },
    ],
  },

  contactSection: {
    eyebrow: "CONTACT",
    title: "Let's bring your ideas to life through motion.",
    description: "Tell me a bit about your project. I usually reply within one business day.",
    email: "valikpro35@gmai.com",
    instagram: "instagram.com/valentyn.motion/",
    projectTypes: [
      "Logo Animation",
      "Product Animation",
      "UI / UX Motion",
      "Social Media Motion",
      "Other",
    ],
    submitLabel: "SEND MESSAGE",
    successTitle: "Message sent",
    successMessage: "Thanks — I'll get back to you shortly.",
  },

  footer: {
    social: [
      { platform: "instagram", label: "Instagram", href: "https://instagram.com/vallavryk" },
      { platform: "behance", label: "Behance", href: "https://behance.net" },
      { platform: "email", label: "Email", href: "mailto:hello@vallavryk.com" },
    ],
  },

  categories: [
    {
      id: "cat-logo",
      slug: "logo",
      num: "01",
      label: "IDENTITY IN MOTION",
      title: "Logo Animation",
      description: "Logo animations designed to make every brand instantly recognizable.",
      cover_url:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=800&fit=crop",
      order_index: 1,
      visible: true,
    },
    {
      id: "cat-icons",
      slug: "icons",
      num: "02",
      label: "UI IN MOTION",
      title: "Animated Icons",
      description: "Animated icons that make digital products feel more engaging.",
      cover_url:
        "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&h=800&fit=crop",
      order_index: 2,
      visible: true,
    },
    {
      id: "cat-lottie",
      slug: "lottie",
      num: "03",
      label: "INTERACTIVE UI",
      title: "Lottie & Web Icons",
      description: "Lottie animations optimized for web and apps.",
      cover_url:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=800&fit=crop",
      order_index: 3,
      visible: true,
    },
    {
      id: "cat-posters",
      slug: "posters",
      num: "04",
      label: "VISUAL ART",
      title: "Animated Posters",
      description: "Motion posters designed to capture attention instantly.",
      cover_url:
        "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1200&h=800&fit=crop",
      order_index: 4,
      visible: true,
    },
  ],

  projects: [
    {
      id: "proj-aura",
      category_slug: "logo",
      title: "Aura Brand Identity",
      description: "Logo animation for Aura — elegant reveals with kinetic typography.",
      poster_url:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["Logo Animation", "Brand Identity"],
      software: ["After Effects", "Illustrator"],
      format: "1920×1080 · 30FPS",
      delivery: "MP4, ProRes, Lottie",
      aspect_ratio: "16/9",
      width: null,
      height: null,
      order_index: 1,
      visible: true,
    },
    {
      id: "proj-nike",
      category_slug: "logo",
      title: "Nike Air Max",
      description: "Campaign animation showcasing the Air Max silhouette in motion.",
      poster_url:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["Campaign", "Logo Animation"],
      software: ["After Effects", "Cinema 4D"],
      format: "1920×1080 · 30FPS",
      delivery: "MP4, ProRes",
      aspect_ratio: "16/9",
      width: null,
      height: null,
      order_index: 2,
      visible: true,
    },
    {
      id: "proj-monzo",
      category_slug: "logo",
      title: "Monzo",
      description: "Brand animation exploring playful motion for fintech identity.",
      poster_url:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["Brand Animation"],
      software: ["After Effects"],
      format: "1920×1080 · 30FPS",
      delivery: "MP4",
      aspect_ratio: "16/9",
      width: null,
      height: null,
      order_index: 3,
      visible: true,
    },
    {
      id: "proj-sound",
      category_slug: "icons",
      title: "Sound in Motion",
      description: "Product animation highlighting wireless earbuds with fluid motion.",
      poster_url:
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["Product Animation"],
      software: ["After Effects", "Cinema 4D"],
      format: "1920×1080 · 30FPS",
      delivery: "MP4, ProRes",
      aspect_ratio: "16/9",
      width: null,
      height: null,
      order_index: 1,
      visible: true,
    },
    {
      id: "proj-pay",
      category_slug: "icons",
      title: "Pay App",
      description:
        "UI/UX motion for a mobile payment app — smooth transitions and micro-interactions.",
      poster_url:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["UI / UX Motion"],
      software: ["After Effects", "Figma"],
      format: "1080×1920 · 30FPS",
      delivery: "MP4, Lottie",
      aspect_ratio: "9/16",
      width: null,
      height: null,
      order_index: 2,
      visible: true,
    },
    {
      id: "proj-fluid",
      category_slug: "icons",
      title: "Fluid App",
      description: "Intuitive UI motion system for a productivity app.",
      poster_url:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["UI / UX Motion"],
      software: ["After Effects"],
      format: "1920×1080 · 30FPS",
      delivery: "MP4",
      aspect_ratio: "16/9",
      width: null,
      height: null,
      order_index: 3,
      visible: true,
    },
    {
      id: "proj-flow",
      category_slug: "lottie",
      title: "Flow 2024",
      description: "Event opener with bold kinetic typography and abstract shapes.",
      poster_url:
        "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["Event Opener"],
      software: ["After Effects", "Cinema 4D"],
      format: "3840×2160 · 30FPS",
      delivery: "MP4, ProRes",
      aspect_ratio: "16/9",
      width: null,
      height: null,
      order_index: 1,
      visible: true,
    },
    {
      id: "proj-shift",
      category_slug: "lottie",
      title: "Shift 2024",
      description: "Conference opener with layered 3D elements and brand colors.",
      poster_url:
        "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["Event Opener"],
      software: ["After Effects", "Cinema 4D"],
      format: "1920×1080 · 30FPS",
      delivery: "MP4",
      aspect_ratio: "16/9",
      width: null,
      height: null,
      order_index: 2,
      visible: true,
    },
    {
      id: "proj-cloud9",
      category_slug: "lottie",
      title: "Cloud9",
      description: "Lottie animation pack for web onboarding flows.",
      poster_url:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["Lottie", "Web Icons"],
      software: ["After Effects", "Bodymovin"],
      format: "SVG · Lottie JSON",
      delivery: "Lottie JSON, GIF",
      aspect_ratio: "1/1",
      width: null,
      height: null,
      order_index: 3,
      visible: true,
    },
    {
      id: "proj-wave",
      category_slug: "posters",
      title: "Digital Wave",
      description: "Social media motion with 3D spheres and gradient lighting.",
      poster_url:
        "https://images.unsplash.com/photo-1614854262311-8c0b5f2a0a0a?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["Social Media Motion"],
      software: ["After Effects", "Cinema 4D"],
      format: "1080×1080 · 30FPS",
      delivery: "MP4",
      aspect_ratio: "1/1",
      width: null,
      height: null,
      order_index: 1,
      visible: true,
    },
    {
      id: "proj-cloud9-poster",
      category_slug: "posters",
      title: "Cloud9 Poster",
      description: "Animated poster series for brand launch campaign.",
      poster_url:
        "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&h=600&fit=crop",
      video_url: null,
      tags: ["Animated Poster"],
      software: ["After Effects", "Photoshop"],
      format: "1080×1350 · 30FPS",
      delivery: "MP4",
      aspect_ratio: "4/5",
      width: null,
      height: null,
      order_index: 2,
      visible: true,
    },
  ],
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function getVisibleCategories(): Category[] {
  return [...siteContent.categories]
    .filter((c) => c.visible)
    .sort((a, b) => a.order_index - b.order_index);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return siteContent.categories.find((c) => c.slug === slug && c.visible);
}

export function getProjectsByCategory(categorySlug?: string): Project[] {
  let list = siteContent.projects.filter((p) => p.visible);
  if (categorySlug) list = list.filter((p) => p.category_slug === categorySlug);
  return list.sort((a, b) => a.order_index - b.order_index);
}

export function countProjectsInCategory(slug: string): number {
  return getProjectsByCategory(slug).length;
}

/** Apply theme fonts from admin-config to the document root. */
export function applySiteTheme(theme: SiteTheme = siteContent.theme): void {
  const root = document.documentElement;
  root.style.setProperty("--font-heading", `"${theme.fontHeading}", "Inter", sans-serif`);
  root.style.setProperty("--font-body", `"${theme.fontBody}", ui-sans-serif, system-ui, sans-serif`);
}
