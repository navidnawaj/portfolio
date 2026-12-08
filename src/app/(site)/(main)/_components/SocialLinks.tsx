import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import { Container } from "@/components/common";
import { SOCIALS } from "@/constant";
import { cn } from "@/lib/utils";

const BRAND_STYLES: Record<string, string> = {
  LinkedIn: "bg-[#0A66C2] text-white",
  GitHub: "bg-[#181717] text-white",
};

const SocialLinks = () => {
  return (
    <Container id="social-links" className="py-2 sm:py-3">
      <h2 className="sr-only">Social Links</h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SOCIALS.map((social) => {
          const Icon =
            social.name === "LinkedIn"
              ? FaLinkedinIn
              : social.name === "GitHub"
                ? FaGithub
                : social.icon;
          const brandClass =
            BRAND_STYLES[social.name] ?? "bg-background text-foreground";

          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-border bg-card/40 p-3.5 transition-colors hover:bg-muted/50"
            >
              <div
                className={cn(
                  "relative flex size-12 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ring-black/10 dark:ring-white/10",
                  brandClass,
                )}
              >
                <Icon className="size-6" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-sm font-semibold text-foreground underline-offset-4 group-hover:underline">
                  {social.name}
                </h3>
                <p className="truncate font-mono text-xs text-muted-foreground">
                  @{social.handle}
                </p>
              </div>

              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </a>
          );
        })}
      </div>
    </Container>
  );
};

export default SocialLinks;
