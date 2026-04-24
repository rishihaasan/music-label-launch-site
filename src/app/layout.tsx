import type { Metadata } from "next";
import { ScrollEffects } from "@/components/scroll-effects";
import "./globals.css";

export const metadata: Metadata = {
  title: "Velvet Echo",
  description:
    "Velvet Echo is a premium music-label platform for releases, visual campaigns, live events, and collectible merch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-[var(--color-background)] text-[var(--color-copy)] antialiased">
        <ScrollEffects />
        {children}
      </body>
    </html>
  );
}
