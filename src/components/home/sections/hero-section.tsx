import Image from "next/image";
import Link from "next/link";
import { heroGallery, labelStats } from "@/content/site-content";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-10 lg:pb-20 lg:pt-36">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_16%,rgba(199,167,106,0.18),transparent_18%),radial-gradient(circle_at_10%_18%,rgba(123,73,175,0.14),transparent_24%),linear-gradient(180deg,rgba(0,0,0,0.05),transparent_22%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.02fr)_minmax(460px,0.98fr)] xl:items-center xl:gap-12">
          <div className="fade-up max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.48em] text-[var(--color-accent)]">
              Global Nights / New Era
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-[clamp(3.8rem,9vw,7rem)] leading-[0.88] text-white">
              Velvet
              <br />
              after dark.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-copy-muted)] sm:text-lg lg:text-xl">
              A premium label platform with the energy of a sold-out headline run:
              cinematic visuals, refined pacing, and culture-first releases built
              for lights, movement, and replay.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/releases"
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-7 py-4 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-background)] transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Enter Campaign
              </Link>
              <Link
                href="/tours"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-7 py-4 text-sm font-semibold uppercase tracking-[0.28em] text-white transition hover:bg-white/10"
              >
                View Dates
              </Link>
            </div>
          </div>

          <article className="fade-up overflow-hidden rounded-[2.3rem] border border-white/12 bg-black/25 shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={heroGallery[0].imageSrc}
                alt={heroGallery[0].imageAlt}
                fill
                priority
                unoptimized
                sizes="(min-width: 1280px) 46vw, 100vw"
                className="object-cover object-center scale-[1.08]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,7,0.08),rgba(5,5,7,0.86))]" />
              <div className="hero-caption-slow absolute left-6 top-6 rounded-full border border-white/12 bg-black/30 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-white/78">
                Headline Visual
              </div>
              <div className="hero-caption-fast absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.34em] text-[var(--color-accent)]">
                  Sol Luna
                </p>
                <h2 className="mt-3 max-w-md font-serif text-4xl leading-[0.94] text-white sm:text-5xl">
                  Midnight Reverie World Tour
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/72 sm:text-base">
                  A stronger hero image, cleaner rhythm, and less decorative clutter.
                </p>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3 xl:mt-10">
          {labelStats.map((stat) => (
            <div
              key={stat.label}
              className="fade-up rounded-[1.5rem] border border-white/10 bg-white/[0.035] px-5 py-5"
            >
              <p className="text-3xl font-semibold text-white">{stat.value}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-white/45">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
