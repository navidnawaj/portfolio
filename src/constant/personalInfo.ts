interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  DOB?: {
    d: number;
    m: number;
    y: number;
  };
  about: {
    text: string;
    highlights: string[];
  }[];

  profile_image: string;
  profile_image_alt: string;
  custom_roles: string[];
  currentProfession: {
    role: string;
    company: string;
    website: string;
  };
  bio: string;
  location: {
    city: string;
    state: string;
    country: string;
  };
  timeZone: {
    offset: number;
    name: string;
  };
  contact_email: string;
}

export const PERSONAL_INFO = {
  name: "Navid Nawaj",
  firstName: "Navid",
  lastName: "Nawaj",

  about: [
    {
      text: "I'm a Web Developer with 6+ years of experience building modern web applications and e-commerce solutions for international clients.",
      highlights: ["Web Developer", "6+ years of experience"],
    },
    {
      text: "I work across Python, React, JavaScript, and PHP, with hands-on experience in Shopify, WordPress, Laravel, and custom full-stack web development.",
      highlights: ["Python, React, JavaScript, and PHP", "Shopify", "WordPress"],
    },
    {
      text: "I also bring practical machine learning experience in Python and PyTorch through deep learning research, including hybrid crowd density estimation.",
      highlights: ["Python and PyTorch", "machine learning"],
    },
    {
      text: "With 200+ completed client projects, I focus on scalable application architecture, performance optimization, and clean problem-solving.",
      highlights: ["200+ completed client projects"],
    },
  ],

  profile_image: "/images/profile.jpg",
  profile_image_alt: "Navid Nawaj - Web Developer & ML Researcher",

  custom_roles: ["Web Developer", "Shopify Developer", "ML Researcher"],

  currentProfession: {
    role: "Freelance Web Developer",
    company: "Fiverr & Upwork",
    website: "https://github.com/navidnawaj",
  },

  bio: "Building scalable web apps, e-commerce storefronts, and deep learning systems.",

  location: {
    city: "Dhaka",
    state: "Dhaka",
    country: "Bangladesh",
  },
  timeZone: {
    offset: 6,
    name: "Asia/Dhaka",
  },

  contact_email: "contact@navidnawaj.com",
} satisfies PersonalInfo;
