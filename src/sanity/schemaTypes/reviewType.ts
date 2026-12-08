import { CommentIcon } from "@sanity/icons/Comment";
import { defineField, defineType } from "sanity";

export const reviewType = defineType({
  name: "review",
  title: "Client Reviews",
  type: "document",
  icon: CommentIcon,
  fields: [
    defineField({
      name: "authorName",
      title: "Client / Company Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authorBio",
      title: "Project / Role Subtitle",
      type: "string",
      description: "e.g. Shopify Storefront • Upwork",
    }),
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: {
        list: [
          { title: "Fiverr", value: "Fiverr" },
          { title: "Upwork", value: "Upwork" },
          { title: "Direct Client", value: "Direct" },
        ],
        layout: "radio",
      },
      initialValue: "Fiverr",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "quote",
      title: "Review Quote",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "avatar",
      title: "Client Avatar / Logo (Optional)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "url",
      title: "Link (Optional)",
      type: "url",
      description: "Optional link to the project or client profile",
    }),
    defineField({
      name: "row",
      title: "Marquee Row",
      type: "number",
      options: {
        list: [
          { title: "Top Row (scrolls left)", value: 1 },
          { title: "Bottom Row (scrolls right)", value: 2 },
        ],
        layout: "radio",
      },
      initialValue: 1,
    }),
  ],
  preview: {
    select: {
      title: "authorName",
      subtitle: "platform",
      media: "avatar",
    },
  },
});
