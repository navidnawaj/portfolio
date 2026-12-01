import type { PageSeoConfig } from "./types";

/**
 * Page SEO Configurations
 * Click-worthy titles, 150-160 character meta descriptions, targeted keywords, and canonical paths.
 */

export const PAGE_SEO: Record<string, PageSeoConfig> = {
  home: {
    title: "Navid Nawaj - Web Developer & ML Researcher",
    absoluteTitle: true,
    description:
      "Web Developer with 6+ years of experience building modern web applications, Shopify & WordPress e-commerce solutions, and PyTorch deep learning systems.",
    path: "/",
    keywords: [
      "Navid Nawaj",
      "Navid",
      "Web Developer",
      "Shopify Developer",
      "Full-Stack Developer",
      "React Developer",
      "Python Developer",
      "PHP Laravel Developer",
      "PyTorch Machine Learning",
      "Bangladesh Web Developer",
      "Portfolio",
    ],
    ogType: "profile",
    category: "Portfolio",
  },
  projects: {
    title: "Projects & Web Solutions",
    description:
      "Full-stack web applications, custom Shopify storefronts, and deep learning research built by Navid Nawaj.",
    path: "/projects",
    keywords: [
      "Navid Nawaj Projects",
      "Full-Stack Web Solutions",
      "Shopify Development",
      "Hybrid Crowd Density Estimation",
      "React Projects",
      "PyTorch Research",
    ],
    category: "Software Development",
  },
  blogs: {
    title: "Engineering Articles & Insights",
    description:
      "Articles on web development, Shopify engineering, React, PHP, and deep learning research by Navid Nawaj.",
    path: "/blogs",
    keywords: [
      "Navid Nawaj Blog",
      "Web Development Articles",
      "Shopify Engineering",
      "React Tutorials",
      "Machine Learning Notes",
    ],
    category: "Technology",
  },
  contact: {
    title: "Contact & Collaboration",
    description:
      "Get in touch with Navid Nawaj for web development, Shopify & WordPress e-commerce builds, or full-stack consulting.",
    path: "/contact",
    keywords: [
      "Contact Navid Nawaj",
      "Hire Web Developer",
      "Hire Shopify Developer",
      "Freelance Web Developer",
      "Full-Stack Consultant",
    ],
    category: "Contact",
  },
  resume: {
    title: "Resume & Professional Background",
    description:
      "Resume of Navid Nawaj, Web Developer with 6+ years of experience and B.Sc. in Computer Science from BRAC University.",
    path: "/resume",
    keywords: [
      "Navid Nawaj Resume",
      "Navid Nawaj CV",
      "Web Developer Resume",
      "Shopify Developer CV",
      "BRAC University Computer Science",
    ],
    ogType: "profile",
    category: "Resume",
  },
  bookmarks: {
    title: "Curated Web Bookmarks & Resources",
    description:
      "A curated list of developer tools, ML research papers, UI inspiration, and engineering essays, picked by Navid Nawaj.",
    path: "/bookmarks",
    keywords: [
      "Navid Nawaj Bookmarks",
      "Developer Resources",
      "Web Development Tools",
      "Machine Learning Resources",
    ],
    category: "Resources",
  },
  recommendations: {
    title: "Recommendations - Games & Books",
    description:
      "Handpicked video games and books curated by Navid Nawaj.",
    path: "/recommendations",
    keywords: [
      "Navid Nawaj Recommendations",
      "Developer Books",
      "Video Games",
      "Curated Reading List",
    ],
    category: "Entertainment & Literature",
  },
  recommendationsGames: {
    title: "Video Game Archive & Rankings",
    description:
      "Personal archive and notes on influential video games curated by Navid Nawaj.",
    path: "/recommendations/games",
    keywords: [
      "Game Recommendations",
      "Favorite Video Games",
      "Game Design Notes",
    ],
    category: "Video Games",
  },
  recommendationsBooks: {
    title: "Bookshelf & Reading Archive",
    description:
      "Books on software engineering, design, and philosophy curated by Navid Nawaj.",
    path: "/recommendations/books",
    keywords: [
      "Software Engineering Books",
      "Reading List",
      "Books for Developers",
      "Recommended Reading",
    ],
    category: "Books",
  },
  license: {
    title: "Open Source License (MIT)",
    description:
      "MIT License terms and open-source software copyright permissions for repositories published by Navid Nawaj.",
    path: "/license",
    keywords: [
      "MIT License",
      "Open Source Software License",
      "Navid Nawaj GitHub License",
    ],
    category: "Legal",
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "Privacy policy covering data minimization and third-party infrastructure use across Navid Nawaj projects.",
    path: "/privacy",
    keywords: [
      "Privacy Policy",
      "Data Protection",
      "Navid Nawaj Privacy",
    ],
    category: "Legal",
  },
  terms: {
    title: "Terms of Service",
    description:
      "Terms of Service governing the use of hosted web projects and software demos maintained by Navid Nawaj.",
    path: "/terms",
    keywords: [
      "Terms of Service",
      "Legal Terms",
      "Navid Nawaj Terms",
    ],
    category: "Legal",
  },
};
