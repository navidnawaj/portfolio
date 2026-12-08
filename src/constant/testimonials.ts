export interface TestimonialItem {
  id: string;
  authorName: string;
  authorBio: string;
  platform: "Fiverr" | "Upwork";
  quote: string;
  url?: string;
}

export const TESTIMONIALS_ROW_1: TestimonialItem[] = [
  {
    id: "1",
    authorName: "E-Commerce Brand",
    authorBio: "Shopify Storefront • Upwork",
    platform: "Upwork",
    quote:
      "Built our custom Shopify theme from scratch and improved store speed noticeably. Clear communication and fast delivery.",
  },
  {
    id: "2",
    authorName: "SaaS Founder",
    authorBio: "React Web App • Fiverr",
    platform: "Fiverr",
    quote:
      "Delivered a clean, responsive React interface ahead of schedule. Easy to work with and very thorough on edge cases.",
  },
  {
    id: "3",
    authorName: "Agency Partner",
    authorBio: "WordPress & PHP • Fiverr",
    platform: "Fiverr",
    quote:
      "Fixed complex WordPress and PHP bugs that had been blocking our launch for weeks. Solid problem-solving skills.",
  },
  {
    id: "4",
    authorName: "Retail Client",
    authorBio: "Shopify Optimization • Upwork",
    platform: "Upwork",
    quote:
      "Implemented custom product filters and checkout enhancements seamlessly. Definitely our go-to Shopify developer.",
  },
];

export const TESTIMONIALS_ROW_2: TestimonialItem[] = [
  {
    id: "5",
    authorName: "Startup Team",
    authorBio: "Full-Stack Laravel • Upwork",
    platform: "Upwork",
    quote:
      "Integrated our REST APIs and rebuilt the dashboard cleanly. Reliable, responsive, and strong attention to detail.",
  },
  {
    id: "6",
    authorName: "DTC Store Owner",
    authorBio: "Shopify Liquid • Fiverr",
    platform: "Fiverr",
    quote:
      "Translated our Figma designs into a pixel-perfect Shopify storefront with zero layout issues across mobile and desktop.",
  },
  {
    id: "7",
    authorName: "Digital Studio",
    authorBio: "Custom Web Dev • Upwork",
    platform: "Upwork",
    quote:
      "Consistently delivers production-ready code with great performance. Always proactive in suggesting better UX solutions.",
  },
  {
    id: "8",
    authorName: "Business Owner",
    authorBio: "WordPress Site • Fiverr",
    platform: "Fiverr",
    quote:
      "Smooth experience from design to deployment. Took our requirements and turned them into a fast, modern website.",
  },
];
