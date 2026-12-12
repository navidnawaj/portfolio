import { defineQuery } from "next-sanity";
import { client } from "../client";
import type { SanityProject } from "@/types/project";
import { imageFragment } from "./fragments";

export interface SanityShopifyProject {
  _id: string;
  title: string;
  slug: string;
  storeUrl?: string | null;
  image?: SanityProject["image"];
  gallery?: SanityProject["image"][] | null;
  workType?: string[] | null;
  description?: string | null;
}

export const SHOPIFY_PROJECTS_QUERY = defineQuery(
  `*[_type == "shopifyProject" && defined(slug.current)] | order(coalesce(order, 100) asc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    storeUrl,
    image {
      ${imageFragment}
    },
    workType,
    description
  }`,
);

export const SHOPIFY_PROJECT_BY_SLUG_QUERY = defineQuery(
  `*[_type == "shopifyProject" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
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

export const SHOPIFY_PROJECT_SLUGS_QUERY = defineQuery(
  `*[_type == "shopifyProject" && defined(slug.current)] | order(coalesce(order, 100) asc) {
    "slug": slug.current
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

export async function getShopifyProjectBySlug(
  slug: string,
): Promise<SanityShopifyProject | null> {
  return await client.fetch(
    SHOPIFY_PROJECT_BY_SLUG_QUERY,
    { slug },
    {
      next: {
        revalidate: 60,
        tags: ["shopifyProject", `shopifyProject:${slug}`],
      },
    },
  );
}

export async function getAllShopifyProjectSlugs(): Promise<string[]> {
  const rows = await client.fetch<{ slug: string }[]>(
    SHOPIFY_PROJECT_SLUGS_QUERY,
    {},
    {
      next: {
        revalidate: 60,
        tags: ["shopifyProject"],
      },
    },
  );
  return rows.map((r) => r.slug);
}
