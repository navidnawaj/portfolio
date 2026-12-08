import type { Metadata } from "next";

import {
  Hero,
  Overview,
  SocialLinks,
  About,
  Skills,
  Experience,
  Testimonials,
  Projects,
  Blogs,
  Contact,
  ILove,
} from "./_components";

import RepeatSeparator from "@/components/ui/repeat-separator";
import TopBanner from "@/components/misc/TopBanner";
import { PAGE_SEO, createPageMetadata, getProfilePageJsonLd } from "@/constant";
import { JsonLd } from "@/components/common";

export const metadata: Metadata = createPageMetadata(PAGE_SEO.home);

export default function Home() {
  const profileJsonLd = getProfilePageJsonLd("/");

  return (
    <main className="min-h-screen">
      <JsonLd data={profileJsonLd} />
      <TopBanner />
      <Hero />
      <RepeatSeparator />
      <Overview />
      <RepeatSeparator />
      <SocialLinks />
      <RepeatSeparator />
      <About />
      <RepeatSeparator />
      <ILove />
      <RepeatSeparator />
      <Experience />
      <RepeatSeparator />
      <Testimonials />
      <RepeatSeparator />
      <Skills />
      <RepeatSeparator />
      <Projects />
      <RepeatSeparator />
      <Blogs />
      <RepeatSeparator />
      <Contact />
      <RepeatSeparator />
    </main>
  );
}
