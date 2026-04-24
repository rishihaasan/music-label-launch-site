"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigationLinks } from "@/content/site-content";

export function TopNav() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      setIsScrolled(window.scrollY > 20);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
        isScrolled ? "px-0 pt-0" : "px-4 pt-4 sm:px-6 lg:px-8"
      }`}
    >
      <div
        className={`flex items-center justify-between gap-6 border border-white/12 bg-black/45 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-500 ease-out ${
          isScrolled
            ? "w-full rounded-none border-x-0 border-t-0 bg-black/82 px-5 py-3 sm:px-8 lg:px-10"
            : "mx-auto max-w-7xl rounded-full px-5 py-3 sm:px-7"
        }`}
      >
        <a href="/" className="min-w-0">
          <p className="font-serif text-xl tracking-[0.22em] text-white sm:text-2xl">
            Velvet Echo
          </p>
          <p className="hidden text-[10px] uppercase tracking-[0.36em] text-white/45 sm:block">
            Tour-Promo Luxury
          </p>
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {navigationLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm uppercase tracking-[0.22em] transition ${
                  isActive
                    ? "bg-white/12 text-white"
                    : "text-white/72 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/releases"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--color-background)] transition hover:brightness-110 sm:px-5"
        >
          Watch Era
        </Link>
      </div>
    </header>
  );
}
