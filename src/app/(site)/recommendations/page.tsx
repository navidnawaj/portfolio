import type { Metadata } from "next";

import { Container, PageNav, JsonLd } from "@/components/common";

import RepeatSeparator from "@/components/ui/repeat-separator";
import { getGoatGames } from "@/sanity/lib/queries";
import { GamesSection } from "./_components";
import {
  PAGE_SEO,
  createPageMetadata,
  getCollectionPageJsonLd,
  getBreadcrumbJsonLd,
} from "@/constant";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.recommendations);

export default async function RecommendationsPage() {
  const goatGames = await getGoatGames();

  const jsonLd = [
    getCollectionPageJsonLd(
      PAGE_SEO.recommendations.title,
      PAGE_SEO.recommendations.description,
      PAGE_SEO.recommendations.path,
    ),
    getBreadcrumbJsonLd([
      { name: "Home", url: "/" },
      { name: "Recommendations", url: "/recommendations" },
    ]),
  ];

  return (
    <div className="min-h-screen">
      <JsonLd data={jsonLd} />
      <PageNav
        items={[{ label: "Home", href: "/" }, { label: "Recommendations" }]}
      />

      <RepeatSeparator />

      <h1 className="sr-only">Recommendations - Games</h1>

      <Container id="games-recommendations">
        <GamesSection games={goatGames} />
      </Container>
    </div>
  );
}
