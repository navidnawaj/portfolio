import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";

import { Container, PageNav } from "@/components/common";
import RepeatSeparator from "@/components/ui/repeat-separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getShopifyProjectBySlug,
  getAllShopifyProjectSlugs,
} from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { SanityProject } from "@/types/project";

interface ShopifyDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllShopifyProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ShopifyDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getShopifyProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Shopify Work" };
  }
  return {
    title: `${project.title} | Shopify Work`,
    description:
      project.description ||
      `Full-page screenshots and custom Shopify work for ${project.title}.`,
  };
}

interface FullPageShot {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

function resolveFullShot(
  img: SanityProject["image"] | undefined,
  fallbackAlt: string,
): FullPageShot | null {
  if (!img) return null;
  if (typeof img === "string") {
    return { url: img, alt: fallbackAlt };
  }
  if (!img.asset) return null;
  return {
    url: urlFor(img).width(1600).quality(90).url(),
    alt: img.alt || fallbackAlt,
    width: img.asset.metadata?.dimensions?.width || 1440,
    height: img.asset.metadata?.dimensions?.height || 900,
  };
}

export default async function ShopifyDetailsPage({
  params,
}: ShopifyDetailsPageProps) {
  const { slug } = await params;
  const project = await getShopifyProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const shots: FullPageShot[] = [];
  if (project.gallery?.length) {
    for (let i = 0; i < project.gallery.length; i++) {
      const s = resolveFullShot(
        project.gallery[i],
        `${project.title} — Page ${i + 1}`,
      );
      if (s) shots.push(s);
    }
  } else if (project.image) {
    const cover = resolveFullShot(project.image, project.title);
    if (cover) shots.push(cover);
  }

  return (
    <div className="min-h-screen">
      <PageNav
        items={[
          { label: "Home", href: "/" },
          { label: "Shopify Work", href: "/shopify" },
          { label: project.title, href: `/shopify/${project.slug}` },
        ]}
      />
      <RepeatSeparator />

      <Container id="shopify-detail" className="py-8 md:py-12">
        <div className="mb-8 flex flex-col gap-4 border-b border-border pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                {project.title}
              </h1>
              {!project.storeUrl && (
                <Badge variant="outline" className="rounded-sm font-mono text-xs">
                  Archived
                </Badge>
              )}
            </div>

            {project.storeUrl && (
              <Button
                nativeButton={false}
                variant="outline"
                render={
                  <a
                    href={project.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <ExternalLink className="size-4" />
                <span>Visit Store</span>
              </Button>
            )}
          </div>

          {project.description && (
            <p className="max-w-prose font-para text-sm sm:text-base leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          )}

          {project.workType && project.workType.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.workType.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="rounded-sm font-mono text-xs text-muted-foreground"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {shots.length > 0 ? (
          <div className="flex flex-col gap-10">
            {shots.map((shot, idx) => (
              <section key={`${shot.url}-${idx}`} className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                    {shot.alt}
                  </h2>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(idx + 1).padStart(2, "0")} /{" "}
                    {String(shots.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
                  <img
                    src={shot.url}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="block h-auto w-full"
                  />
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="flex min-h-48 flex-col items-center justify-center p-8 text-center sm:p-12">
            <p className="font-para text-sm text-muted-foreground italic">
              No screenshots uploaded yet.
            </p>
          </div>
        )}
      </Container>

      <RepeatSeparator />
    </div>
  );
}
