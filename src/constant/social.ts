import type { IconType } from "react-icons";

import { FaGithub, FaLinkedin } from "react-icons/fa6";

interface Social {
  name: string;
  handle: string;
  url: string;
  icon: IconType;
  featured?: boolean;
}

export const SOCIALS = [
  {
    name: "GitHub",
    handle: "navidnawaj",
    url: "https://github.com/navidnawaj",
    icon: FaGithub,
    featured: true,
  },
  {
    name: "LinkedIn",
    handle: "navidnawaj",
    url: "https://www.linkedin.com/in/navidnawaj/",
    icon: FaLinkedin,
    featured: true,
  },
] satisfies Social[];
