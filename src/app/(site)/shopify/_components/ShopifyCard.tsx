"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  X,
} from "lucide-react";

import type { SanityShopifyProject } from "@/sanity/lib/queries";
import type { SanityProject } from "@/types/project";
import { urlFor } from "@/sanity/lib/image";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ShopifyCardProps {
  project: SanityShopifyProject;
  className?: string;
}

interface ResolvedImage {
  cardUrl: string;
  fullUrl: string;
  alt: string;
  lqip?: string;
}

function resolveImage(
  img: SanityProject["image"] | undefined,
  fallbackAlt: string,
): ResolvedImage | null {
  if (!img) return null;
  if (typeof img === "string") {
    return { cardUrl: img, fullUrl: img, alt: fallbackAlt };
  }
  if (!img.asset) return null;
  return {
    cardUrl: urlFor(img).width(720).height(405).quality(85).url(),
    fullUrl: urlFor(img).width(1600).quality(90).url(),
    alt: img.alt || fallbackAlt,
    lqip: img.asset?.metadata?.lqip || undefined,
  };
}

const ShopifyCard: React.FC<ShopifyCardProps> = ({ project, className }) => {
  const images = useMemo(() => {
    const list: ResolvedImage[] = [];
    const cover = resolveImage(project.image, project.title);
    if (cover) list.push(cover);
    if (project.gallery?.length) {
      for (const g of project.gallery) {
        const resolved = resolveImage(g, `${project.title} screenshot`);
        if (resolved) list.push(resolved);
      }
    }
    return list;
  }, [project.image, project.gallery, project.title]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIndex = images.length > 0 ? activeIndex % images.length : 0;
  const activeImg = images[safeIndex] ?? null;

  const prev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (images.length <= 1) return;
    setActiveIndex((i) => (i - 1 + images.length) % images.length);
  };

  const next = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (images.length <= 1) return;
    setActiveIndex((i) => (i + 1) % images.length);
  };

  return (
    <>
      <Card
        className={cn(
          "group/card flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-card p-6 shadow-sm transition-all duration-150 hover:border-border/80 hover:shadow-md",
          className,
        )}
      >
        <div className="flex flex-col gap-4">
          <div className="relative aspect-video w-full overflow-hidden rounded-md border border-border bg-muted/40">
            {activeImg ? (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="relative block h-full w-full cursor-zoom-in focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label={`View ${project.title} screenshots`}
              >
                <Image
                  src={activeImg.cardUrl}
                  alt={activeImg.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  placeholder={activeImg.lqip ? "blur" : "empty"}
                  blurDataURL={activeImg.lqip}
                  className="object-cover object-top"
                />
              </button>
            ) : (
              <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted-foreground">
                No preview available
              </div>
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-border/80 bg-background/80 p-1.5 text-foreground backdrop-blur-xs transition-opacity hover:bg-background"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-border/80 bg-background/80 p-1.5 text-foreground backdrop-blur-xs transition-opacity hover:bg-background"
                >
                  <ChevronRight className="size-4" />
                </button>
                <span className="pointer-events-none absolute bottom-2 right-2 rounded-sm border border-border/80 bg-background/80 px-1.5 py-0.5 font-mono text-[10px] text-foreground backdrop-blur-xs">
                  {safeIndex + 1} / {images.length}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-col gap-3 min-w-0">
            <div className="flex items-start justify-between gap-2 min-w-0">
              <h2 className="font-heading text-lg font-semibold leading-snug tracking-tight text-foreground md:text-xl min-w-0">
                {project.storeUrl ? (
                  <a
                    href={project.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h2>

              {!project.storeUrl && (
                <Badge
                  variant="outline"
                  className="shrink-0 rounded-sm font-mono text-[10px] text-muted-foreground"
                >
                  Archived
                </Badge>
              )}
            </div>

            {project.workType && project.workType.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {project.workType.slice(0, 4).map((tag) => (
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

            {project.description && (
              <p className="line-clamp-2 font-para text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex w-full items-center gap-2 border-t border-border pt-4">
          {project.storeUrl && (
            <Button
              nativeButton={false}
              variant="outline"
              size="sm"
              className="flex-1"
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

          {images.length > 0 && (
            <Button
              type="button"
              variant={project.storeUrl ? "ghost" : "outline"}
              size="sm"
              className="flex-1"
              onClick={() => setLightboxOpen(true)}
            >
              <Images className="size-4" />
              <span>
                {images.length > 1
                  ? `Screenshots (${images.length})`
                  : "View Screenshot"}
              </span>
            </Button>
          )}
        </div>
      </Card>

      {lightboxOpen && activeImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshots`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col gap-3 rounded-lg border border-border bg-card p-3 sm:p-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate font-heading text-sm font-semibold text-foreground sm:text-base">
                  {project.title}
                </p>
                {activeImg.alt && (
                  <p className="truncate font-mono text-xs text-muted-foreground">
                    {activeImg.alt}
                  </p>
                )}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
              >
                <X className="size-4" />
              </Button>
            </div>

            <div className="relative flex max-h-[75vh] min-h-[300px] items-center justify-center overflow-hidden rounded-md border border-border bg-background">
              <img
                src={activeImg.fullUrl}
                alt={activeImg.alt}
                className="max-h-[75vh] w-auto object-contain"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground shadow-md hover:bg-background"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground shadow-md hover:bg-background"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ShopifyCard;
