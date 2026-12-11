import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { Container, PageNav } from "@/components/common";
import RepeatSeparator from "@/components/ui/repeat-separator";
import { Button } from "@/components/ui/button";
import { getShopifyProjects } from "@/sanity/lib/queries";
import ShopifyCard from "./_components/ShopifyCard";

export const metadata: Metadata = {
  title: "Shopify Work | Navid Nawaj",
  description:
    "Custom Shopify themes, storefronts and landing pages I've built for clients.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
};

export default async function ShopifyWorkPage() {
  const projects = await getShopifyProjects();

  return (
    <div className="min-h-screen">
      <PageNav
        items={[
          { label: "Home", href: "/" },
          { label: "Shopify Work", href: "/shopify" },
        ]}
      />
      <RepeatSeparator />

      <Container id="shopify-work" className="py-8 md:py-12">
        <div className="mb-8 flex flex-col gap-4 border-b border-border pb-8">
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              Shopify Work
            </h1>
            <p className="font-para text-sm sm:text-base text-muted-foreground">
              Custom Shopify themes, storefronts and landing pages I&apos;ve
              built for clients.
            </p>
          </div>

          <div className="flex flex-row flex-wrap items-center gap-2">
            <Button
              nativeButton={false}
              render={<Link href="/contact" />}
            >
              Contact Me
            </Button>
            <Button
              nativeButton={false}
              variant="outline"
              render={
                <a
                  href="https://www.fiverr.com/navid_nawaj"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <span>Fiverr</span>
              <ExternalLink className="size-4" />
            </Button>
            <Button
              nativeButton={false}
              variant="outline"
              render={
                <a
                  href="https://www.upwork.com/freelancers/~0127ee350b6b2a074e?mp_source=share"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <span>Upwork</span>
              <ExternalLink className="size-4" />
            </Button>
          </div>
        </div>

        {projects && projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ShopifyCard key={project._id} project={project} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-48 flex-col items-center justify-center p-8 text-center sm:p-12">
            <p className="font-para text-sm text-muted-foreground italic">
              Projects coming soon.
            </p>
          </div>
        )}
      </Container>

      <RepeatSeparator />
    </div>
  );
}
