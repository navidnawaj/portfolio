import type { IconType } from "react-icons";

import {
    FaBootstrap,
    FaDocker,
    FaFigma,
    FaGitAlt,
    FaGithub,
    FaLaravel,
    FaPhp,
    FaPython,
    FaReact,
    FaShopify,
    FaSquareJs,
    FaWordpress,
} from "react-icons/fa6";

import {
    SiPandas,
    SiPytorch,
    SiScikitlearn,
    SiTailwindcss,
    SiTensorflow,
} from "react-icons/si";

import { BiData } from "react-icons/bi";
import { MdApi } from "react-icons/md";
import { VscVscode } from "react-icons/vsc";

interface Skill {
    title: string;
    icon: IconType;
    color?: string;
}

interface SkillCategory {
    title: string;
    skills: Skill[];
}

export const SKILLS = [
    {
        title: "Languages",
        skills: [
            {
                title: "JavaScript",
                icon: FaSquareJs,
                color: "#F7DF1E",
            },
            {
                title: "Python",
                icon: FaPython,
                color: "#3776AB",
            },
            {
                title: "PHP",
                icon: FaPhp,
                color: "#777BB4",
            },
            {
                title: "SQL",
                icon: BiData,
                color: "#4479A1",
            },
        ],
    },
    {
        title: "Frontend & Backend",
        skills: [
            {
                title: "React",
                icon: FaReact,
                color: "#61DAFB",
            },
            {
                title: "Tailwind CSS",
                icon: SiTailwindcss,
                color: "#06B6D4",
            },
            {
                title: "Bootstrap",
                icon: FaBootstrap,
                color: "#7952B3",
            },
            {
                title: "Laravel",
                icon: FaLaravel,
                color: "#FF2D20",
            },
            {
                title: "REST APIs",
                icon: MdApi,
                color: "#009688",
            },
            {
                title: "Shopify",
                icon: FaShopify,
                color: "#96BF48",
            },
            {
                title: "WordPress",
                icon: FaWordpress,
                color: "#21759B",
            },
        ],
    },
    {
        title: "Machine Learning",
        skills: [
            {
                title: "PyTorch",
                icon: SiPytorch,
                color: "#EE4C2C",
            },
            {
                title: "TensorFlow",
                icon: SiTensorflow,
                color: "#FF6F00",
            },
            {
                title: "Scikit-learn",
                icon: SiScikitlearn,
                color: "#F7931E",
            },
            {
                title: "Pandas",
                icon: SiPandas,
                color: "#150458",
            },
        ],
    },
    {
        title: "Tools",
        skills: [
            {
                title: "Git",
                icon: FaGitAlt,
                color: "#F05032",
            },
            {
                title: "GitHub",
                icon: FaGithub,
                color: "#181717",
            },
            {
                title: "Docker",
                icon: FaDocker,
                color: "#2496ED",
            },
            {
                title: "Figma",
                icon: FaFigma,
                color: "#F24E1E",
            },
            {
                title: "VS Code",
                icon: VscVscode,
                color: "#007ACC",
            },
        ],
    },
] satisfies SkillCategory[];
