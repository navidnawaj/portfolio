import { BasketIcon } from "@sanity/icons/Basket";
import { defineArrayMember, defineField, defineType } from "sanity";

export const shopifyProjectType = defineType({
  name: "shopifyProject",
  title: "Shopify Work",
  type: "document",
  icon: BasketIcon,
  fields: [
    defineField({
      name: "title",
      title: "Store / Project Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "storeUrl",
      title: "Live Store URL (Optional)",
      type: "url",
      description: "Leave blank if the store is no longer live.",
      validation: (rule) =>
        rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "image",
      title: "Cover Image / Banner (16:9)",
      type: "image",
      description: "Primary thumbnail shown on the card.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "gallery",
      title: "Custom Store Images / Screenshots",
      type: "array",
      description:
        "Upload custom screenshots of the store (great for stores that are no longer live).",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Caption / Alt Text",
              type: "string",
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "workType",
      title: "Work Type",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: {
        layout: "tags",
        list: [
          { title: "Custom Theme", value: "Custom Theme" },
          { title: "Theme Customization", value: "Theme Customization" },
          { title: "Landing Page", value: "Landing Page" },
          { title: "Store Setup", value: "Store Setup" },
          { title: "App Integration", value: "App Integration" },
          { title: "Speed Optimization", value: "Speed Optimization" },
        ],
      },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers show first",
      initialValue: 100,
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "storeUrl",
      media: "image",
    },
  },
});
