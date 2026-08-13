// ─────────────────────────────────────────────────────────────
// Edit everything in this file to make the site yours.
// Nothing else needs to change for basic customization.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Alex Rivera",
  role: "Product & UI Designer",
  location: "Brooklyn, NY",
  tagline:
    "I design interfaces that feel obvious in hindsight — clear systems, careful type, and just enough restraint.",
  email: "hello@alexrivera.design",
  resumeUrl: "/resume.pdf", // drop a resume.pdf into the /public folder
  socials: [
    { label: "Work", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Twitter", href: "https://twitter.com/" },
  ],
};

export const work = [
  {
    index: "01",
    name: "Northline",
    year: "2025",
    type: "Product design · SaaS",
    description:
      "Redesigned the core workspace for a logistics platform, cutting time-to-first-shipment by 40%.",
    href: "#",
  },
  {
    index: "02",
    name: "Fieldnote",
    year: "2024",
    type: "UI system · Mobile",
    description:
      "Built a component system and iOS app for independent researchers to capture notes in the field.",
    href: "#",
  },
  {
    index: "03",
    name: "Basalt",
    year: "2023",
    type: "Brand & web",
    description:
      "Identity and marketing site for a materials-science startup, from wordmark to shipped code.",
    href: "#",
  },
  {
    index: "04",
    name: "Overlook",
    year: "2022",
    type: "Product design · Analytics",
    description:
      "Reworked a dense analytics dashboard into a legible, opinionated reporting tool.",
    href: "#",
  },
];

export const experience = [
  {
    role: "Senior Product Designer",
    org: "Northline",
    start: "2023",
    end: "Present",
    summary:
      "Leading design for the core web app. Own the design system and partner directly with engineering on shipping.",
  },
  {
    role: "Product Designer",
    org: "Studio Basalt",
    start: "2021",
    end: "2023",
    summary:
      "Designed brand and product work for early-stage startups, from first sketch to production handoff.",
  },
  {
    role: "UI Designer",
    org: "Overlook Analytics",
    start: "2019",
    end: "2021",
    summary:
      "Rebuilt the dashboard experience and introduced a shared component library used across three products.",
  },
];

export const skills = [
  "Product design",
  "Design systems",
  "Interaction design",
  "Figma",
  "HTML / CSS",
  "React",
  "Typography",
  "Prototyping",
];

export const about = {
  paragraphs: [
    "I'm a product designer who likes to write the CSS too. Most of my work sits at the boundary between a clean system and a real interface — legible in a spec, and legible on screen.",
    "Lately I've been focused on design systems that hold up under pressure: fast-moving product teams, inconsistent content, and deadlines that don't move for anyone.",
  ],
};
