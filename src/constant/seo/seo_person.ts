import { SITE_CONFIG } from "./site_config";

/**
 * Structured Personal Information & Semantic Profile
 * Sourced directly from resume & official professional footprint
 */

export const SEO_PERSON = {
  name: "Navid Nawaj",
  givenName: "Navid",
  familyName: "Nawaj",
  alternateNames: ["Navid", "navidnawaj"],
  gender: "https://schema.org/Male",
  jobTitle: "Web Developer & ML Researcher",
  summary:
    "Web Developer with 6+ years of experience building modern web applications, Shopify & WordPress e-commerce solutions, and PyTorch deep learning research.",
  url: SITE_CONFIG.url,
  image: `${SITE_CONFIG.url}/images/social_card.png`,
  email: SITE_CONFIG.contactEmail,
  telephone: SITE_CONFIG.phone,
  address: {
    addressLocality: "Dhaka",
    addressRegion: "Dhaka",
    addressCountry: "Bangladesh",
  },
  currentRole: {
    role: "Freelance Web Developer",
    company: "Fiverr & Upwork",
    website: "https://www.upwork.com/",
    startDate: "2019-01-01",
    description:
      "Level 2 Seller on Fiverr and Top Rated on Upwork with 200+ completed projects for international clients across Shopify, WordPress, React, and custom web development.",
  },
  previousRole: {
    role: "Shopify Developer",
    company: "Dominatecom (Remote)",
    website: "https://dominatecom.com/",
    startDate: "2023-08-01",
    endDate: "2026-01-31",
    description:
      "Developed custom Shopify themes, implemented advanced storefront features, and served as a trusted technical advisor for international e-commerce brands.",
  },
  alumniOf: {
    name: "BRAC University",
    alternateName: "BRACU",
    degree: "Bachelor of Science in Computer Science",
    startDate: "2022",
    endDate: "2026",
  },
  sameAs: [
    "https://github.com/navidnawaj",
    "https://www.linkedin.com/in/navidnawaj/",
  ],
  knowsAbout: [
    "JavaScript & React",
    "Python & PyTorch",
    "PHP & Laravel",
    "Shopify Custom Themes & Liquid",
    "WordPress Development",
    "Tailwind CSS & Bootstrap",
    "SQL & Database Systems",
    "REST APIs",
    "Deep Learning & Computer Vision",
    "TensorFlow, Scikit-learn & Pandas",
    "Docker, Git & GitHub",
  ],
  certifications: [] as Array<{ name: string; issuer: string }>,
  flagshipProjects: [
    {
      name: "Full-Stack Web Solutions",
      description:
        "Production-ready web applications and business websites built using React, PHP, JavaScript, and modern web technologies for international clients.",
      technologies: ["React", "PHP", "JavaScript", "Tailwind CSS", "REST APIs"],
      github: "https://github.com/navidnawaj",
    },
    {
      name: "Hybrid Crowd Density Estimation (B.Sc. Thesis)",
      description:
        "Hybrid crowd counting pipeline combining LCDNet, MobileCount, and a lightweight router trained with PyTorch on NWPU-Crowd and ShanghaiTech datasets.",
      technologies: ["Python", "PyTorch", "Deep Learning", "Computer Vision"],
      github: "https://github.com/navidnawaj",
    },
  ],
};
