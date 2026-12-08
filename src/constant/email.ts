const BASE_EMAIL_VARIABLES = {
  name: "Navid Nawaj",
  firstName: "Navid",
  lastName: "Nawaj",
  baseURL: "https://www.navidnawaj.com",
  email: "contact@navidnawaj.com",
};

export const EMAIL_VARIABLES = {
  ...BASE_EMAIL_VARIABLES,

  navigationLinks: [
    {
      title: "Projects",
      desc: "Full-stack web solutions, e-commerce builds, and ML research.",
      href: `${BASE_EMAIL_VARIABLES.baseURL}/projects`,
      cta: "Explore Projects →",
    },
    {
      title: "Blogs",
      desc: "Articles on web development, e-commerce engineering, and deep learning.",
      href: `${BASE_EMAIL_VARIABLES.baseURL}/blogs`,
      cta: "Read Articles →",
    },
    {
      title: "Recommendations",
      desc: "Curated books, games, and resources that shaped my thinking.",
      href: `${BASE_EMAIL_VARIABLES.baseURL}/recommendations`,
      cta: "Browse Recommendations →",
    },
    {
      title: "Resume",
      desc: "Engineering career timeline, technical skills, and education.",
      href: `${BASE_EMAIL_VARIABLES.baseURL}/resume`,
      cta: "View Resume →",
    },
  ],

  socials: [
    {
      name: "GitHub",
      url: "https://github.com/navidnawaj",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/navidnawaj/",
    },
  ],
};
