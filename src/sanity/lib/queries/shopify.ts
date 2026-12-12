import { defineQuery } from "next-sanity";
import { client } from "../client";
import type { SanityProject } from "@/types/project";
import { imageFragment } from "./fragments";

export interface SanityShopifyProject {
  _id: string;
  title: string;
  storeUrl?: string | null;
  image?: SanityProject["image"];
  gallery?: SanityProject["image"][] | null;
  workType?: string[] | null;
  description?: string | null;
}

export const SHOPIFY_PROJECTS_QUERY = defineQuery(
  `*[_type == "shopifyProject"] | order(coalesce(order, 100) asc, _createdAt desc) {
    _id,
    title,
    storeUrl,
    image {
      ${imageFragment}
    },
    gallery[] {
      ${imageFragment}
    },
    workType,
    description
  }`,
);

export async function getShopifyProjects(): Promise<SanityShopifyProject[]> {
  return await client.fetch(
    SHOPIFY_PROJECTS_QUERY,
    {},
    {
      next: {
        revalidate: 60,
        tags: ["shopifyProject"],
      },
    },
  );
}
