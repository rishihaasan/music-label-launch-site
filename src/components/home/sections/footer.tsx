import Link from "next/link";
import { footerLinks } from "@/content/site-content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <a href="/" className="font-serif text-3xl text-white">
            Velvet Echo
          </a>
          <p className="mt-2 max-w-xl text-sm leading-7 text-white/50">
            Premium label experiences for records, visuals, and live culture.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-white/32">
            © 2026 Velvet Echo
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-white/60">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition hover:text-[var(--color-accent)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
