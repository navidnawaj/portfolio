import { Container, Title } from "@/components/common";
import { Marquee } from "@/components/ui/marquee";
import {
  TESTIMONIALS_ROW_1,
  TESTIMONIALS_ROW_2,
  type TestimonialItem,
} from "@/constant/testimonials";
import { getAllReviews } from "@/sanity/lib/queries";
import { cn } from "@/lib/utils";

interface ReviewCardItem {
  id: string;
  authorName: string;
  authorBio?: string | null;
  platform: "Fiverr" | "Upwork" | "Direct";
  quote: string;
  avatarUrl?: string | null;
  url?: string | null;
}

function VerifiedBadge() {
  return (
    <svg
      className="ml-1.5 inline-block size-3.5 -translate-y-px text-sky-500"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-label="Verified client"
    >
      <path
        fill="currentColor"
        d="M24 12a4.454 4.454 0 0 0-2.564-3.91 4.437 4.437 0 0 0-.948-4.578 4.436 4.436 0 0 0-4.577-.948A4.44 4.44 0 0 0 12 0a4.423 4.423 0 0 0-3.9 2.564 4.434 4.434 0 0 0-2.43-.178 4.425 4.425 0 0 0-2.158 1.126 4.42 4.42 0 0 0-1.12 2.156 4.42 4.42 0 0 0 .183 2.421A4.456 4.456 0 0 0 0 12a4.465 4.465 0 0 0 2.576 3.91 4.433 4.433 0 0 0 .936 4.577 4.459 4.459 0 0 0 4.577.95A4.454 4.454 0 0 0 12 24a4.439 4.439 0 0 0 3.91-2.563 4.26 4.26 0 0 0 5.526-5.526A4.453 4.453 0 0 0 24 12Zm-13.709 4.917-4.38-4.378 1.652-1.663 2.646 2.646L15.83 7.4l1.72 1.591-7.258 7.926Z"
      />
    </svg>
  );
}

function TestimonialCard({ item }: { item: ReviewCardItem }) {
  const initials = item.authorName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const subtitle = item.authorBio || `${item.platform} Client`;

  return (
    <figure className="flex h-full w-72 shrink-0 flex-col border-r border-border transition-colors hover:bg-muted/40 sm:w-80">
      <blockquote className="grow px-4 py-3.5 text-sm leading-relaxed text-foreground/90 italic">
        <p>{item.quote}</p>
      </blockquote>

      <figcaption className="grid grid-cols-[auto_1fr] grid-rows-2 items-center gap-x-3 border-t border-dashed border-border px-4 py-3">
        {item.avatarUrl ? (
          <img
            src={item.avatarUrl}
            alt={item.authorName}
            className="row-span-2 size-8 shrink-0 rounded-full object-cover ring-1 ring-inset ring-black/10 dark:ring-white/15"
          />
        ) : (
          <div
            className={cn(
              "row-span-2 flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ring-1 ring-inset ring-black/10 dark:ring-white/15",
              item.platform === "Fiverr"
                ? "bg-[#1DBF73]/15 text-[#1DBF73]"
                : item.platform === "Upwork"
                  ? "bg-[#14A800]/15 text-[#14A800]"
                  : "bg-muted text-foreground",
            )}
          >
            {initials}
          </div>
        )}

        <div className="truncate text-sm font-semibold leading-4 text-foreground">
          {item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              {item.authorName}
            </a>
          ) : (
            item.authorName
          )}
          <VerifiedBadge />
        </div>

        <div className="truncate text-xs leading-4 text-muted-foreground">
          {subtitle}
        </div>
      </figcaption>
    </figure>
  );
}

const mapFallback = (items: TestimonialItem[]): ReviewCardItem[] =>
  items.map((item) => ({ ...item }));

const Testimonials = async () => {
  const sanityReviews = await getAllReviews().catch(() => []);

  let row1: ReviewCardItem[];
  let row2: ReviewCardItem[];

  if (sanityReviews.length > 0) {
    const mapped: (ReviewCardItem & { row?: number | null })[] =
      sanityReviews.map((r) => ({
        id: r._id,
        authorName: r.authorName,
        authorBio: r.authorBio,
        platform: r.platform || "Fiverr",
        quote: r.quote,
        avatarUrl: r.avatarUrl,
        url: r.url,
        row: r.row,
      }));

    const explicit1 = mapped.filter((r) => r.row !== 2);
    const explicit2 = mapped.filter((r) => r.row === 2);

    if (explicit1.length > 0 && explicit2.length > 0) {
      row1 = explicit1;
      row2 = explicit2;
    } else if (mapped.length > 1) {
      const mid = Math.ceil(mapped.length / 2);
      row1 = mapped.slice(0, mid);
      row2 = mapped.slice(mid);
    } else {
      row1 = mapped;
      row2 = [];
    }
  } else {
    row1 = mapFallback(TESTIMONIALS_ROW_1);
    row2 = mapFallback(TESTIMONIALS_ROW_2);
  }

  return (
    <Container
      id="testimonials"
      className="px-0 sm:px-0 lg:px-0 pb-0 sm:pb-0 lg:pb-0"
    >
      <div className="px-2 sm:px-4 lg:px-6 pt-2 sm:pt-4 lg:pt-6">
        <Title heading="Client Reviews" />
      </div>

      <div className="relative overflow-hidden border-t border-border">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent" />

        <Marquee pauseOnHover className="p-0 [--duration:35s] [--gap:0px]">
          {row1.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </Marquee>

        {row2.length > 0 && (
          <>
            <div className="h-3 border-y border-border bg-muted/20" />

            <Marquee
              reverse
              pauseOnHover
              className="p-0 [--duration:35s] [--gap:0px]"
            >
              {row2.map((item) => (
                <TestimonialCard key={item.id} item={item} />
              ))}
            </Marquee>
          </>
        )}
      </div>
    </Container>
  );
};

export default Testimonials;
