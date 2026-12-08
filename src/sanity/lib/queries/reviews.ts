import { defineQuery } from "next-sanity";
import { client } from "../client";

export interface SanityReview {
  _id: string;
  authorName: string;
  authorBio?: string | null;
  platform: "Fiverr" | "Upwork" | "Direct";
  quote: string;
  avatarUrl?: string | null;
  url?: string | null;
  row?: number | null;
}

export const ALL_REVIEWS_QUERY = defineQuery(
  `*[_type == "review"] | order(_createdAt desc) {
    _id,
    authorName,
    authorBio,
    platform,
    quote,
    "avatarUrl": avatar.asset->url,
    url,
    row
  }`,
);

export async function getAllReviews(): Promise<SanityReview[]> {
  return await client.fetch(
    ALL_REVIEWS_QUERY,
    {},
    {
      next: {
        revalidate: 60,
        tags: ["review"],
      },
    },
  );
}
