"use client";

import { useEffect, useState } from "react";
import {
  BriefcaseIcon,
  Clock12Icon,
  Code2Icon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  MarsIcon,
  PhoneIcon,
} from "lucide-react";

import { Container } from "@/components/common";
import { PERSONAL_INFO, SITE_CONFIG } from "@/constant";
import { cn } from "@/lib/utils";

function IntroItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center gap-3.5 font-mono text-sm", className)}
      {...props}
    />
  );
}

function IntroItemIcon({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60",
        "[&_svg]:pointer-events-none [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-3.5",
        className,
      )}
      aria-hidden="true"
      {...props}
    />
  );
}

function IntroItemContent({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("min-w-0 truncate", className)} {...props} />;
}

function IntroItemLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      className={cn("underline-offset-4 hover:underline", className)}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  );
}

function CurrentLocalTimeItem({
  timeZone,
  offsetHours,
}: {
  timeZone: string;
  offsetHours: number;
}) {
  const [timeString, setTimeString] = useState<string>("");
  const [diffText, setDiffText] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      setTimeString(formatted);

      const viewerOffsetMinutes = -now.getTimezoneOffset();
      const targetOffsetMinutes = offsetHours * 60;
      const diffMinutes = targetOffsetMinutes - viewerOffsetMinutes;
      const hoursDiff = Math.abs(diffMinutes) / 60;

      if (hoursDiff < 1) {
        setDiffText(" // same time");
      } else {
        const hours = Math.floor(hoursDiff);
        setDiffText(` // ${hours}h ${diffMinutes > 0 ? "ahead" : "behind"}`);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [timeZone, offsetHours]);

  return (
    <IntroItem>
      <IntroItemIcon>
        <Clock12Icon />
      </IntroItemIcon>
      <IntroItemContent
        aria-label={
          timeString ? `Current local time: ${timeString}` : "Current local time"
        }
      >
        <span>{timeString || "--:--"}</span>
        {diffText && (
          <span className="text-muted-foreground" aria-hidden="true">
            {diffText}
          </span>
        )}
      </IntroItemContent>
    </IntroItem>
  );
}

const Overview = () => {
  const address = `${PERSONAL_INFO.location.city}, ${PERSONAL_INFO.location.country}`;
  const phone = SITE_CONFIG.phone;
  const email = PERSONAL_INFO.contact_email;
  const website = SITE_CONFIG.url;

  return (
    <Container id="overview" className="py-4 sm:py-5">
      <h2 className="sr-only">Overview</h2>

      <div className="space-y-2.5">
        <IntroItem>
          <IntroItemIcon>
            <Code2Icon />
          </IntroItemIcon>
          <IntroItemContent>
            Web Developer &amp; ML Researcher{" "}
            <span className="text-muted-foreground">at</span>{" "}
            <IntroItemLink href="https://www.fiverr.com/navid_nawaj">
              @Fiverr
            </IntroItemLink>{" "}
            <span className="text-muted-foreground">&amp;</span>{" "}
            <IntroItemLink href="https://www.upwork.com/freelancers/~0127ee350b6b2a074e?mp_source=share">
              @Upwork
            </IntroItemLink>
          </IntroItemContent>
        </IntroItem>

        <div className="grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
          <IntroItem>
            <IntroItemIcon>
              <BriefcaseIcon />
            </IntroItemIcon>
            <IntroItemContent>
              {PERSONAL_INFO.currentProfession.role}
            </IntroItemContent>
          </IntroItem>

          <IntroItem>
            <IntroItemIcon>
              <MarsIcon />
            </IntroItemIcon>
            <IntroItemContent aria-label="Pronouns: he/him">
              he/him
            </IntroItemContent>
          </IntroItem>

          <IntroItem>
            <IntroItemIcon>
              <MapPinIcon />
            </IntroItemIcon>
            <IntroItemContent>
              <IntroItemLink
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                aria-label={`Location: ${address}`}
              >
                {address}
              </IntroItemLink>
            </IntroItemContent>
          </IntroItem>

          <CurrentLocalTimeItem
            timeZone={PERSONAL_INFO.timeZone.name}
            offsetHours={PERSONAL_INFO.timeZone.offset}
          />

          <IntroItem>
            <IntroItemIcon>
              <PhoneIcon />
            </IntroItemIcon>
            <IntroItemContent>
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="underline-offset-4 hover:underline"
              >
                {phone}
              </a>
            </IntroItemContent>
          </IntroItem>

          <IntroItem>
            <IntroItemIcon>
              <MailIcon />
            </IntroItemIcon>
            <IntroItemContent>
              <a
                href={`mailto:${email}`}
                className="underline-offset-4 hover:underline"
              >
                {email}
              </a>
            </IntroItemContent>
          </IntroItem>

          <IntroItem>
            <IntroItemIcon>
              <GlobeIcon />
            </IntroItemIcon>
            <IntroItemContent>
              <IntroItemLink href={website}>{SITE_CONFIG.domain}</IntroItemLink>
            </IntroItemContent>
          </IntroItem>
        </div>
      </div>
    </Container>
  );
};

export default Overview;
