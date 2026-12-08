"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { PullCordTheme } from "@/components/misc/PullCordTheme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
      storageKey="theme"
    >
      {children}
      <PullCordTheme />
    </NextThemesProvider>
  );
}
