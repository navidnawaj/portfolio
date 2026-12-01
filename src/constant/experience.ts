type Url = `http://${string}` | `https://${string}`;

type DateRange = {
    month: string;
    year: string;
};

type ExperienceType =
    | "full-time"
    | "part-time"
    | "internship"
    | "contract"
    | "freelance"
    | "other";

type CompanyData = {
    name: string;
    url: Url;
    linkedin: Url;
};

interface ExperienceItemBase {
    id: string;
    title: string;
    company: CompanyData;
    type: ExperienceType;
    startDate: DateRange;
    responsibilities: string[];
    stack: string[];
}

interface CurrentExperience extends ExperienceItemBase {
    present: true;
    endDate?: never;
}

interface PastExperience extends ExperienceItemBase {
    present: false;
    endDate: DateRange;
}

export type ExperienceItem = CurrentExperience | PastExperience;

export const EXPERIENCE = [
    {
        id: "1",
        title: "Freelance Web Developer",
        company: {
            name: "Fiverr & Upwork",
            url: "https://www.upwork.com/",
            linkedin: "https://www.linkedin.com/in/navid-nawaj",
        },
        type: "freelance",
        startDate: {
            month: "Jan",
            year: "2019",
        },
        present: true,
        responsibilities: [
            "Achieved Level 2 Seller on Fiverr and Top Rated status on Upwork by consistently delivering high-quality web development solutions.",
            "Successfully completed 200+ projects for international clients across e-commerce, business, and custom web development.",
            "Built responsive, scalable web solutions using Shopify, WordPress, React, delivering production-ready websites from design to deployment.",
        ],
        stack: [
            "Shopify",
            "WordPress",
            "React",
            "JavaScript",
            "PHP",
            "Tailwind CSS",
        ],
    },
    {
        id: "2",
        title: "Shopify Developer",
        company: {
            name: "Dominatecom (Remote)",
            url: "https://dominatecom.com/",
            linkedin: "https://www.linkedin.com/",
        },
        type: "contract",
        startDate: {
            month: "Aug",
            year: "2023",
        },
        endDate: {
            month: "Jan",
            year: "2026",
        },
        present: false,
        responsibilities: [
            "Developed custom Shopify themes, implemented advanced storefront features, and resolved complex technical issues for international e-commerce brands.",
            "Served as a trusted technical advisor, collaborating with cross-functional teams to deliver scalable, conversion-focused Shopify solutions from development through optimization.",
        ],
        stack: [
            "Shopify",
            "Liquid",
            "JavaScript",
            "REST APIs",
            "HTML5",
            "CSS3",
        ],
    },
] satisfies ExperienceItem[];
