import { Navbar, Footer } from "@/components/common";
import { PullCordTheme } from "@/components/misc/PullCordTheme";

export default function MainSiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <body className="min-h-full flex flex-col">
      <div className="relative mx-auto min-h-screen w-full max-w-178 border-x border-border flex flex-col">
        <Navbar />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer />
      </div>
      <PullCordTheme />
    </body>
  );
}
