import Image from "next/image";
import { ExternalLink } from "lucide-react";

import type { SanityShopifyProject } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ShopifyCardProps {
  project: SanityShopifyProject;
  className?: string;
}

const ShopifyCard: React.FC<ShopifyCardProps> = ({ project, className }) => {
  const imageUrl =
    typeof project.image === "string"
      ? project.image
      : project.image
        ? urlFor(project.image).width(720).height(405).quality(85).url()
        : null;

  const lqip =
    typeof project.image === "object" && project.image !== null
      ? project.image.asset?.metadata?.lqip
      : null;

  return (
    <Card
      className={cn(
        "group/card flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-card p-6 shadow-sm transition-all duration-150 hover:border-border/80 hover:shadow-md",
        className,
      )}
    >
      <div className="flex flex-col gap-4">
        <a
          href={project.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <div className="relative aspect-video w-full overflow-hidden rounded-md border border-border bg-muted/40">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={
                  (typeof project.image === "object" && project.image?.alt) ||
                  project.title
                }
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                placeholder={lqip ? "blur" : "empty"}
                blurDataURL={lqip || undefined}
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted-foreground">
                No preview available
              </div>
            )}
          </div>
        </a>

        <div className="flex flex-col gap-3 min-w-0">
          <h2 className="font-heading text-lg font-semibold leading-snug tracking-tight text-foreground md:text-xl min-w-0">
            <a
              href={project.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {project.title}
            </a>
          </h2>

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

      <div className="mt-6 flex w-full items-center border-t border-border pt-4">
        <Button
          nativeButton={false}
          variant="outline"
          size="sm"
          className="w-full"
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
      </div>
    </Card>
  );
};

export default ShopifyCard;
