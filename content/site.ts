import type { SiteConfig } from "./types";

/**
 * Global site config: identity, contact, social links, and primary navigation.
 * This is the first file to edit when making the site your own.
 */
export const site: SiteConfig = {
  name: "Santiago Osorio Jurado",
  // Canonical production URL (used for Open Graph / canonical metadata).
  url: "https://santiagoosoriojurado.vercel.app",
  title: "Biomedical engineer. Computational modeling of brain stimulation.",
  email: "santiagojurado15@hotmail.com",

  description:
    "Biomedical engineer who builds MRI-derived head models of the electric fields that brain stimulation delivers.",

  portrait: {
    src: "/images/portrait-neuromodulation-2026.jpg",
    alt: "Santiago Osorio Jurado beside his poster on anisotropic conductivity modeling for tDCS in Parkinson's disease at the 2026 NYC Neuromodulation Conference.",
    width: 1600,
    height: 1333,
  },

  socials: [
    { label: "GitHub", href: "https://github.com/santioso-hue", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/santiago-osorio-302552220/",
      icon: "linkedin",
    },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=fClZOJ4AAAAJ",
      icon: "scholar",
    },
  ],

  nav: [
    { label: "Research", href: "/#research", onPhone: true },
    { label: "Publications", href: "/#publications", onPhone: true },
    { label: "Education", href: "/#education" },
    { label: "Experience", href: "/#experience" },
  ],

  cvHref: "/Santiago-Osorio-Jurado-CV-2026-11.pdf",
};
