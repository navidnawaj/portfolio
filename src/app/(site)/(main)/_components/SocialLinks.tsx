import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common";
import { SOCIALS } from "@/constant";

const SocialLinks = () => {
  return (
    <Container id="social-links" className="py-2 sm:py-3">
      <h2 className="sr-only">Social Links</h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SOCIALS.map((social) => {
          const Icon = social.icon;
          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-border bg-card/40 p-3.5 transition-colors hover:bg-muted/50"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                <Icon className="size-5" aria-hidden="true" />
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
